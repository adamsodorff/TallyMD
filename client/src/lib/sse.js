/**
 * Stream Server-Sent Events from a POST endpoint.
 * EventSource only supports GET, so we parse SSE manually from a fetch ReadableStream.
 *
 * @param {string} url
 * @param {object} body - JSON body to POST
 * @param {object} handlers - { onAnalysisId, onMode, onDelta, onValidating, onValidation, onDone, onError }
 * @param {AbortSignal} [signal]
 *
 * Event order on a successful audit:
 *   analysis_id → mode → delta×N → validating → [validation] → done
 * `validating` fires after the LLM stream completes; it gates the UI's
 * "ready to unlock" state until `done` arrives (after server-side
 * validation completes). `validation` only fires when findings were
 * dropped — payload carries the per-drop reasons.
 */
export async function streamSSE(url, body, handlers, signal) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal,
  });

  // Non-streaming error path (e.g. 400/413/500 with JSON body)
  if (!res.ok) {
    let msg = `Request failed (${res.status})`;
    try {
      const data = await res.json();
      msg = data.error || msg;
    } catch { /* ignore */ }
    handlers.onError?.(msg);
    return;
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buf = '';

  // Each SSE message is a block of lines terminated by a blank line ("\n\n").
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += decoder.decode(value, { stream: true });

    let idx;
    while ((idx = buf.indexOf('\n\n')) !== -1) {
      const block = buf.slice(0, idx);
      buf = buf.slice(idx + 2);

      let event = 'message';
      const dataLines = [];
      for (const line of block.split('\n')) {
        if (line.startsWith('event:')) event = line.slice(6).trim();
        else if (line.startsWith('data:')) dataLines.push(line.slice(5).trim());
      }
      if (dataLines.length === 0) continue;

      let data;
      try { data = JSON.parse(dataLines.join('\n')); } catch { continue; }

      if (event === 'analysis_id') handlers.onAnalysisId?.(data);
      else if (event === 'mode') handlers.onMode?.(data);
      else if (event === 'delta') handlers.onDelta?.(data.text || '');
      else if (event === 'validating') handlers.onValidating?.(data);
      else if (event === 'validation') handlers.onValidation?.(data);
      else if (event === 'done') handlers.onDone?.(data);
      else if (event === 'error') handlers.onError?.(data.error || 'Stream error');
    }
  }
}

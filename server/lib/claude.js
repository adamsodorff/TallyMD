import Anthropic from '@anthropic-ai/sdk';

let _client = null;
let _factory = () => {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  return new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
};

export function getClient() {
  if (_client) return _client;
  _client = _factory();
  return _client;
}

/** Test seam: allow swapping the client factory in tests */
export function _setClientFactory(fn) {
  _factory = fn;
  _client = null;
}

import { PDFParse } from 'pdf-parse';

/**
 * Extract text and metadata from a PDF buffer using pdf-parse v2.
 * @param {Buffer} buffer - raw PDF bytes
 * @returns {Promise<{text: string, pageCount: number, info: object}>}
 */
export async function extractPdfText(buffer) {
  const parser = new PDFParse({ data: buffer });
  try {
    const [textResult, infoResult] = await Promise.all([
      parser.getText(),
      parser.getInfo().catch(() => ({})),
    ]);

    // pdf-parse v2 inserts "-- N of M --" page markers between pages.
    // We don't want those polluting the text we send to Claude.
    const cleaned = (textResult.text || '')
      .replace(/--\s*\d+\s*of\s*\d+\s*--/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();

    return {
      text: cleaned,
      pageCount: textResult.total || textResult.pages?.length || 0,
      info: infoResult.info || {},
    };
  } finally {
    await parser.destroy().catch(() => {});
  }
}

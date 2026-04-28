import express from 'express';
import multer from 'multer';
import { extractPdfText } from '../lib/extract.js';

const router = express.Router();

// In-memory upload, 10 MB limit
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

const ACCEPTED_PDF = ['application/pdf'];
const ACCEPTED_IMG = ['image/png', 'image/jpeg', 'image/webp'];

/**
 * POST /api/extract
 * multipart/form-data:  field name "file"
 * returns { text, pageCount, source, charCount }
 */
router.post('/extract', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded.' });
    }

    const { mimetype, buffer, originalname, size } = req.file;

    // PDF path
    if (ACCEPTED_PDF.includes(mimetype)) {
      const result = await extractPdfText(buffer);

      if (!result.text || result.text.length < 20) {
        return res.status(422).json({
          error:
            'Could not extract text from this PDF. It may be a scanned image — image OCR support is coming soon.',
          pageCount: result.pageCount,
        });
      }

      return res.json({
        text: result.text,
        pageCount: result.pageCount,
        source: 'pdf',
        filename: originalname,
        sizeBytes: size,
        charCount: result.text.length,
      });
    }

    // Image path — placeholder until we add OCR (Tesseract or Claude vision)
    if (ACCEPTED_IMG.includes(mimetype)) {
      return res.status(415).json({
        error:
          'Image OCR is coming in a follow-up step. For now, please upload a text-based PDF of your bill.',
      });
    }

    return res.status(415).json({
      error: `Unsupported file type: ${mimetype}. Accepted: PDF, PNG, JPG, WebP.`,
    });
  } catch (err) {
    console.error('[extract] error:', err);

    // Multer file-size error
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(413).json({ error: 'File too large. Max 10 MB.' });
    }

    // pdf-parse failure (corrupted, encrypted, etc.)
    return res.status(500).json({
      error:
        'Could not read this file. It may be corrupted or password-protected.',
    });
  }
});

export default router;

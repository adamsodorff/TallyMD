import express from 'express';
import multer from 'multer';
import { extractPdfText } from '../lib/extract.js';

const router = express.Router();

// In-memory upload, 10 MB limit (modern phone photos of multi-page bills
// regularly exceed 6 MB).
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

const ACCEPTED_PDF = ['application/pdf'];
const ACCEPTED_IMG_NATIVE = ['image/png', 'image/jpeg', 'image/gif', 'image/webp'];
const ACCEPTED_IMG_HEIC = ['image/heic', 'image/heif'];

/**
 * POST /api/extract
 * multipart/form-data:  field name "file"
 *
 * For PDFs: returns { kind: 'text', text, pageCount, source, charCount, filename, sizeBytes }
 * For images: returns { kind: 'image', mediaType, dataB64, filename, sizeBytes }
 *
 * The client passes the entire payload to /api/analyze, which routes
 * to text or vision based on `kind`.
 */
router.post('/extract', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded.' });
    }

    const { mimetype, buffer, originalname, size } = req.file;

    // ===== PDF path =====
    if (ACCEPTED_PDF.includes(mimetype)) {
      const result = await extractPdfText(buffer);

      if (!result.text || result.text.length < 20) {
        return res.status(422).json({
          error:
            'This PDF appears to be a scanned image with no extractable text. Please upload a photo of your bill instead — we can read images directly.',
          pageCount: result.pageCount,
        });
      }

      return res.json({
        kind: 'text',
        text: result.text,
        pageCount: result.pageCount,
        source: 'pdf',
        filename: originalname,
        sizeBytes: size,
        charCount: result.text.length,
      });
    }

    // ===== Native image path (PNG/JPG/GIF/WEBP) =====
    if (ACCEPTED_IMG_NATIVE.includes(mimetype)) {
      return res.json({
        kind: 'image',
        mediaType: mimetype,
        dataB64: buffer.toString('base64'),
        filename: originalname,
        sizeBytes: size,
      });
    }

    // ===== HEIC/HEIF path (iPhone) — convert to JPEG first =====
    if (ACCEPTED_IMG_HEIC.includes(mimetype)) {
      try {
        const { default: convert } = await import('heic-convert');
        const jpegBuffer = await convert({
          buffer,
          format: 'JPEG',
          quality: 0.9,
        });
        return res.json({
          kind: 'image',
          mediaType: 'image/jpeg',
          dataB64: Buffer.from(jpegBuffer).toString('base64'),
          filename: originalname.replace(/\.(heic|heif)$/i, '.jpg'),
          sizeBytes: jpegBuffer.length,
        });
      } catch (heicErr) {
        console.error('[extract] HEIC conversion failed:', heicErr);
        return res.status(422).json({
          error: 'Could not convert HEIC image. Try saving the photo as JPG and re-uploading.',
        });
      }
    }

    return res.status(415).json({
      error: `Unsupported file type: ${mimetype}. Accepted: PDF, PNG, JPG, GIF, WEBP, HEIC.`,
    });
  } catch (err) {
    console.error('[extract] error:', err);
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(413).json({ error: 'File too large. Max 10 MB.' });
    }
    return res.status(500).json({
      error:
        'Could not read this file. It may be corrupted or password-protected.',
    });
  }
});

export default router;

/**
 * Generate a printable PDF of the dispute letter.
 * Runs entirely client-side — letter content never leaves the browser.
 *
 * Layout: standard US business letter
 *   - Letter size (8.5 × 11 in = 612 × 792 pt)
 *   - 1-inch margins (72 pt)
 *   - Times Roman body, Helvetica for header/footer
 */
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'

const PAGE_W = 612
const PAGE_H = 792
const MARGIN = 72
const CONTENT_W = PAGE_W - MARGIN * 2

const BODY_SIZE = 11
const HEADING_SIZE = 12
const FOOTER_SIZE = 8.5
const LINE_HEIGHT = 1.5

// Colors
const BLACK = rgb(0, 0, 0)
const SLATE = rgb(0.42, 0.45, 0.50)
const NAVY  = rgb(0.12, 0.23, 0.54) // matches our brand blue

/**
 * Strip markdown that doesn't translate to plain text but PRESERVE bold markers
 * so the renderer can switch fonts mid-line. Bold is handled separately downstream.
 */
function cleanMarkdown(text) {
  return text
    .replace(/^[\s]*[-—–]{3,}[\s]*$/gm, '')   // horizontal rules
    .replace(/(?<!\*)\*(?!\*)(.+?)\*(?!\*)/g, '$1') // strip italic only (single *)
    .replace(/`([^`]+)`/g, '$1')               // strip inline code
    .replace(/\u2014/g, '—')
    .replace(/\u2013/g, '–')
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2018\u2019]/g, "'")
}

/**
 * Split a line into runs of (bold | regular) text based on **markers**.
 * E.g. "**To:** Medical Billing" → [{bold:true,text:"To:"}, {bold:false,text:" Medical Billing"}]
 */
function splitBoldRuns(line) {
  const runs = []
  const re = /\*\*(.+?)\*\*/g
  let lastIndex = 0
  let m
  while ((m = re.exec(line)) !== null) {
    if (m.index > lastIndex) {
      runs.push({ bold: false, text: line.slice(lastIndex, m.index) })
    }
    runs.push({ bold: true, text: m[1] })
    lastIndex = m.index + m[0].length
  }
  if (lastIndex < line.length) {
    runs.push({ bold: false, text: line.slice(lastIndex) })
  }
  return runs.length ? runs : [{ bold: false, text: line }]
}

/**
 * Wrap a sequence of runs (each with its own bold flag) onto visual lines that
 * fit within maxWidth. Returns array of visual lines, each is an array of
 * {bold, text, width} pieces.
 */
function wrapRuns(runs, fontRegular, fontBold, fontSize, maxWidth) {
  const lines = []
  let currentLine = []
  let currentWidth = 0

  const fontFor = (bold) => (bold ? fontBold : fontRegular)

  // Tokenize each run into words while keeping bold attribution
  const tokens = []
  for (const run of runs) {
    const parts = run.text.split(/(\s+)/)   // keep whitespace as separate tokens
    for (const part of parts) {
      if (part.length > 0) tokens.push({ bold: run.bold, text: part })
    }
  }

  for (const tok of tokens) {
    const f = fontFor(tok.bold)
    const w = f.widthOfTextAtSize(tok.text, fontSize)
    // Whitespace at start of a fresh line is dropped
    if (currentWidth === 0 && /^\s+$/.test(tok.text)) continue

    if (currentWidth + w > maxWidth && currentLine.length > 0) {
      lines.push(currentLine)
      currentLine = []
      currentWidth = 0
      if (/^\s+$/.test(tok.text)) continue
    }
    currentLine.push({ bold: tok.bold, text: tok.text, width: w })
    currentWidth += w
  }
  if (currentLine.length) lines.push(currentLine)
  return lines.length ? lines : [[]]
}

export async function generateDisputeLetterPdf(letterText) {
  const pdfDoc = await PDFDocument.create()
  const fontRegular = await pdfDoc.embedFont(StandardFonts.TimesRoman)
  const fontBold = await pdfDoc.embedFont(StandardFonts.TimesRomanBold)
  const fontSans = await pdfDoc.embedFont(StandardFonts.Helvetica)

  // Set metadata
  pdfDoc.setTitle('Medical Bill Dispute Letter')
  pdfDoc.setAuthor('TallyMD')
  pdfDoc.setCreator('TallyMD — tallymd.com')
  pdfDoc.setProducer('TallyMD PDF Generator')
  pdfDoc.setCreationDate(new Date())

  let page = pdfDoc.addPage([PAGE_W, PAGE_H])
  let cursorY = PAGE_H - MARGIN

  // ----- Header strip (TallyMD wordmark) -----
  const headerLabel = 'DISPUTE LETTER'
  const brandLabel = 'TallyMD'
  page.drawText(headerLabel, {
    x: MARGIN,
    y: cursorY,
    size: 9,
    font: fontSans,
    color: SLATE,
  })
  const brandWidth = fontSans.widthOfTextAtSize(brandLabel, 11)
  page.drawText(brandLabel, {
    x: PAGE_W - MARGIN - brandWidth,
    y: cursorY,
    size: 11,
    font: fontSans,
    color: NAVY,
  })
  cursorY -= 8
  // Thin rule below header
  page.drawLine({
    start: { x: MARGIN, y: cursorY },
    end:   { x: PAGE_W - MARGIN, y: cursorY },
    thickness: 0.5,
    color: SLATE,
  })
  cursorY -= 24  // breathing room before body

  // ----- Body -----
  const cleaned = cleanMarkdown(letterText)
  const paragraphs = cleaned.split(/\n{2,}/)   // double newlines = paragraph breaks

  const renderParagraph = (paragraphText) => {
    const lines = paragraphText.split(/\n/)   // single newlines = line breaks within a paragraph
    for (const rawLine of lines) {
      const cleaned = cleanMarkdown(rawLine)
      const runs = splitBoldRuns(cleaned)
      const visualLines = wrapRuns(runs, fontRegular, fontBold, BODY_SIZE, CONTENT_W)

      for (const visualLine of visualLines) {
        if (cursorY < MARGIN + 60) {
          drawFooter(page, fontSans)
          page = pdfDoc.addPage([PAGE_W, PAGE_H])
          cursorY = PAGE_H - MARGIN
        }
        // Draw each piece at its accumulated x position so bold and regular
        // sit flush together on the same baseline
        let x = MARGIN
        if (visualLine.length === 0) {
          // empty line — just leave space
        } else {
          for (const piece of visualLine) {
            page.drawText(piece.text, {
              x,
              y: cursorY,
              size: BODY_SIZE,
              font: piece.bold ? fontBold : fontRegular,
              color: BLACK,
            })
            x += piece.width
          }
        }
        cursorY -= BODY_SIZE * LINE_HEIGHT
      }
    }
  }

  for (let i = 0; i < paragraphs.length; i++) {
    const p = paragraphs[i].trim()
    if (!p) continue
    renderParagraph(p)
    // Paragraph spacing
    cursorY -= BODY_SIZE * 0.5
  }

  // Final-page footer
  drawFooter(page, fontSans)

  return await pdfDoc.save()
}

function drawFooter(page, font) {
  const text = 'Generated by TallyMD · tallymd.com · Educational tool, not legal advice — review before sending.'
  const width = font.widthOfTextAtSize(text, FOOTER_SIZE)
  page.drawText(text, {
    x: (PAGE_W - width) / 2,
    y: MARGIN / 2,
    size: FOOTER_SIZE,
    font,
    color: SLATE,
  })
}

/**
 * Trigger a download of the PDF in the user's browser.
 */
export async function downloadDisputeLetter(letterText, filename = 'dispute-letter.pdf') {
  const bytes = await generateDisputeLetterPdf(letterText)
  const blob = new Blob([bytes], { type: 'application/pdf' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  setTimeout(() => {
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }, 0)
}

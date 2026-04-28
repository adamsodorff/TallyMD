/**
 * Generate shareable "I just saved $X" cards on a canvas.
 * Two formats:
 *   - square (1080×1080) for Instagram, TikTok thumbnails
 *   - landscape (1200×630) for X/Twitter, LinkedIn, Facebook
 *
 * No external libs — pure Canvas 2D.
 */

// ----- Brand tokens (must match the site) -----
const NAVY = '#1e3a8a'
const NAVY_DARK = '#0f172a'
const GREEN_DARK = '#059669'
const SLATE_400 = '#94a3b8'
const SLATE_700 = '#334155'
const WHITE = '#ffffff'

const FONT_STACK = "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

function fmtUSD(n) {
  if (n == null || isNaN(n)) return '$—'
  return '$' + Math.round(n).toLocaleString('en-US')
}

function roundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function drawLogoMark(ctx, x, y, size) {
  const grad = ctx.createLinearGradient(x, y, x + size, y + size)
  grad.addColorStop(0, NAVY)
  grad.addColorStop(1, GREEN_DARK)
  ctx.fillStyle = grad
  roundedRect(ctx, x, y, size, size, size * 0.22)
  ctx.fill()
  ctx.strokeStyle = WHITE
  ctx.lineWidth = size * 0.12
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  const pad = size * 0.28
  ctx.moveTo(x + pad, y + size * 0.52)
  ctx.lineTo(x + size * 0.43, y + size - pad)
  ctx.lineTo(x + size - pad, y + size * 0.34)
  ctx.stroke()
}

/**
 * Render the square (1080×1080) savings card.
 * Design: bold dark navy background, huge green dollar amount, lockup at bottom.
 * Optimized to read clearly at thumbnail size in social feeds.
 */
function renderSquare(ctx, savings) {
  const W = 1080, H = 1080
  ctx.canvas.width = W
  ctx.canvas.height = H

  // Dark navy background gradient
  const bg = ctx.createLinearGradient(0, 0, W, H)
  bg.addColorStop(0, '#0f172a')
  bg.addColorStop(1, '#1e3a8a')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)

  // Large soft green glow behind the amount for visual lift
  ctx.save()
  const glow = ctx.createRadialGradient(W / 2, H / 2 - 60, 100, W / 2, H / 2 - 60, 600)
  glow.addColorStop(0, 'rgba(16, 185, 129, 0.35)')
  glow.addColorStop(1, 'rgba(16, 185, 129, 0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, W, H)
  ctx.restore()

  // Eyebrow
  ctx.fillStyle = 'rgba(255,255,255,0.65)'
  ctx.font = `600 44px ${FONT_STACK}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('I just saved', W / 2, 380)

  // Big dollar amount — green, bold, huge
  const amountText = fmtUSD(savings)
  ctx.fillStyle = '#34d399'
  ctx.font = `900 280px ${FONT_STACK}`
  // Drop shadow for depth
  ctx.shadowColor = 'rgba(0,0,0,0.25)'
  ctx.shadowBlur = 30
  ctx.shadowOffsetY = 6
  ctx.fillText(amountText, W / 2, 560)
  ctx.shadowColor = 'transparent'
  ctx.shadowBlur = 0
  ctx.shadowOffsetY = 0

  // Subtext
  ctx.fillStyle = WHITE
  ctx.font = `600 52px ${FONT_STACK}`
  ctx.fillText('on my medical bill.', W / 2, 760)

  // Lockup — logo + brand
  const logoSize = 56
  const brandText = 'TallyMD'
  ctx.font = `700 56px ${FONT_STACK}`
  const brandWidth = ctx.measureText(brandText).width
  const lockupWidth = logoSize + 18 + brandWidth
  const lockupX = (W - lockupWidth) / 2
  const lockupY = 920
  drawLogoMark(ctx, lockupX, lockupY - logoSize / 2, logoSize)
  ctx.fillStyle = WHITE
  ctx.textAlign = 'left'
  ctx.fillText(brandText, lockupX + logoSize + 18, lockupY)

  // URL
  ctx.fillStyle = 'rgba(255,255,255,0.5)'
  ctx.font = `500 32px ${FONT_STACK}`
  ctx.textAlign = 'center'
  ctx.fillText('tallymd.com  ·  60-second medical bill audits', W / 2, 1010)
}

/**
 * Render the landscape (1200×630) savings card.
 */
function renderLandscape(ctx, savings) {
  const W = 1200, H = 630
  ctx.canvas.width = W
  ctx.canvas.height = H

  // Dark navy background
  const bg = ctx.createLinearGradient(0, 0, W, H)
  bg.addColorStop(0, '#0f172a')
  bg.addColorStop(1, '#1e3a8a')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)

  // Glow
  ctx.save()
  const glow = ctx.createRadialGradient(W * 0.35, H / 2, 100, W * 0.35, H / 2, 500)
  glow.addColorStop(0, 'rgba(16, 185, 129, 0.30)')
  glow.addColorStop(1, 'rgba(16, 185, 129, 0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, W, H)
  ctx.restore()

  // Left column: text
  const leftPad = 80
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'

  ctx.fillStyle = 'rgba(255,255,255,0.65)'
  ctx.font = `600 36px ${FONT_STACK}`
  ctx.fillText('I just saved', leftPad, 175)

  ctx.fillStyle = '#34d399'
  ctx.font = `900 200px ${FONT_STACK}`
  ctx.shadowColor = 'rgba(0,0,0,0.25)'
  ctx.shadowBlur = 24
  ctx.shadowOffsetY = 6
  ctx.fillText(fmtUSD(savings), leftPad, 320)
  ctx.shadowColor = 'transparent'
  ctx.shadowBlur = 0
  ctx.shadowOffsetY = 0

  ctx.fillStyle = WHITE
  ctx.font = `600 38px ${FONT_STACK}`
  ctx.fillText('on my medical bill.', leftPad, 445)

  // Bottom-left: brand lockup
  const logoSize = 44
  drawLogoMark(ctx, leftPad, H - 78, logoSize)
  ctx.fillStyle = WHITE
  ctx.font = `700 32px ${FONT_STACK}`
  ctx.textBaseline = 'top'
  ctx.fillText('TallyMD', leftPad + logoSize + 14, H - 78)
  ctx.fillStyle = 'rgba(255,255,255,0.5)'
  ctx.font = `500 22px ${FONT_STACK}`
  ctx.fillText('tallymd.com', leftPad + logoSize + 14, H - 38)

  // Right column: large stylized logo mark for visual weight
  const rightX = W - 320
  const rightY = (H - 220) / 2
  ctx.save()
  ctx.globalAlpha = 0.18
  drawLogoMark(ctx, rightX, rightY, 220)
  ctx.restore()
}

export function renderSavingsCard(canvas, format, savings) {
  const ctx = canvas.getContext('2d')
  if (format === 'square') renderSquare(ctx, savings)
  else renderLandscape(ctx, savings)
}

export async function downloadCard(canvas, filename) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) return reject(new Error('Could not generate image'))
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = filename
      document.body.appendChild(a)
      a.click()
      setTimeout(() => {
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
        resolve()
      }, 0)
    }, 'image/png', 0.95)
  })
}

export async function copyCardToClipboard(canvas) {
  if (!navigator.clipboard || !window.ClipboardItem) return false
  try {
    const blob = await new Promise(r => canvas.toBlob(r, 'image/png', 0.95))
    if (!blob) return false
    await navigator.clipboard.write([
      new ClipboardItem({ 'image/png': blob }),
    ])
    return true
  } catch (err) {
    console.warn('Clipboard write failed:', err)
    return false
  }
}

export function shareText(savings) {
  const amount = fmtUSD(savings)
  return {
    twitter: `I just saved ${amount} on my medical bill with @TallyMD. 60-second audit, found errors I would've never spotted. tallymd.com`,
    generic: `I just saved ${amount} on my medical bill with TallyMD. Took 60 seconds. tallymd.com`,
  }
}

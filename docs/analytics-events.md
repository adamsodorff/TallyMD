# TallyMD Analytics Events

Every custom event in this document is fired by the frontend via
`client/src/lib/track.js → trackEvent(name, props)` to **both**:

- **Vercel Web Analytics** (`@vercel/analytics` → `track()`)
- **Meta Pixel** (`window.fbq('trackCustom', name, props)`)

Standard Meta Pixel events (`PageView`, `ViewContent`, `Lead`,
`InitiateCheckout`, `Purchase`) are fired separately in
`client/src/lib/fbq.js`. They're not duplicated as customs.

Property values must be primitive (string / number / boolean). Nulls
and undefineds are stripped by `sanitize()` in track.js.

---

## Funnel — landing → upload → audit → purchase

| Event | Where it fires | Properties |
|---|---|---|
| `hero_cta_click` | HeroV3 primary "Upload your bill →" button | — |
| `nav_cta_click` | NavV3 top-right upload button | — |
| `pricing_cta_click` | PricingV3 invoice-card upload button | — |
| `sticky_mobile_cta_click` | StickyMobileCtaV3 bottom bar button (mobile only) | — |
| `sample_pdf_click` | Hero secondary "See a real audit report (PDF) →" link | — |
| `bom_link_click` | Any link to `/blog/bill-of-the-month-*` from anywhere | `from_path` |
| `blog_inline_cta_click` | Any link to `/hospital-bill-audit` inside a `/blog/*` or SEO landing | `post_slug`, `position` (top/inline/bottom) |
| `file_picker_opened` | Hidden file input dialog opens (after any upload-CTA click) | `path` |
| `file_selected` | User chose a file from the picker | `file_size_kb`, `file_type` |
| `audit_started` | POST to `/api/analyze` begins | `file_type` |
| `audit_completed` | Stream finishes with `done` event | `analysis_id`, `findings_count`, `zero_findings` |
| `audit_zero_findings` | Audit completed with `findings_count === 0` (split out for funnel viz) | `analysis_id` |
| `stripe_checkout_opened` | Stripe Checkout URL redirect fires | `analysis_id` |
| `purchase_completed` | `/?paid=1` lands and `/api/checkout/verify` confirms | `value`, `currency` |
| `dispute_letter_viewed` | `isPaid` flips true (unlocked letter renders) | `analysis_id` |
| `refund_link_clicked` | Any `mailto:hello@tallymd.com` clicked anywhere | `path` |

## Engagement

| Event | Where it fires | Properties |
|---|---|---|
| `faq_expand` | Any FAQ `<details>` opened on the homepage | `question_id` |
| `scroll_depth` | 25 / 50 / 75 / 100% scroll milestone (once per page load) | `depth`, `path` |
| `outbound_click` | Any anchor click to a different host | `url`, `host`, `path` |

## Errors

| Event | Where it fires | Properties |
|---|---|---|
| `error_encountered` | Upload too large, audit stream error, checkout verify failure | `error_type`, `path` |

---

## Verification — the happy-path checklist

Open prod build in browser DevTools (Network tab, filter
`v.vercel-scripts.com OR facebook.net`):

1. **Land on /** → `PageView` (Pixel), `ViewContent` (Pixel custom),
   `scroll_depth=25/50/75/100` (Vercel + custom Pixel) as you scroll.
2. **Click hero "Upload your bill →"** → `hero_cta_click` then
   `file_picker_opened`.
3. **Pick a bill** → `file_selected` with `file_size_kb` + `file_type`.
4. **`/api/analyze` request fires** → `audit_started`.
5. **Stream completes** → `Lead` (Pixel), `audit_completed` with
   `findings_count`. If zero, also `audit_zero_findings`.
6. **Click Unlock** → `InitiateCheckout` (Pixel), `stripe_checkout_opened`.
7. **Pay in Stripe sandbox** → redirected to `/?paid=1` →
   `Purchase` (Pixel + CAPI), `purchase_completed`, `dispute_letter_viewed`.
8. **Click `mailto:hello@tallymd.com`** in footer or refund link →
   `refund_link_clicked`.

## Verification — blog routes

1. **Land on `/blog/hospital-bill-errors`** → `ViewContent` (Pixel
   custom, `category: blog`), `scroll_depth` events as you scroll.
2. **Click any in-body `/hospital-bill-audit` link** →
   `blog_inline_cta_click` with `post_slug = hospital-bill-errors` and
   `position = top|inline|bottom`.
3. **Click the top-of-post banner or bottom CTA** → same
   `blog_inline_cta_click` event (banners are anchors).
4. **Click any link to bill-of-the-month-*** → `bom_link_click` with
   `from_path`.

## Verification — errors

- Upload a 12MB file → `error_encountered` with
  `error_type: file_too_large`.
- Kill the Anthropic key in env to force stream failure →
  `error_encountered` with `error_type: audit_stream_failed`.
- Pull network mid-Stripe verify → `error_encountered` with
  `error_type: verify_payment_failed`.

## Console hygiene

In production build, console should be clean — zero errors, zero
warnings. Vercel + Pixel + Clarity scripts emit no logs on success
paths. `[track]` warnings only emit on tracker initialization failures
(blocked by an ad blocker, etc) — expected in some user environments,
non-fatal.

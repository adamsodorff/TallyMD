# TallyMD Blog Post Checklist

Single source of truth for what a TallyMD blog post must include before publishing. Drop a new `.md` file in `client/blog/<slug>.md`, work through every box, then build + deploy.

The build template (`client/src/pages/BlogPost.jsx`) auto-injects the top CTA banner, bottom CTA card, ViewContent Pixel event, scroll-depth tracking, JSON-LD Article + Breadcrumb schema, and sitemap entry. Everything else below is on the author.

---

## Frontmatter (YAML at the top of the .md)

```yaml
---
title: "..."           # 50–60 chars · primary keyword in first half
description: "..."     # 140–160 chars · curiosity hook OR specific number OR CTA
slug: hyphenated-lowercase-keyword   # short, no stop words
date: 2026-MM-DD       # ISO date — drives sitemap lastmod + Article JSON-LD
readTime: "N min read"
author: "Adam Sodorff"
---
```

## Length + structure

- [ ] Word count **1,200–2,500**. Deeper guides allowed if the keyword genuinely justifies it (buyer-intent / high-volume / SERP rewards depth).
- [ ] Exactly **1 H1** (rendered automatically from frontmatter `title` — do not write a `# Header` in the body).
- [ ] **3–7 H2s**. Demote subordinate sections to H3 to stay in band.
- [ ] **Primary keyword in the first 100 words** of body copy.
- [ ] **Primary keyword density 0.5–2.0%** (~6–50 mentions in a 1,200–2,500 word post).
- [ ] Reading level **≤ grade 9**. Break any sentence over 30 words.

## CTAs + internal linking

- [ ] **≥ 3 inline contextual links to `/hospital-bill-audit`** in the body. Descriptive anchor text, never *"click here"* / *"learn more"* / *"read more"* / *"here"* / *"this"*.
- [ ] **≥ 1 CTA in the first 300 words**.
- [ ] **≥ 1 CTA at ~50% scroll depth** (mid-post).
- [ ] **≥ 1 CTA in the last 200 words**.
- [ ] **≥ 2 internal links to other TallyMD blog posts** (contextual, embedded in sentences — not a "See also" list dump).

## Required phrases (each must appear at least once)

- [ ] **`$39`** mentioned **≥ 2×**.
- [ ] **`60 seconds`** (or `sixty seconds`) mentioned **≥ 1×**.
- [ ] **`14-day refund`** (or *"refund within 14 days"*) with the framing **"including if we find nothing worth disputing"** **≥ 1×**.

## Engine truth — what TallyMD's $39 audit detects

Use these four category names **verbatim** if the post discusses what the engine catches:

1. **Duplicate line items**
2. **Math discrepancies**
3. **Suspected unbundling**
4. **Charges contradicted by the bill itself** (or *"Contradictory evidence on the bill"*)

## Hard NEVERs

- [ ] **Never claim TallyMD detects** No Surprises Act violations, balance billing, trauma activation fees, or any category not in the four above. These are **adjacent issues** — the audit may draft NSA-specific language into the dispute letter when applicable, but the four engine-detected categories are the spec.
- [ ] **Never count insurance contractual adjustments as "savings."** Those are write-offs the insurer already negotiated, not money the patient can claim. This is the most common competitor overclaim — staying clear of it is part of the brand.
- [ ] **Never make medical, legal, financial, or guaranteed-outcome promises.** "Hospitals are legally required to fix documented errors" is fine. "You will save $X" is not.
- [ ] **No "no questions asked"** refund framing anywhere. The threshold framing — *"including if we find nothing worth disputing"* — is the brand commitment.

## Images

- [ ] Every `<img>` has descriptive `alt` text — never `alt=""` (unless purely decorative), never `alt="image"`.
- [ ] WebP for in-page rendering (not for `og:image` — LinkedIn + iMessage don't reliably support WebP for social previews in 2026).
- [ ] Below-fold images: `loading="lazy"` and explicit `width` / `height` attributes to prevent CLS.

## Before you publish

- [ ] Run `npm run build` from `client/` — confirms the post got picked up by `build-blog-index.mjs` and the prerender added it to sitemap + 404 fallthrough works.
- [ ] Spot-check the rendered page: top CTA banner above the body, bottom CTA card under it, FAQ section uses `<details>` so it auto-fires the `faq_expand` Pixel event.
- [ ] Confirm the `date` frontmatter is **today's date** (sitemap lastmod uses it directly — stale dates hurt rank).

## Tools

- Length / keyword density: `wc -w client/blog/<slug>.md` and `grep -ci <keyword> client/blog/<slug>.md`.
- Title/description length: `awk '/^title:/ {print length($0)-9}' client/blog/<slug>.md`.
- H2/H3 counts: `grep -c '^## '` and `grep -c '^### '`.
- Reading level: paste body into [hemingwayapp.com](https://hemingwayapp.com) — aim for grade ≤ 9 with no red highlights for sentences > 30 words.

---

This file is the contract. If a section here conflicts with anything elsewhere in the repo, the contract wins.

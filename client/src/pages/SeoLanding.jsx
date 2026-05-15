import { useEffect } from 'react';
import { BlogNav, BlogFooter } from './Blog';
import { trackViewContent } from '../lib/fbq';
import '../components/LandingV3.css';
import './Blog.css';
import './BlogPost.css';
import { SEO_PAGES } from '../lib/seoPages';

/**
 * Generic renderer for the high-intent SEO landing pages
 * (/hospital-bill-audit, /dispute-hospital-bill, /itemized-hospital-bill,
 * /medical-bill-dispute-letter-template).
 *
 * The page-specific <title>, description, canonical, and JSON-LD are
 * baked into the per-route static HTML at build time by
 * client/scripts/prerender-blog.mjs, so search engines see them on the
 * initial response. This component is the SPA-side render, reusing the
 * blog post visual shell.
 */
export default function SeoLanding({ slug }) {
  const page = SEO_PAGES[slug];

  useEffect(() => {
    if (page) {
      document.title = `${page.title} | TallyMD`;
      trackViewContent({
        name: page.title,
        category: 'seo-landing',
        id: slug,
      });
    }
  }, [page, slug]);

  if (!page) return null;

  return (
    <>
      <BlogNav />

      <main id="main-content" className="blog-shell">
        <article className="post">
          <header className="post-head container">
            <p className="blog-eyebrow">Guide</p>
            <h1 className="post-title">{page.h1}</h1>
            <p className="post-lede">{page.description}</p>
          </header>

          <div
            className="post-body container"
            dangerouslySetInnerHTML={{ __html: page.html }}
          />

          <div className="post-cta container">
            <div className="post-cta__inner">
              <h2 className="post-cta__head">
                Get a real audit of your hospital bill in 60 seconds.
              </h2>
              <p className="post-cta__sub">
                $39 flat. We find the documented errors, draft your dispute
                letter, and refund you in full within 14 days — including if
                we find nothing worth disputing.
              </p>
              <a href="/hospital-bill-audit" className="post-cta__btn">
                Audit your bill for $39 →
              </a>
            </div>
          </div>
        </article>
      </main>

      <BlogFooter />
    </>
  );
}

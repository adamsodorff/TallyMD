import { useEffect } from 'react';
import { allPosts, formatDate } from '../lib/blog';
import { trackViewContent } from '../lib/fbq';
import '../components/LandingV3.css';
import './Blog.css';

/**
 * /blog — index page listing all posts.
 *
 * Visuals borrow the paper/cream design tokens from LandingV3.css so we
 * don't introduce a new design language. Newsreader for the article
 * title, IBM Plex Sans for body. Cards link to /blog/{slug}.
 */
export default function Blog() {
  useEffect(() => {
    document.title = 'Blog | TallyMD';
    trackViewContent({
      name: 'Blog index',
      category: 'blog-index',
    });
  }, []);

  return (
    <>
      <BlogNav />

      <main id="main-content" className="blog-shell">
        <div className="container blog-hero">
          <p className="blog-eyebrow">TallyMD Journal</p>
          <h1 className="blog-title">Hospital bill dispute guides</h1>
          <p className="blog-lede">
            Plain-language guides on auditing your hospital bill, spotting
            real billing errors, and writing dispute letters that hospitals
            actually take seriously.
          </p>
        </div>

        <div className="container blog-list">
          {allPosts.length === 0 ? (
            <p className="blog-empty">No posts yet.</p>
          ) : (
            allPosts.map((post) => (
              <a
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="blog-card"
              >
                <h2 className="blog-card__title">{post.title}</h2>
                <p className="blog-card__desc">{post.description}</p>
                <div className="blog-card__meta">
                  {post.date && (
                    <span className="blog-card__date">
                      {formatDate(post.date)}
                    </span>
                  )}
                  {post.date && post.readTime && (
                    <span className="blog-card__sep" aria-hidden="true">·</span>
                  )}
                  {post.readTime && (
                    <span className="blog-card__readtime">{post.readTime}</span>
                  )}
                </div>
              </a>
            ))
          )}
        </div>
      </main>

      <BlogFooter />
    </>
  );
}

/**
 * Inline nav for blog pages. Mirrors NavV3's visual style but routes
 * homepage-anchor links back to / (so e.g. "FAQ" navigates to /#faq
 * rather than /blog#faq).
 */
export function BlogNav() {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <nav>
        <div className="nav-inner">
        <div className="brand">
          <a
            href="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              textDecoration: 'none',
            }}
          >
            <span className="logo-mark">
              <span className="logo-tally">||||</span>
            </span>
            <span className="wordmark">TallyMD</span>
          </a>
        </div>
        <div className="nav-right">
          <a href="/#how-detailed" className="nav-link">How it works</a>
          <a href="/#errors" className="nav-link">What we find</a>
          <a href="/#faq" className="nav-link">FAQ</a>
          <a href="/blog" className="nav-link nav-link--current">Blog</a>
          <a
            href="/hospital-bill-audit"
            className="btn-ink"
            style={{ textDecoration: 'none' }}
          >
            Audit your bill
          </a>
        </div>
      </div>
      </nav>
    </>
  );
}

export function BlogFooter() {
  return (
    <footer className="blog-foot">
      <div className="container">
        <p className="blog-foot__brand">TallyMD</p>
        <p className="blog-foot__line">
          <a href="/">Home</a>
          <span aria-hidden="true">·</span>
          <a href="/blog">Blog</a>
          <span aria-hidden="true">·</span>
          <a href="/privacy">Privacy</a>
          <span aria-hidden="true">·</span>
          <a href="/terms">Terms</a>
          <span aria-hidden="true">·</span>
          <a href="mailto:hello@tallymd.com">Contact</a>
        </p>
      </div>
    </footer>
  );
}

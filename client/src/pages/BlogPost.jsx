import { useEffect } from 'react';
import { getPost, formatDate } from '../lib/blog';
import { BlogNav, BlogFooter } from './Blog';
import { trackViewContent } from '../lib/fbq';
import '../components/LandingV3.css';
import './Blog.css';
import './BlogPost.css';

/**
 * /blog/{slug} — single post template.
 *
 * The static SEO surface (<title>, <meta>, OG, JSON-LD) is injected at
 * build time by client/scripts/prerender-blog.mjs into the per-slug
 * dist/blog/{slug}/index.html. This component handles the SPA-side
 * render after first paint. document.title is also set client-side
 * for client-side route changes (e.g. user navigates from /blog).
 */
export default function BlogPost({ slug }) {
  const post = getPost(slug);

  useEffect(() => {
    if (post) {
      document.title = `${post.title} | TallyMD`;
      trackViewContent({
        name: post.title,
        category: 'blog',
        id: post.slug,
        type: 'article',
      });
    } else {
      document.title = 'Post not found | TallyMD';
    }
  }, [post]);

  if (!post) {
    return (
      <>
        <BlogNav />
        <main className="blog-shell">
          <div className="container post-missing">
            <p className="blog-eyebrow">404</p>
            <h1 className="blog-title">Post not found</h1>
            <p className="blog-lede">
              We couldn't find a post at this URL.{' '}
              <a href="/blog">Back to all posts →</a>
            </p>
          </div>
        </main>
        <BlogFooter />
      </>
    );
  }

  return (
    <>
      <BlogNav />

      <main id="main-content" className="blog-shell">
        <article className="post">
          <header className="post-head container">
            <p className="blog-eyebrow">
              <a href="/blog" className="post-back">← All posts</a>
            </p>
            <h1 className="post-title">{post.title}</h1>
            <p className="post-lede">{post.description}</p>
            <div className="post-meta">
              {post.date && <span>{formatDate(post.date)}</span>}
              {post.date && post.readTime && (
                <span aria-hidden="true">·</span>
              )}
              {post.readTime && <span>{post.readTime}</span>}
              {post.author && <span aria-hidden="true">·</span>}
              {post.author && <span>By {post.author}</span>}
            </div>
          </header>

          {/* Top-of-post CTA banner — fires above the fold on every post */}
          <div className="container">
            <aside className="post-cta-top" aria-label="Audit your bill">
              <div className="post-cta-top__copy">
                <strong>Got a hospital bill in front of you?</strong>
                <span> TallyMD audits it line by line in 60 seconds. $39 flat, full refund within 14 days if we find nothing worth disputing.</span>
              </div>
              <a href="/hospital-bill-audit" className="post-cta-top__btn">
                Audit your bill for $39 →
              </a>
            </aside>
          </div>

          {/*
            Pre-rendered HTML from client/scripts/build-blog-index.mjs.
            See note in lib/blog.js — runtime markdown parsing is
            deliberately NOT done in the browser bundle. The HTML is
            already sanitized at build time by react-markdown's static
            renderer (same component used previously at runtime, so
            output is structurally identical), and the markdown source
            is author-controlled, so dangerouslySetInnerHTML is safe
            here.
          */}
          <div
            className="post-body container"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />

          <div className="post-cta container">
            <div className="post-cta__inner">
              <h2 className="post-cta__head">
                Found something on your own bill that doesn't look right?
              </h2>
              <p className="post-cta__sub">
                Upload it to TallyMD. We'll find the documented errors against
                the four engine categories, show you exactly what to dispute,
                and draft the letter for you. $39 flat, full refund within 14
                days — including if we find nothing worth disputing.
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

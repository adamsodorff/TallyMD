import { useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { getPost, formatDate } from '../lib/blog';
import { BlogNav, BlogFooter } from './Blog';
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

      <main className="blog-shell">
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

          <div className="post-body container">
            <ReactMarkdown
              components={{
                a: ({ href, children, ...props }) => {
                  const isExternal = href && /^https?:\/\//.test(href);
                  return (
                    <a
                      href={href}
                      {...(isExternal ? { rel: 'noopener noreferrer', target: '_blank' } : {})}
                      {...props}
                    >
                      {children}
                    </a>
                  );
                },
              }}
            >
              {post.body}
            </ReactMarkdown>
          </div>

          <div className="post-cta container">
            <div className="post-cta__inner">
              <h2 className="post-cta__head">
                Found something on your own bill that doesn't look right?
              </h2>
              <p className="post-cta__sub">
                Upload it to TallyMD. We'll find the documented errors,
                show you exactly what to dispute, and draft the letter for you.
                $39, with a 14-day refund window if it didn't help.
              </p>
              <a href="/#upload" className="post-cta__btn">
                Upload your bill →
              </a>
            </div>
          </div>
        </article>
      </main>

      <BlogFooter />
    </>
  );
}

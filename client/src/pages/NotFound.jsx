import { useEffect } from 'react';
import { BlogNav, BlogFooter } from './Blog';
import '../components/LandingV3.css';
import './Blog.css';

/**
 * 404 page — rendered both client-side (when the SPA is bootstrapped at
 * a path App.jsx doesn't recognize) and as a static dist/404.html shell
 * served by Vercel for unmatched routes.
 *
 * Vercel's static-file routing serves dist/404.html with HTTP 404
 * automatically when no rewrite matches and no static file exists at
 * the requested path. With the catch-all rewrite removed in
 * vercel.json, that's how unknown URLs get a real 404 status code
 * instead of a soft-200 SPA fallback.
 */
export default function NotFound() {
  useEffect(() => {
    document.title = 'Page not found | TallyMD';
  }, []);

  return (
    <>
      <BlogNav />

      <main className="blog-shell">
        <div className="container post-missing">
          <p className="blog-eyebrow">404</p>
          <h1 className="blog-title">We couldn&rsquo;t find that page</h1>
          <p className="blog-lede">
            The page you were looking for doesn&rsquo;t exist or has moved.
            Try one of these instead:
          </p>
          <ul style={{
            marginTop: '24px',
            paddingLeft: '20px',
            lineHeight: '2',
            fontSize: '17px',
          }}>
            <li><a href="/">TallyMD home — audit your hospital bill</a></li>
            <li><a href="/hospital-bill-audit">What&rsquo;s in a hospital bill audit</a></li>
            <li><a href="/dispute-hospital-bill">How to dispute a hospital bill</a></li>
            <li><a href="/itemized-hospital-bill">How to get an itemized hospital bill</a></li>
            <li><a href="/medical-bill-dispute-letter-template">Medical bill dispute letter template</a></li>
            <li><a href="/blog">All articles</a></li>
          </ul>
        </div>
      </main>

      <BlogFooter />
    </>
  );
}

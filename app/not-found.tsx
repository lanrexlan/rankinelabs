import Link from 'next/link';
import SiteShell from '@/components/SiteShell';

export default function NotFound() {
  return (
    <SiteShell>
      <section className="sec legal-sec">
        <div className="wrap legal-wrap">
          <div className="sec-tag"><span className="idx">(404)</span><span className="name">Page not found</span></div>
          <h1 className="legal-title">This page doesn&rsquo;t exist.</h1>
          <p className="legal-sub">The page may have moved. Try the Knowledge Hub or head back to the homepage.</p>
          <div className="hero-links">
            <Link className="text-link" href="/">Home <span>→</span></Link>
            <Link className="text-link" href="/knowledge-hub">Knowledge Hub <span>→</span></Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

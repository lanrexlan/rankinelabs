import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer className="footer" aria-label="Site footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <div className="footer-wordmark">
              Rankine<span>&reg;</span>
              <br />
              Innovation Lab
            </div>
            <div className="footer-tagline">Intelligence for a Liveable Future</div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/Images/rankine_logo.svg" className="footer-logo-icon" alt="" />
        </div>

        <div className="footer-grid">
          <p className="footer-note">
            Bridging the gap between advanced technology and sustainable development through applied
            research, education, and systems innovation.
          </p>
          <div>
            <div className="footer-col-title">Navigation</div>
            <ul className="footer-links">
              <li><Link href="/about">About the Lab</Link></li>
              <li><Link href="/#method">The Rankine Method</Link></li>
              <li><Link href="/#focus">Focus Areas</Link></li>
              <li><Link href="/programmes">Programmes</Link></li>
              <li><Link href="/team">Team</Link></li>
            </ul>
          </div>
          <div>
            <div className="footer-col-title">Domains</div>
            <ul className="footer-links">
              <li><Link href="/#focus">AI for STEM</Link></li>
              <li><Link href="/#focus">Sustainability</Link></li>
              <li><Link href="/#focus">Smart Agriculture</Link></li>
              <li><Link href="/#focus">Cross-Disciplinary</Link></li>
              <li><Link href="/knowledge-hub">Knowledge Hub</Link></li>
            </ul>
          </div>
          <div>
            <div className="footer-col-title">Engage</div>
            <ul className="footer-links">
              <li><Link href="/contact">Research Collaboration</Link></li>
              <li><Link href="/contact">Training Enquiries</Link></li>
              <li><Link href="/contact">Speaking</Link></li>
              <li><a href="mailto:admin@rankineinnovationlab.com">admin@rankineinnovationlab.com</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">&copy; {process.env.BUILD_YEAR} Rankine Innovation Lab. All rights reserved.</p>
          <div className="footer-legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/sitemap">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

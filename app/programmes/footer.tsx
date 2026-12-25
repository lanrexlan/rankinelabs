import Link from 'next/link';

export default function ProgrammesFooter() {
  return (
    <footer className="footer" aria-label="Site footer"><div className="wrap"><div className="footer-top"><div><div className="footer-wordmark">Rankine<span>®</span>
    <br />Innovation Lab</div>
    <div className="footer-tagline">Intelligence for a Liveable Future</div></div>
    <img src="/Images/rankine_logo.svg" className="footer-logo-icon" alt="Rankine Innovation Lab logo" /></div>
    <div className="footer-grid"><p className="footer-note">Bridging the gap between advanced technology and sustainable development through applied research, education, and systems innovation.</p>
    <div><div className="footer-col-title">Navigation</div>
    <ul className="footer-links"><li><Link href="/">Home</Link></li>
    <li><Link href="/about">About the Lab</Link></li>
    <li><Link href="/about#method">The Rankine Method</Link></li>
    <li><Link href="/#focus">Focus Areas</Link></li>
    <li><Link href="/team">Team</Link></li></ul></div>
    <div><div className="footer-col-title">Programmes</div>
    <ul className="footer-links"><li><a href="#panel-learners">For Learners</a></li>
    <li><a href="#panel-professionals">For Professionals</a></li>
    <li><a href="#panel-organisations">For Organisations</a></li>
    <li><a href="#featured">AI for STEM</a></li>
    <li><a href="#delivery">Delivery Formats</a></li></ul></div>
    <div><div className="footer-col-title">Engage</div>
    <ul className="footer-links"><li><a href="mailto:admin@rankineinnovationlab.com">Request a Programme Deck</a></li>
    <li><a href="mailto:admin@rankineinnovationlab.com">Join a Cohort</a></li>
    <li><a href="mailto:admin@rankineinnovationlab.com">Speaking</a></li>
    <li><a href="mailto:admin@rankineinnovationlab.com">admin@rankineinnovationlab.com</a></li></ul></div></div>
    <div className="footer-bottom"><p className="footer-copy">© {process.env.BUILD_YEAR} Rankine Innovation Lab. All rights reserved.</p>
    <div className="footer-legal"><Link href="/privacy">Privacy</Link>{' '}
    <Link href="/terms">Terms</Link>{' '}
    <Link href="/sitemap">Sitemap</Link></div></div></div></footer>
  );
}

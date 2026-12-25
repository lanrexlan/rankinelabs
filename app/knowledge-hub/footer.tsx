import Link from 'next/link';

export default function KnowledgeHubFooter() {
  return (
    <footer className="footer" aria-label="Site footer"><div className="wrap"><div className="footer-top"><div><div className="footer-wordmark">Rankine<span>®</span>
    <br />Innovation Lab</div>
    <div className="footer-tagline">Intelligence for a Liveable Future</div></div>
    <img src="/Images/rankine_logo.svg" className="footer-logo-icon" alt="Rankine Innovation Lab logo" /></div>
    <div className="footer-grid"><p className="footer-note">Bridging the gap between advanced technology and sustainable development through applied research, education, and systems innovation.</p>
    <div><div className="footer-col-title">Navigation</div>
    <ul className="footer-links"><li><Link href="/">Home</Link></li>
    <li><Link href="/about">About the Lab</Link></li>
    <li><Link href="/programmes">Programmes</Link></li>
    <li><Link href="/research">Research &amp; Project</Link></li>
    <li><Link href="/team">Team</Link></li></ul></div>
    <div><div className="footer-col-title">Knowledge Hub</div>
    <ul className="footer-links"><li><a href="#kh-resources">Featured Resources</a></li>
    <li><a href="#kh-categories">Browse by Category</a></li>
    <li><a href="#kh-editorial">Deep Reads</a></li>
    <li><a href="#kh-subscribe">Subscribe to Lab Notes</a></li>
    <li><a href="#kh-discover">Search All Resources</a></li></ul></div>
    <div><div className="footer-col-title">Connect</div>
    <ul className="footer-links"><li><a href="mailto:admin@rankineinnovationlab.com">Knowledge Submissions</a></li>
    <li><a href="mailto:admin@rankineinnovationlab.com">Research Collaboration</a></li>
    <li><a href="mailto:admin@rankineinnovationlab.com">Programme Enquiries</a></li>
    <li><a href="mailto:admin@rankineinnovationlab.com">admin@rankineinnovationlab.com</a></li></ul></div></div>
    <div className="footer-bottom"><p className="footer-copy">© {process.env.BUILD_YEAR} Rankine Innovation Lab. All rights reserved.</p>
    <div className="footer-legal"><Link href="/privacy">Privacy</Link>{' '}
    <Link href="/terms">Terms</Link>{' '}
    <Link href="/sitemap">Sitemap</Link></div></div></div></footer>
  );
}

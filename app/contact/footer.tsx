'use client';

import Link from 'next/link';

export default function ContactFooter() {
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
    <li><Link href="/knowledge-hub">Knowledge Hub</Link></li>
    <li><Link href="/team">Team</Link></li></ul></div>
    <div><div className="footer-col-title">Contact</div>
    <ul className="footer-links"><li><a href="mailto:admin@rankineinnovationlab.com">admin@rankineinnovationlab.com</a></li>
    <li><a href="mailto:ridwan@rankineinnovationlab.com">ridwan@rankineinnovationlab.com</a></li>
    <li><a href="mailto:habeeb.adegoke@rankineinnovationlab.com">habeeb.adegoke@rankineinnovationlab.com</a></li></ul></div>
    <div><div className="footer-col-title">Enquiry Types</div>
    <ul className="footer-links"><li><a href="#ct-form" onClick={() => { (window as any).setType('Programme Enquiry'); }}>Programmes</a></li>
    <li><a href="#ct-form" onClick={() => { (window as any).setType('Research Collaboration'); }}>Research &amp; Project</a></li>
    <li><a href="#ct-form" onClick={() => { (window as any).setType('Speaking Invitation'); }}>Speaking</a></li>
    <li><a href="#ct-form" onClick={() => { (window as any).setType('General Enquiry'); }}>General Enquiry</a></li></ul></div></div>
    <div className="footer-bottom"><p className="footer-copy">© {process.env.BUILD_YEAR} Rankine Innovation Lab. All rights reserved.</p>
    <div className="footer-legal"><Link href="/privacy">Privacy</Link>{' '}
    <Link href="/terms">Terms</Link>{' '}
    <Link href="/sitemap">Sitemap</Link></div></div></div></footer>
  );
}

import Link from 'next/link';

export default function FloodsightFooter() {
  return (
    <footer className="footer" aria-label="Site footer"><div className="wrap"><div className="footer-top"><div><div className="footer-wordmark">FloodSight<br />Lagos</div>
    <div className="footer-tagline">A Rankine Innovation Lab Research Project</div></div>
    <img src="/Images/rankine_logo.svg" className="footer-logo-icon" alt="Rankine Innovation Lab logo" /></div>
    <div className="footer-grid"><p className="footer-note">Real-time flood risk intelligence for Lagos, built on satellite terrain analysis, machine learning, and dual-stream rainfall data — so residents and responders know before the water rises.</p>
    <div><div className="footer-col-title">FloodSight</div>
    <ul className="footer-links"><li><a href="#live-map">Live Map</a></li>
    <li><a href="#how-it-works">How It Works</a></li>
    <li><a href="#track-record">Track Record</a></li>
    <li><a href="#subscribe">Get Alerts</a></li></ul></div>
    <div><div className="footer-col-title">Rankine Innovation Lab</div>
    <ul className="footer-links"><li><Link href="/">Home</Link></li>
    <li><Link href="/about">About the Lab</Link></li>
    <li><Link href="/research">Research &amp; Project</Link></li>
    <li><Link href="/contact">Contact</Link></li></ul></div>
    <div><div className="footer-col-title">Data</div>
    <ul className="footer-links"><li><a href="https://open-meteo.com" target="_blank" rel="noopener">Open-Meteo (NOAA GFS)</a></li>
    <li><a href="https://floodsight-starter.onrender.com/docs" target="_blank" rel="noopener">API Docs</a></li></ul></div></div>
    <div className="footer-bottom"><p className="footer-copy">© 2026 Rankine Innovation Lab · FloodSight Lagos · 15 LGAs monitored</p>
    <div className="footer-legal"><Link href="/privacy">Privacy</Link>{' '}
    <Link href="/terms">Terms</Link>{' '}
    <Link href="/sitemap">Sitemap</Link></div></div></div></footer>
  );
}

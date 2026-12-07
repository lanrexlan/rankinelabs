import Link from 'next/link';

export default function HealthFooter() {
  return (
    <footer className="footer" aria-label="Site footer"><div className="wrap"><div className="footer-top"><div><div className="footer-wordmark">FloodSight<br />Health</div>
    <div className="footer-tagline">Flood-to-Malaria Early Warning · Lagos, Nigeria</div></div>
    <img src="/Images/rankine_logo.svg" className="footer-logo-icon" alt="Rankine Innovation Lab logo" /></div>
    <div className="footer-grid"><p className="footer-note">FloodSight Health converts flood inundation data into malaria outbreak probability, giving Community Health Extension Workers a 17–24 day head start to pre-position nets and rapid diagnostic tests.</p>
    <div><div className="footer-col-title">Health Layer</div>
    <ul className="footer-links"><li><a href="#how-it-works">How It Works</a></li>
    <li><a href="#trial">MEL Trial</a></li>
    <li><a href="#evidence">Evidence</a></li>
    <li><Link href="/floodsight">Flood Map</Link></li></ul></div>
    <div><div className="footer-col-title">Live Tools</div>
    <ul className="footer-links"><li><a href="https://floodsight-starter.onrender.com/dashboard/health/" target="_blank" rel="noopener">Health Dashboard</a></li>
    <li><a href="https://floodsight-starter.onrender.com/dashboard/" target="_blank" rel="noopener">Live Alerts</a></li>
    <li><a href="https://floodsight-starter.onrender.com/docs" target="_blank" rel="noopener">API Docs</a></li></ul></div>
    <div><div className="footer-col-title">Grant</div>
    <p className="footer-grant"><strong>NEXA PoC Grant</strong>
    <br />Grand Challenges Canada ·<br />Science for Africa Foundation</p></div></div>
    <div className="footer-bottom"><p className="footer-copy">© 2026 Rankine Innovation Lab · FloodSight Health · Lagos Pilot</p>
    <div className="footer-legal"><Link href="/privacy">Privacy</Link>{' '}
    <Link href="/terms">Terms</Link>{' '}
    <Link href="/sitemap">Sitemap</Link></div></div></div></footer>
  );
}

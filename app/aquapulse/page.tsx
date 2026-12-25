import type { Metadata } from 'next';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import '../mycoloop/page.css';
import './page.css';

const title = 'AquaPulse | Rankine Innovation Lab';
const description =
  'AquaPulse is a clamp-on sensor that uses sound, soil moisture and onboard AI to find leaks in water networks. The hardware is in development at Rankine Innovation Lab.';
const image = 'https://rankineinnovationlab.com/Images/films/aquapulse.jpg';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/aquapulse' },
  openGraph: { title, description, url: '/aquapulse', images: [image], type: 'website' },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

// The investor deck button only renders when the PDF has been added to /public.
const hasDeck = existsSync(join(process.cwd(), 'public', 'AquaPulse_Pitch_Deck.pdf'));

const FACTS = [
  ['94%', 'Model accuracy on recordings'],
  ['Dual', 'Acoustic + moisture sensing'],
  ['Solar', 'Battery-backed, off-grid design'],
  ['4G', 'Plus WiFi, cloud dashboard and SMS'],
] as const;

const SPECS = [
  ['Acoustic Range', '500 to 4,500 Hz leak-signature band'],
  ['Moisture Sensing', 'Subsurface soil anomaly detection'],
  ['Power', 'Solar-battery hybrid, fully off-grid'],
  ['Connectivity', 'WiFi · 4G · Cloud dashboard · SMS'],
] as const;

const FEATURES = [
  ['01', 'Two kinds of sensing', 'A piezo-electric acoustic sensor and a subsurface soil moisture probe work together to catch leaks that acoustic-only systems miss.'],
  ['02', 'Onboard AST-MLP AI engine', 'It classifies leaks in near real time, and its attention maps show why.'],
  ['03', 'Solar and battery power', 'It can run fully off-grid in rural and remote areas and places with little infrastructure.'],
  ['04', 'Clamps on from outside', 'It fits valves, hydrants and pipe saddles without excavation or an interruption to service.'],
  ['05', 'Real-time alerts', 'They arrive by cloud dashboard, WiFi, 4G and SMS.'],
] as const;

export default function AquaPulsePage() {
  return (
    <SiteShell>
      <section className="hero" aria-labelledby="pageTitle">
        <div className="wrap">
          <div className="hero-meta">
            <span className="mono">Research / AquaPulse</span>
            <span className="mono" style={{ textAlign: 'center' }}>Water Intelligence</span>
            <span className="mono">Hardware in development</span>
          </div>
          <div className="hero-title-block">
            <h1 className="hero-headline hero-headline--page" id="pageTitle">
              Find leaks <em>without digging</em>
            </h1>
            <div className="hero-below">
              <div className="hero-links">
                <a className="text-link" href="#how">How it works <span>↓</span></a>
                <a className="text-link" href="#compare">How it compares <span>↓</span></a>
              </div>
              <p className="hero-lede">
                AquaPulse uses sound, soil moisture and AI to find leaks in water networks. The sensor is designed to clamp onto a pipe from outside and send an alert when it detects one.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="stats" aria-label="AquaPulse at a glance" style={{ borderTop: '1px solid var(--line)' }}>
        <div className="wrap">
          <div className="stats-grid">
            {FACTS.map(([v, l], i) => (
              <div className={`stat-cell reveal${i ? ` reveal-delay-${i}` : ''}`} key={l}>
                <div className="stat-num ml-num">{v}</div>
                <div className="stat-label mono">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-dark" id="sensor" aria-labelledby="sensorHeading">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-tag reveal"><span className="idx">(01)</span> <span className="name">The Sensor</span></div>
            <h2 className="sec-title reveal reveal-delay-1" id="sensorHeading">AquaPulse <em>AP-100</em></h2>
          </div>
          <div className="flagship-grid">
            <div>
              <p className="flagship-kicker reveal">
                The <strong>AP-100 Smart Leak Detection Sensor</strong> finds leaks in water networks using AI. It is the only solution that combines acoustic sensing, soil moisture probing and onboard AI.
              </p>
              <p className="flagship-kicker reveal reveal-delay-1">
                The leak-detection model reached 94% accuracy on recordings from an operating water network in Hong Kong. The research has been submitted to <em style={{ fontStyle: 'italic' }}>Water Research</em> (Elsevier, IF: 12.4). AP-100 hardware is in development.
              </p>
              <div className="aq-specs reveal reveal-delay-2">
                {SPECS.map(([l, v]) => (
                  <div className="aq-spec" key={l}><div className="lbl">{l}</div><div className="val">{v}</div></div>
                ))}
              </div>
            </div>
            <div className="flagship-media">
              <div className="flagship-img-frame reveal">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="flagship-img" src="/Images/aquapulse.jpg" alt="Visualisation of the AquaPulse AP-100 sensor on a pipe network" loading="lazy" />
              </div>
              <div className="flagship-img-caption reveal reveal-delay-1">
                <span className="mono">AP-100 product visualisation, made with AI tools. Not a field photograph.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec-line" id="how" aria-labelledby="howHeading">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-tag reveal"><span className="idx">(02)</span> <span className="name">How It Works</span></div>
            <h2 className="sec-title reveal reveal-delay-1" id="howHeading">From a sound <em>to an alert</em></h2>
          </div>
          <figure className="film reveal">
            <video controls playsInline preload="none" poster="/Images/films/aquapulse.jpg" src="/Videos/aquapulse-how-it-works.mp4" aria-label="How AquaPulse works: a sensor clamped to a pipe listens for a leak, a probe checks the soil, AI on the device decides, and an alert goes to the repair team. Music and on-screen text, no speech." />
            <figcaption>Film, 48 seconds. Animated drawing of how the AP-100 is designed to work. The hardware is in development.</figcaption>
          </figure>
          <div className="index-list">
            {FEATURES.map(([n, h, p]) => (
              <div className="index-row ml-row reveal" key={n}>
                <span className="num">{n}</span>
                <h3 className="row-title">{h}</h3>
                <p className="row-desc">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-dark" id="compare" aria-labelledby="compareHeading">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-tag reveal"><span className="idx">(03)</span> <span className="name">Comparison</span></div>
            <h2 className="sec-title reveal reveal-delay-1" id="compareHeading">How AquaPulse <em>stands apart</em></h2>
          </div>
          <div className="dark-table-wrap reveal">
      <table className="dark-table" aria-label="AquaPulse competitive comparison"><thead><tr><th>Feature</th>
      <th>AquaPulse AP-100</th>
      <th>Echologics LeakFinderST</th>
      <th>HWM Permalog+</th>
      <th>Sewerin CORRELUX P-2</th></tr></thead>
      <tbody><tr><td>Detection Method</td>
      <td>Acoustic + Moisture{' '}
      <span className="tag-unique">Unique</span></td>
      <td>Acoustic only</td>
      <td>Noise logging only</td>
      <td>Acoustic correlation</td></tr>
      <tr><td>AI / Machine Learning</td>
      <td><span className="tick">✓</span>{' '}94% accuracy</td>
      <td>Cross-correlation only</td>
      <td>Cloud analytics</td>
      <td><span className="cross">✗</span></td></tr>
      <tr><td>Real-time Alerts</td>
      <td><span className="tick">✓</span>{' '}Cloud + SMS</td>
      <td><span className="cross">✗</span></td>
      <td>Partial (scheduled)</td>
      <td><span className="cross">✗</span></td></tr>
      <tr><td>Moisture Sensing</td>
      <td><span className="tick">✓</span>{' '}Unique advantage</td>
      <td><span className="cross">✗</span></td>
      <td><span className="cross">✗</span></td>
      <td><span className="cross">✗</span></td></tr>
      <tr><td>Off-grid / Solar Power</td>
      <td><span className="tick">✓</span>{' '}Fully capable</td>
      <td><span className="cross">✗</span></td>
      <td>Battery only</td>
      <td>Battery only</td></tr>
      <tr><td>Emerging Market Fit</td>
      <td><span className="tick">Excellent</span></td>
      <td>Poor</td>
      <td>Moderate</td>
      <td>Moderate</td></tr></tbody></table>
          </div>
        </div>
      </section>

      <section className="cta" aria-labelledby="ctaHeading">
        <div className="wrap">
          <div className="sec-tag reveal"><span className="idx">(04)</span> <span className="name">Work With Us</span></div>
          <h2 className="cta-title reveal reveal-delay-1" id="ctaHeading">Partner on <em>AquaPulse</em></h2>
          <p className="cta-sub reveal reveal-delay-2">
            We welcome conversations with water utilities, research teams and funders about AquaPulse.
          </p>
          <div className="cta-actions reveal reveal-delay-2">
            <Link href="/contact" className="btn-solid">Partner With Us</Link>
            {hasDeck && <a href="/AquaPulse_Pitch_Deck.pdf" target="_blank" rel="noopener" className="btn-outline">View Investor Deck</a>}
            <Link href="/research" className="btn-outline">View All Research</Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

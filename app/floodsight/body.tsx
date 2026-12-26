'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import init from './legacy-script';

// Turn on only once alert delivery is running and tested end to end.
const SIGNUPS_OPEN = true;

export default function FloodsightBody() {
  useEffect(() => init(), []);
  return (
    <>
      <section className="hero" aria-labelledby="heroHeading"><div className="wrap"><div className="hero-meta"><span className="mono">FloodSight Lagos: live intelligence</span>{' '}
      <span className="mono" style={{ textAlign: "center" }}>Flood Risk · Early Warning</span>{' '}
      <span className="mono">20 LGAs Monitored</span></div>
      <div className="hero-title-block"><h1 className="hero-headline hero-headline--page" id="heroHeading">Know before the water{' '}
      <em>rises</em></h1>
      <div className="hero-below"><div className="hero-links"><a className="text-link" href="#live-map">View live map{' '}
      <span>↓</span></a>{' '}
      <a className="text-link" href="#how-it-works">How it works{' '}
      <span>↓</span></a></div>
      <p className="hero-lede">FloodSight uses terrain analysis and live weather data to predict where flooding is most likely in Lagos. It is designed to give residents, responders and planners hours of advance notice.</p></div></div></div></section>
      <section className="stats" id="status-band" aria-label="Live flood conditions" style={{ borderTop: "1px solid var(--line)" }}><div className="wrap"><div className="status-loading mono" id="status-loading">Loading live conditions<span className="dots" /></div>
      <div id="status-content" style={{ display: "none" }}><div className="level-row"><span className="level-dot" id="level-dot" />{' '}
      <span className="mono level-label" id="level-label" /></div>
      <h2 className="sec-title" id="status-headline" style={{ fontSize: "clamp(1.8rem,3.4vw,2.6rem)" }} />
      <p className="sec-head-note" id="status-summary" />
      <div className="stats-grid"><div className="stat-cell"><div className="stat-num" id="rain-obs-val" style={{ fontSize: "clamp(1.6rem,3vw,2.4rem)" }} />
      <div className="stat-label mono">Observed · past 24h</div>
      <p className="rain-plain" id="rain-obs-plain" /></div>
      <div className="stat-cell"><div className="stat-num" id="rain-fc-val" style={{ fontSize: "clamp(1.6rem,3vw,2.4rem)" }} />
      <div className="stat-label mono">Forecast · next 24h</div>
      <p className="rain-plain" id="rain-fc-plain" /></div>
      <div className="stat-cell"><p className="rain-72-note" id="rain-72-note" /></div>
      <div className="stat-cell"><p className="mono" id="status-updated" style={{ color: "var(--ink-soft)", fontSize: "0.7rem" }} />
      <p className="mono" id="status-next-refresh" style={{ color: "var(--ink-soft)", fontSize: "0.66rem", marginTop: "0.4rem" }} /></div></div></div></div></section>
      <section className="sec sec-line" id="live-map" aria-labelledby="mapHeading"><div className="wrap"><div className="sec-head"><div className="sec-tag reveal"><span className="idx">(01)</span>{' '}
      <span className="name">Interactive Risk Map</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="mapHeading">See every street,{' '}
      <em>every risk level</em></h2>
      <p className="sec-head-note reveal reveal-delay-2" style={{ marginTop: "1.25rem" }}>This map shows flood risk across Lagos. Taller columns mean higher risk. Bright red squares are under a flood Warning now, and amber ones are under a Watch. Alert colours use both the rain observed in the last 24 hours and the forecast for the next 48 hours. Click any cell for details.</p></div>
      <div className="media-frame is-waiting reveal" id="map-frame"><div className="media-badge" id="live-badge">Live · updates every 30 min</div>
      <iframe id="map-iframe" title="FloodSight Lagos Live Map" loading="lazy" allow="fullscreen" />
      <div className="map-wait" id="map-wait"><div className="map-wait-bars" aria-hidden="true"><i /><i /><i /><i /><i /></div>
      <div role="status"><p className="map-wait-title" id="map-wait-title">Loading the map</p>
      <p className="map-wait-text" id="map-wait-text">One moment.</p></div>
      <button type="button" className="map-wait-retry" id="map-wait-retry" hidden>Try again</button></div></div>
      <figure className="film reveal">
        <video controls playsInline preload="none" poster="/Images/films/floodsight.jpg?v=2" src="/Videos/floodsight-map-guide.mp4?v=2" aria-label="How to read the FloodSight map: colours show flood risk, taller means higher risk, amber is a Watch, bright red is a Warning, and what to do for each. Music and on-screen text, no speech." />
        <figcaption>How to read the map, in 45 seconds. The alerts in the film are examples.</figcaption>
      </figure>
      </div></section>
      <section className="sec sec-line" aria-labelledby="rainHeading"><div className="wrap"><div className="sec-head"><div className="sec-tag reveal"><span className="idx">(02)</span>{' '}
      <span className="name">Plain-English Guide</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="rainHeading">What does rainfall{' '}
      <em>feel like?</em></h2>
      <p className="sec-head-note reveal reveal-delay-2" style={{ marginTop: "1.25rem" }}>Weather forecasts measure rain in millimetres (mm), which means little to most people. Here is what each level feels like on the ground in Lagos.</p></div>
      <div className="prog-grid" style={{ borderTop: "1px solid var(--line)" }}><div className="prog-cell reveal"><span className="num">0 to 5 mm / day</span>
      <h3>Barely Any Rain</h3>
      <p>A few stray drops. You won't need an umbrella. Streets stay dry.</p></div>
      <div className="prog-cell reveal"><span className="num">5 to 20 mm / day</span>
      <h3>Light Shower</h3>
      <p>A brief afternoon drizzle. Puddles form quickly but drain within minutes.</p></div>
      <div className="prog-cell reveal"><span className="num">20 to 40 mm / day</span>
      <h3>Steady Rain</h3>
      <p>A proper rainy afternoon. Surface water on some roads. Low-lying spots may be soggy.</p></div>
      <div className="prog-cell reveal"><span className="num">40 to 80 mm / day</span>
      <h3>Heavy Downpour</h3>
      <p>A serious Lagos storm. Gutters overflow. High-risk areas begin to flood. Drive carefully.</p></div>
      <div className="prog-cell reveal"><span className="num">80 to 150 mm / day</span>
      <h3>Very Heavy Rain</h3>
      <p>Many roads flood. Vehicles get stranded. Avoid driving unless essential.</p></div>
      <div className="prog-cell reveal"><span className="num">150+ mm / day</span>
      <h3>Extreme Rainfall</h3>
      <p>Among the worst Lagos sees. Severe flooding across the city. Stay home if possible.</p></div></div></div></section>
      <section className="sec sec-line" aria-labelledby="alertHeading"><div className="wrap"><div className="sec-head"><div className="sec-tag reveal"><span className="idx">(03)</span>{' '}
      <span className="name">Understanding Alerts</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="alertHeading">What should{' '}
      <em>I do?</em></h2>
      <p className="sec-head-note reveal reveal-delay-2" style={{ marginTop: "1.25rem" }}>FloodSight issues three levels of alert, based on your area's flood risk and how much rain is expected.</p></div>
      <div className="prog-grid" style={{ borderTop: "1px solid var(--line)" }}><div className="prog-cell reveal"><span className="num safe">All Clear</span>
      <h3>No Alert Now</h3>
      <p>Rainfall is below the level that triggers an alert in the 20 monitored LGAs. This is not a guarantee that no flooding will happen.</p>
      <ul className="prog-outcomes"><li>Go about your day normally</li>
      <li>Check again after heavy rain begins</li>
      <li>Know your nearest high ground just in case</li></ul></div>
      <div className="prog-cell reveal reveal-delay-1"><span className="num watch">Flood Watch</span>
      <h3>Stay Alert</h3>
      <p>Flooding is possible in elevated-risk areas, especially where drainage is poor. Stay alert and be ready to act.</p>
      <ul className="prog-outcomes"><li>Avoid parking in low-lying streets</li>
      <li>Keep valuables off the ground floor</li>
      <li>Monitor conditions, because they may get worse</li>
      <li>Know your evacuation route</li></ul></div>
      <div className="prog-cell reveal reveal-delay-2"><span className="num warn">Flood Warning</span>
      <h3>Act Now</h3>
      <p>Flooding is expected in high and very-high risk areas. Take protective action now. Do not wait for water to arrive.</p>
      <ul className="prog-outcomes"><li>Move to higher ground immediately</li>
      <li>Do not drive through flooded roads</li>
      <li>Disconnect electrical appliances</li>
      <li>Contact emergency services if trapped: 112</li></ul></div></div></div></section>
      <section className="sec sec-line" id="how-it-works" aria-labelledby="worksHeading"><div className="wrap"><div className="sec-head"><div className="sec-tag reveal"><span className="idx">(04)</span>{' '}
      <span className="name">The Science</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="worksHeading">How FloodSight{' '}
      <em>works</em></h2>
      <p className="sec-head-note reveal reveal-delay-2" style={{ marginTop: "1.25rem" }}>Four steps, from raw data to a message on a phone.</p></div>
      <div className="index-list"><div className="index-row reveal"><span className="num">01</span>
      <h3 className="row-title">Terrain Analysis</h3>
      <p className="row-desc">We mapped all 20 Lagos LGAs on a 200 m grid (400 m in Badagry, Epe and Ibeju-Lekki) using satellite elevation data, drainage patterns, and distance to water bodies.</p>
      <span className="row-arrow" aria-hidden="true" /></div>
      <div className="index-row reveal"><span className="num">02</span>
      <h3 className="row-title">Susceptibility Score</h3>
      <p className="row-desc">Each grid cell gets a flood susceptibility score from weighted terrain, land-cover and drainage factors. This score doesn't depend on any one rainfall event.</p>
      <span className="row-arrow" aria-hidden="true" /></div>
      <div className="index-row reveal"><span className="num">03</span>
      <h3 className="row-title">Dual-Stream Rainfall</h3>
      <p className="row-desc">We combine what has already fallen (last 24h, from NOAA GFS weather analysis) with what is coming (the next 48 hours, from the GFS and ICON models). Saturated ground floods faster, even in moderate rain.</p>
      <span className="row-arrow" aria-hidden="true" /></div>
      <div className="index-row reveal"><span className="num">04</span>
      <h3 className="row-title">Morning Briefing</h3>
      <p className="row-desc">During our pilot, an automated SMS briefing went to registered responders every morning with the day's flood outlook. Messages are paused while we prepare the wider service.</p>
      <span className="row-arrow" aria-hidden="true" /></div></div></div></section>
      <section className="sec sec-line" id="track-record" aria-labelledby="trackHeading"><div className="wrap"><div className="sec-head"><div className="sec-tag reveal"><span className="idx">(05)</span>{' '}
      <span className="name">Back-tested on Real Events</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="trackHeading">FloodSight's{' '}
      <em>track record</em></h2>
      <p className="sec-head-note reveal reveal-delay-2" style={{ marginTop: "1.25rem" }}>We replayed the rainfall from 18 documented Lagos floods, from 2011 to 2024, to see what FloodSight would have said. We also ran the alert rule on recorded rain for every day from 2011 to 2025: it would have alerted on about 44 days a year. Live alerts use forecasts, so the real number may be higher.</p></div>
      <div className="accuracy-row" id="accuracy-hero" style={{ display: "none" }}><div><div className="accuracy-num" id="accuracy-num">—</div>
      <div className="accuracy-label" id="accuracy-label">Past floods flagged</div></div>
      <p className="accuracy-desc" id="accuracy-desc" /></div>
      <div className="track-loading mono" id="track-loading">Loading results. The server can take up to a minute to wake…</div>
      <div className="event-table-wrap" id="track-table-wrap" hidden><table className="event-table"><thead><tr><th>Event</th>
      <th>Actual rain (day)</th>
      <th>Actual rain (3 days)</th>
      <th>Documented</th>
      <th>FloodSight predicted</th>
      <th>Area flagged</th>
      <th>Flagged</th>
      <th>Same level</th></tr></thead>
      <tbody id="track-tbody" /></table></div>
      <p className="mono" style={{ fontSize: "0.72rem", color: "var(--ink-soft)", marginTop: "1.5rem" }} id="track-note" hidden>Rainfall data: NASA POWER satellite-corrected daily totals. "Flagged" means FloodSight would have issued a Watch or a Warning. "Same level" means it matched the documented severity exactly. Event sources: NEMA, LASEMA, FloodList, and press reports.</p></div></section>
      <section className="sec sec-dark" id="subscribe" aria-labelledby="subscribeHeading"><div className="wrap"><div className="fs-contact-grid"><div><div className="sec-tag reveal"><span className="idx">(06)</span>{' '}
      <span className="name">Flood Alerts</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="subscribeHeading">Get warned{' '}
      <em>before</em>{' '}the water rises</h2>
      <p className="flagship-kicker reveal reveal-delay-2" style={{ marginTop: "1.25rem" }}>Free SMS flood alerts for your neighbourhood. You'll get a text when FloodSight issues a Watch or Warning for your area, so you can act before roads flood.</p>
      <ul className="benefit-list reveal reveal-delay-2"><li><span>Local: alerts are based on <em>your</em> area's risk level, not a general city warning</span></li>
      <li>We check the rain forecast every three hours, day and night</li>
      <li>Free SMS: you don't need an app or internet to receive alerts</li></ul></div>
      <div className="reveal reveal-delay-1"><h3 style={{ fontFamily: "var(--font-display)", fontWeight: "600", fontSize: "clamp(1.2rem,1.9vw,1.5rem)", letterSpacing: "-0.015em", marginBottom: "1.5rem", color: "var(--paper-on-dark)" }}>{SIGNUPS_OPEN ? 'Sign up free' : 'Free sign-up, opening soon'}</h3>
      {!SIGNUPS_OPEN && <p className="signup-paused" role="status"><strong>The live map is open to everyone now.</strong> SMS sign-up opens soon. Use FloodSight together with official warnings from NiMet and LASEMA. In an emergency, call 112.</p>}
      <fieldset className="form-grid signup-fields" disabled={!SIGNUPS_OPEN} style={{ gridTemplateColumns: "1fr" }}><div className="field"><label htmlFor="sub-name" style={{ color: "var(--paper-on-dark-soft)" }}>Your name (optional)</label>
      <input type="text" id="sub-name" placeholder="e.g. Habeeb" style={{ borderColor: "var(--line-dark)", color: "var(--paper-on-dark)" }} /></div>
      <div className="field"><label htmlFor="sub-phone" style={{ color: "var(--paper-on-dark-soft)" }}>Phone number *</label>
      <input type="tel" id="sub-phone" placeholder="e.g. 08012345678 or +2348012345678" onInput={(event: any) => { const w = window as any; w.subCheckReady(); }} style={{ borderColor: "var(--line-dark)", color: "var(--paper-on-dark)" }} /></div>
      <div className="field"><label htmlFor="sub-area" style={{ color: "var(--paper-on-dark-soft)" }}>Your location *</label>
      <div className="location-row"><input type="text" id="sub-area" placeholder="Type your area or street…" onInput={(event: any) => { const w = window as any; w.subGeocode(event.currentTarget.value); }} style={{ borderColor: "var(--line-dark)", color: "var(--paper-on-dark)" }} />
      <button type="button" className="btn-locate" onClick={(event: any) => { const w = window as any; w.subUseMyLocation(); }} title="Use GPS location" style={{ borderColor: "var(--line-dark)", color: "var(--paper-on-dark)" }}>Locate me</button></div>
      <div className="risk-preview" id="sub-risk-preview" style={{ color: "var(--paper-on-dark-soft)" }} /></div>
      <div className="field" id="sub-language-field" hidden><label htmlFor="sub-language" style={{ color: "var(--paper-on-dark-soft)" }}>Language for your alerts</label>
      <select id="sub-language" style={{ borderColor: "var(--line-dark)", color: "var(--paper-on-dark)" }} /></div>
      <label className="field-checkbox" id="sub-consent-label" style={{ color: "var(--paper-on-dark-soft)" }}><input type="checkbox" id="sub-consent" onChange={(event: any) => { const w = window as any; w.subCheckReady(); }} />
      <span>I consent to receive flood alert SMS messages. I have read and agree to the{' '}
      <Link href="/privacy" target="_blank" style={{ color: "var(--copper-lt)" }}>Privacy Policy</Link>. I understand my phone number and location will be stored securely and I can unsubscribe at any time by replying{' '}
      <strong>STOP</strong>.</span></label>
      <button type="button" id="sub-submit" className="btn-solid" disabled>Subscribe to Flood Alerts</button>
      <div className="signup-code" id="sub-code-step" hidden><div className="field"><label htmlFor="sub-code" style={{ color: "var(--paper-on-dark-soft)" }}>6-digit code from the SMS *</label>
      <input type="text" id="sub-code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="123456" style={{ borderColor: "var(--line-dark)", color: "var(--paper-on-dark)" }} /></div>
      <button type="button" id="sub-confirm" className="btn-solid" onClick={() => { const w = window as any; w.confirmSubscription(); }}>Confirm my number</button>
      <p className="mono" style={{ fontSize: "0.7rem", color: "var(--paper-on-dark-soft)", marginTop: "0.5rem" }}>No code after a few minutes? Do Not Disturb may be blocking it. Text ALLOW to 2442 to turn it off, then send a new code.</p></div>
      <div className="form-status" id="sub-status" role="status" aria-live="polite" />
      <p className="mono" style={{ fontSize: "0.7rem", color: "var(--paper-on-dark-soft)", marginTop: "0.5rem" }}>We text you only about flood alerts for your area. Reply STOP at any time to opt out. Use FloodSight together with official warnings from NiMet and LASEMA. In an emergency, call 112.{' '}
      <Link href="/privacy" style={{ color: "var(--copper-lt)" }}>Privacy Policy</Link></p></fieldset></div></div></div></section>
      <section className="cta" aria-labelledby="ctaHeading"><div className="wrap"><div className="sec-tag reveal"><span className="idx">(07)</span>{' '}
      <span className="name">Partner with Rankine</span></div>
      <h2 className="cta-title reveal reveal-delay-1" id="ctaHeading">Bring FloodSight to{' '}
      <em>your community</em></h2>
      <p className="cta-sub reveal reveal-delay-2">FloodSight is an active research project by Rankine Innovation Lab. We are working with local government, NGOs and community leaders to cover more of Lagos and other places. Get in touch about partnership, data access or funding.</p>
      <div className="cta-actions reveal reveal-delay-2" style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}><a href="mailto:admin@rankineinnovationlab.com" className="btn-solid">Start a Conversation</a>{' '}
      <Link href="/research" className="btn-outline">View All Research</Link></div></div></section>
    </>
  );
}

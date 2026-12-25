'use client';

import { useEffect } from 'react';
import init from './legacy-script';

export default function HealthBody() {
  useEffect(() => init(), []);
  return (
    <>
      <section className="hero" aria-labelledby="heroHeading"><div className="wrap"><div className="hero-meta"><span className="mono">FloodSight Health Intelligence, Lagos pilot</span>{' '}
      <span className="mono" style={{ textAlign: "center" }}>Flood-to-Malaria Early Warning</span>{' '}
      <span className="mono">NEXA PoC · Grand Challenges Canada</span></div>
      <div className="hero-title-block"><h1 className="hero-headline hero-headline--page" id="heroHeading">Floods predict{' '} <em>malaria</em>{' '}outbreaks 17 to 24 days early</h1>
      <div className="hero-below"><div className="hero-links"><a className="text-link" href="https://floodsight-starter.onrender.com/dashboard/health/" target="_blank" rel="noopener">Live dashboard{' '}
      <span>→</span></a>{' '}
      <a className="text-link" href="#how-it-works">How it works{' '}
      <span>↓</span></a></div>
      <p className="hero-lede">When Lagos floods, stagnant water creates breeding conditions for{' '} <em>Anopheles gambiae</em>. FloodSight Health tracks flooding in real time and alerts Community Health Extension Workers before the first rise in cases, so nets and rapid tests can be in place early.</p></div></div></div></section>
      <section className="sec-dark" aria-label="Current outbreak risk"><div className="wrap" style={{ paddingBlock: "clamp(2.5rem,5vw,3.5rem)" }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "1rem", flexWrap: "wrap", marginBottom: "1.25rem" }}><span className="mono" style={{ color: "var(--paper-on-dark-soft)" }}>Current outbreak risk in the pilot LGAs</span>{' '}
      <span className="live-tag">Live</span></div>
      <div className="risk-list" id="risk-list"><div className="risk-row"><div className="loading-row mono">Loading risk scores<span className="dots" /></div></div></div>
      <p className="risk-footer">Scored daily after morning flood run ·{' '}
      <a href="https://floodsight-starter.onrender.com/dashboard/health/" target="_blank" rel="noopener">Full dashboard →</a></p></div></section>
      <section className="sec sec-line" id="how-it-works" aria-labelledby="pipelineHeading"><div className="wrap"><div className="sec-head"><div className="sec-tag reveal"><span className="idx">(01)</span>{' '}
      <span className="name">The Pipeline</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="pipelineHeading">From satellite rain to{' '}
      <em>CHEW alert</em>{' '}in hours</h2>
      <p className="sec-head-note reveal reveal-delay-2" style={{ marginTop: "1.25rem" }}>A logistic model turns flooded area, peak susceptibility and air temperature into an outbreak probability. When a pilot LGA crosses the threshold, CHEWs get an SMS telling them what to do before mosquito larvae finish developing.</p></div>
      <div className="index-list"><div className="index-row reveal"><span className="num">01</span>
      <h3 className="row-title">NASA IMERG Rainfall</h3>
      <p className="row-desc">30-min satellite precipitation every 6 hours across Lagos.</p>
      <span className="row-arrow" aria-hidden="true" /></div>
      <div className="index-row reveal"><span className="num">02</span>
      <h3 className="row-title">Flood Inundation</h3>
      <p className="row-desc">Grid cells scored for depth, duration, and coastal proximity.</p>
      <span className="row-arrow" aria-hidden="true" /></div>
      <div className="index-row reveal"><span className="num">03</span>
      <h3 className="row-title">Breeding Window</h3>
      <p className="row-desc">Temperature-adjusted{' '} <em>Anopheles</em>{' '}development: 8 to 14 days at 26 to 32 °C.</p>
      <span className="row-arrow" aria-hidden="true" /></div>
      <div className="index-row reveal"><span className="num">04</span>
      <h3 className="row-title">Outbreak Probability</h3>
      <p className="row-desc">Logistic model outputs 0% to 100% risk per LGA. Tiers: Moderate / High / Critical.</p>
      <span className="row-arrow" aria-hidden="true" /></div>
      <div className="index-row reveal"><span className="num">05</span>
      <h3 className="row-title">CHEW SMS Alert</h3>
      <p className="row-desc">CHEWs receive an actionable message: deploy nets, pre-position RDTs, report back.</p>
      <span className="row-arrow" aria-hidden="true" /></div></div>
      <div className="sms-callout reveal"><span className="k">Example Alert SMS · sent to CHEWs at &gt; Moderate risk</span>{' '}
      <code>FLOOD HEALTH ALERT: Alimosho LGA. Stagnant water detected (2.4 km²). Malaria risk: HIGH. Outbreak window: Aug 3 to 10. Pre-position nets &amp; RDTs now. Reply CONFIRM when done, REPORT N for case count, HELP for support.</code>
      <p>Idempotency keys prevent duplicate sends. CHEWs reply CONFIRM / REPORT N / HELP, and every reply is logged automatically.</p></div></div></section>
      <section className="sec sec-line" id="trial" aria-labelledby="trialHeading"><div className="wrap"><div className="sec-head"><div className="sec-tag reveal"><span className="idx">(02)</span>{' '}
      <span className="name">NEXA PoC Evaluation</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="trialHeading">Quasi-experimental{' '}
      <em>MEL design</em></h2>
      <p className="sec-head-note reveal reveal-delay-2" style={{ marginTop: "1.25rem" }}>Grand Challenges Canada requires rigorous evidence. FloodSight Health uses a difference-in-differences design across 10 Lagos LGAs to isolate the impact of early CHEW alerts on malaria case incidence at Month 18.</p></div>
      <div className="prog-grid" style={{ gridTemplateColumns: "1fr 1fr" }}><div className="prog-cell reveal"><span className="num">Treatment Arm</span>
      <h3>5 LGAs · CHEW SMS Alerts Active</h3>
      <ul className="arm-lgas"><li>Alimosho</li>
      <li>Ajeromi-Ifelodun</li>
      <li>Kosofe</li>
      <li>Oshodi-Isolo</li>
      <li>Ikorodu</li></ul>
      <p className="arm-note">CHEWs receive outbreak probability alerts when LGA reaches Moderate risk or above. Health actions (nets, RDTs, IRS) are logged in real time via SMS reply.</p></div>
      <div className="prog-cell reveal reveal-delay-1"><span className="num">Control Arm</span>
      <h3>5 LGAs · Standard Flood Alerts Only</h3>
      <ul className="arm-lgas"><li>Agege</li>
      <li>Mushin</li>
      <li>Surulere</li>
      <li>Lagos Mainland</li>
      <li>Ikeja</li></ul>
      <p className="arm-note">Standard NIMET / NEMA flood warnings continue as usual. No outbreak probability or pre-positioning signals. DHIS2 malaria case data pulled monthly for comparison.</p></div></div>
      <div className="kpi-grid reveal"><div className="kpi-cell"><div className="kpi-value" id="kpi-alerts">—</div>
      <div className="kpi-label">Alerts sent<br />to CHEWs</div></div>
      <div className="kpi-cell"><div className="kpi-value" id="kpi-confirm">—</div>
      <div className="kpi-label">CHEW response<br />rate</div></div>
      <div className="kpi-cell"><div className="kpi-value" id="kpi-mel">—</div>
      <div className="kpi-label">MEL events<br />logged</div></div>
      <div className="kpi-cell"><div className="kpi-value" id="kpi-nets">—</div>
      <div className="kpi-label">Bed nets<br />pre-positioned</div></div>
      <div className="kpi-cell"><div className="kpi-value" id="kpi-rdt">—</div>
      <div className="kpi-label">RDT kits<br />deployed</div></div></div>
      <p className="kpi-note">Live counts from Supabase. Updated after each CHEW interaction.</p></div></section>
      <section className="sec sec-line" id="evidence" aria-labelledby="evidenceHeading"><div className="wrap"><div className="sec-head"><div className="sec-tag reveal"><span className="idx">(03)</span>{' '}
      <span className="name">Scientific Basis</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="evidenceHeading">Built on{' '}
      <em>peer-reviewed</em>{' '}entomology</h2>
      <p className="sec-head-note reveal reveal-delay-2" style={{ marginTop: "1.25rem" }}>Every parameter in the outbreak model traces to a published source. The breeding lag table, logistic coefficients and outbreak window come from field studies in Lagos and comparable West African settings.</p></div>
      <div className="why-grid"><div className="why-cell reveal"><span className="num">E.01</span>
      <h3>Temperature-Adjusted Development</h3>
      <p>At Lagos dry-season temperatures (26 to 32 °C),{' '} <em>Anopheles gambiae</em>{' '}larvae take 8 to 14 days to develop. FloodSight uses a lookup table calibrated to local conditions, so the alert window gets shorter in heat and longer when it cools.</p>
      <span className="evidence-ref">Bayoh &amp; Lindsay (2003) · Med. Vet. Entomol.</span></div>
      <div className="why-cell reveal reveal-delay-1"><span className="num">E.02</span>
      <h3>Stagnant water as the main breeding site</h3>
      <p>Floodwater that recedes into still, shallow pools with organic matter is the main larval habitat for urban{' '} <em>Anopheles</em>. Flooded area is our main predictor, and the model only fires above 0.5 km² per LGA grid.</p>
      <span className="evidence-ref">Edeghere et al. (2018) · Malar. J.</span></div>
      <div className="why-cell reveal"><span className="num">E.03</span>
      <h3>17 to 24 day lag from flood to cases</h3>
      <p>Epidemiological studies in Lagos State show confirmed malaria cases rising 17 to 24 days after major floods. That matches larval development plus the extrinsic incubation period, and it is the window FloodSight targets.</p>
      <span className="evidence-ref">Oduola et al. (2012) · Acta Trop.</span></div>
      <div className="why-cell reveal reveal-delay-1"><span className="num">E.04</span>
      <h3>CHEW-Based Early Action</h3>
      <p>Nigeria's Community Health Extension Workers reach remote communities without smartphones. SMS alert-and-respond systems have shown 60% to 80% action rates in comparable West African CHEW programmes, which makes it possible to prepare before cases arrive.</p>
      <span className="evidence-ref">WHO AFRO (2022) · Community Health Evidence Review</span></div></div></div></section>
      <section className="cta" aria-labelledby="ctaHeading"><div className="wrap"><div className="sec-tag reveal"><span className="idx">(04)</span>{' '}
      <span className="name">NEXA PoC · Grand Challenges Canada</span></div>
      <h2 className="cta-title reveal reveal-delay-1" id="ctaHeading">The full intelligence layer{' '}
      <em>is live</em></h2>
      <p className="cta-sub reveal reveal-delay-2">Outbreak scores refresh daily. CHEW alerts go out at 07:30 WAT, and monitoring events are logged in real time. All the data feeds the Month 18 difference-in-differences evaluation.</p>
      <div className="cta-actions reveal reveal-delay-2" style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}><a href="https://floodsight-starter.onrender.com/dashboard/health/" className="btn-solid" target="_blank" rel="noopener">Open Health Dashboard</a>{' '}
      <a href="https://floodsight-starter.onrender.com/dashboard/" className="btn-outline" target="_blank" rel="noopener">Flood Map</a>{' '}
      <a href="https://floodsight-starter.onrender.com/docs#/health" className="btn-outline" target="_blank" rel="noopener">API Docs</a></div></div></section>
    </>
  );
}

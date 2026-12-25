import { existsSync } from 'node:fs';
import { join } from 'node:path';
import Link from 'next/link';

// The investor deck button only renders when the PDF has been added to /public.
const hasDeck = existsSync(join(process.cwd(), 'public', 'AquaPulse_Pitch_Deck.pdf'));

export default function ResearchBody() {
  return (
    <>
      <section className="hero" aria-labelledby="pageTitle"><div className="wrap"><div className="hero-meta"><span className="mono">Home — Research &amp; Projects</span>{' '}
      <span className="mono" style={{ textAlign: "center" }}>Publications · Projects · Pipeline</span>{' '}
      <span className="mono">Flagship: AquaPulse</span></div>
      <div className="hero-title-block"><h1 className="hero-headline hero-headline--page" id="pageTitle">Applied science.{' '}
      <em>Real impact.</em></h1>
      <div className="hero-below"><div className="hero-links"><a className="text-link" href="#aquapulse">Meet AquaPulse{' '}
      <span>↓</span></a>{' '}
      <Link className="text-link" href="/mycoloop">Explore MycoLoop{' '}
      <span>→</span></Link>{' '}
      <a className="text-link" href="#featured-research">Read the research{' '}
      <span>↓</span></a></div>
      <p className="hero-lede">We develop original research and field-validated projects at the intersection of intelligent systems, sustainable infrastructure, and environmental resilience — designed to move from insight to application.</p></div></div></div>
      <div className="chip-band"><div className="wrap"><div className="chip-band-inner"><span>Applied AI</span>{' '}
      <span>Water Intelligence</span>{' '}
      <span>Sustainable Materials</span>{' '}
      <span>Resilient Infrastructure</span>{' '}
      <span>Environmental Systems</span></div></div></div></section>
      <section className="sec sec-line" id="research-action" aria-labelledby="methodologyHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(01)</span>{' '}
      <span className="name">Our Methodology</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="methodologyHeading">How research becomes{' '}
      <em>action</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">A practical pathway from inquiry to implementation — designed to keep research grounded in real systems and institutions.</p></div>
      <div className="index-list"><div className="index-row reveal"><span className="num">S.01</span>
      <h3 className="row-title">Research</h3>
      <p className="row-desc">We investigate high-impact questions across intelligent systems, infrastructure resilience, and environmental realities.</p>
      <span className="row-arrow" aria-hidden="true" /></div>
      <div className="index-row reveal"><span className="num">S.02</span>
      <h3 className="row-title">Frameworks</h3>
      <p className="row-desc">Findings are translated into decision frameworks that institutions and practitioners can actually use.</p>
      <span className="row-arrow" aria-hidden="true" /></div>
      <div className="index-row reveal"><span className="num">S.03</span>
      <h3 className="row-title">Prototypes</h3>
      <p className="row-desc">We shape testable concepts that connect technical possibilities with local constraints and user needs.</p>
      <span className="row-arrow" aria-hidden="true" /></div>
      <div className="index-row reveal"><span className="num">S.04</span>
      <h3 className="row-title">Applied Partnerships</h3>
      <p className="row-desc">We work with partners to pilot, validate, and adapt solutions for context-specific deployment.</p>
      <span className="row-arrow" aria-hidden="true" /></div></div></div></section>
      <section className="sec sec-dark" id="aquapulse" aria-labelledby="aquapulseHeading"><div className="wrap"><div className="sec-head"><div className="sec-tag reveal"><span className="idx">(02)</span>{' '}
      <span className="name">Flagship Project · 2026</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="aquapulseHeading">Introducing{' '}
      <em>AquaPulse</em></h2></div>
      <div className="flagship-grid"><div><p className="flagship-kicker reveal">The{' '}
      <strong>AP-100 Smart Leak Detection Sensor</strong>{' '}— field-validated AI powering the world's water networks. The only solution combining acoustic sensing, soil moisture probing, and onboard AI at a fraction of existing costs.</p>
      <div className="flagship-stats reveal reveal-delay-1"><div className="flagship-stat"><div className="num">94%</div>
      <div className="lbl">Detection accuracy</div></div>
      <div className="flagship-stat"><div className="num">10×</div>
      <div className="lbl">Cheaper than existing solutions</div></div>
      <div className="flagship-stat"><div className="num">$800</div>
      <div className="lbl">Starting price per unit</div></div></div>
      <ul className="flagship-features reveal reveal-delay-2"><li><strong style={{ color: "var(--paper-on-dark)", fontWeight: "600" }}>Dual sensing advantage:</strong>piezo-electric acoustic sensor + subsurface soil moisture probe — uniquely capturing leaks that acoustic-only systems miss.</li>
      <li><strong style={{ color: "var(--paper-on-dark)", fontWeight: "600" }}>Onboard AST-MLP AI engine</strong>classifies leaks in near-real-time with interpretable attention maps. No black-box decisions.</li>
      <li><strong style={{ color: "var(--paper-on-dark)", fontWeight: "600" }}>Solar-battery hybrid power</strong>— fully off-grid capable for rural, remote, and infrastructure-poor deployments.</li>
      <li><strong style={{ color: "var(--paper-on-dark)", fontWeight: "600" }}>Non-invasive clamp-on installation</strong>to valves, hydrants, and pipe saddles. No excavation. No service interruption.</li>
      <li><strong style={{ color: "var(--paper-on-dark)", fontWeight: "600" }}>Real-time alerts</strong>via cloud dashboard, WiFi, 4G, and SMS. Peer-reviewed research submitted to{' '}
      <em style={{ fontStyle: "italic" }}>Water Research</em>{' '}(Elsevier, IF: 12.4).</li></ul>
      <div className="aq-actions reveal reveal-delay-3">{hasDeck && <a href="/AquaPulse_Pitch_Deck.pdf" target="_blank" rel="noopener" className="btn-solid">View Investor Deck</a>}{' '}
      <Link href="/contact" className="btn-outline">Partner With Us</Link></div></div>
      <div className="flagship-media"><div className="flagship-img-frame reveal"><img className="flagship-img" src="/Images/aquapulse.jpg" alt="AquaPulse AP-100 sensor installed on pipe network" loading="lazy" /></div>
      <div className="flagship-img-caption reveal reveal-delay-1"><span className="mono">AP-100 — field unit</span>{' '}
      <span className="mono">Acoustic + Moisture</span></div>
      <div className="aq-specs reveal reveal-delay-2"><div className="aq-spec"><div className="lbl">Acoustic Range</div>
      <div className="val">500 – 4,500 Hz leak-signature band</div></div>
      <div className="aq-spec"><div className="lbl">Moisture Sensing</div>
      <div className="val">Subsurface soil anomaly detection</div></div>
      <div className="aq-spec"><div className="lbl">Power</div>
      <div className="val">Solar-battery hybrid, fully off-grid</div></div>
      <div className="aq-spec"><div className="lbl">Connectivity</div>
      <div className="val">WiFi · 4G · Cloud dashboard · SMS</div></div></div></div></div>
      <div className="dark-table-wrap reveal"><h3 style={{ fontFamily: "var(--font-display)", fontWeight: "600", fontSize: "clamp(1.4rem,2.2vw,1.9rem)", letterSpacing: "-0.02em", marginBottom: "1.5rem" }}>How AquaPulse{' '}
      <em style={{ fontStyle: "normal", color: "var(--copper-lt)" }}>stands apart</em></h3>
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
      <tr><td>Cost per Unit (est.)</td>
      <td style={{ color: "var(--copper-lt)" }}>$800 – $1,500</td>
      <td>&gt;$15,000</td>
      <td>&gt;$8,000</td>
      <td>&gt;$5,000</td></tr>
      <tr><td>Emerging Market Fit</td>
      <td><span className="tick">Excellent</span></td>
      <td>Poor</td>
      <td>Moderate</td>
      <td>Moderate</td></tr></tbody></table></div></div></section>
      <section className="sec sec-line" id="featured-research" aria-labelledby="featuredHeading"><div className="wrap"><div className="sec-head"><div className="sec-tag reveal"><span className="idx">(03)</span>{' '}
      <span className="name">Publications</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="featuredHeading">Featured{' '}
      <em>research</em></h2></div>
      <div className="pub-group reveal">Intelligent Systems &amp; Decision Support</div>
      <div className="index-list"><a className="index-row pub-row reveal" href="https://westminsterresearch.westminster.ac.uk/download/3985c1f2dda9cfd733dca4af6a34fd6cdd10bc8fa3e54ba93d516c4c7ed4f35d/22707923/Taiwo%20et%20al%20%282025%29.pdf" target="_blank" rel="noopener"><img className="pub-thumb" src="/Images/research/ai-construction.svg" alt="" loading="lazy" />
      <div><span className="pub-meta">Applied AI · Construction Systems</span>
      <h3 className="row-title">Generative AI in Construction: A Delphi Approach, Framework &amp; Case Study</h3></div>
      <p className="row-desc">Delphi-informed framework showing practical pathways for generative AI integration in construction systems.</p>
      <span className="row-arrow" aria-hidden="true">↗</span></a>{' '}
      <a className="index-row pub-row reveal" href="https://www.researchgate.net/publication/378242291_Generative_AI_in_the_Construction_Industry_A_State-of-the-art_Analysis" target="_blank" rel="noopener"><img className="pub-thumb" src="/Images/research/data-analysis.svg" alt="" loading="lazy" />
      <div><span className="pub-meta">Generative AI · Analysis</span>
      <h3 className="row-title">Generative AI in the Construction Industry: A State-of-the-art Analysis</h3></div>
      <p className="row-desc">A concise synthesis of opportunities, constraints, and implementation conditions for generative AI in construction workflows.</p>
      <span className="row-arrow" aria-hidden="true">↗</span></a>{' '}
      <a className="index-row pub-row reveal" href="https://research.amanote.com/publication/SqWZAXQBKQvf0Bhi4sW3/geotechnical-characterization-of-biochar-based-biocover" target="_blank" rel="noopener"><img className="pub-thumb" src="/Images/research/environmental.svg" alt="" loading="lazy" />
      <div><span className="pub-meta">Geotechnics · Biocover Systems</span>
      <h3 className="row-title">Geotechnical Characterization of Biochar-Based Biocover</h3></div>
      <p className="row-desc">Geotechnical study supporting sustainable environmental cover systems with practical implications for resilient infrastructure.</p>
      <span className="row-arrow" aria-hidden="true">↗</span></a></div>
      <div className="pub-group reveal">Sustainable Materials &amp; Resilient Infrastructure</div>
      <div className="index-list"><a className="index-row pub-row reveal" href="https://ira.lib.polyu.edu.hk/bitstream/10397/115044/1/1-s2.0-S2949822824001229-main.pdf" target="_blank" rel="noopener"><img className="pub-thumb" src="/Images/research/materials.svg" alt="" loading="lazy" />
      <div><span className="pub-meta">Review · Resilience Materials</span>
      <h3 className="row-title">Polymer-Enhanced Concrete: Innovations &amp; Pathways for Resilient Materials</h3></div>
      <p className="row-desc">Comprehensive review focused on durability, sustainability performance, and resilient construction pathways.</p>
      <span className="row-arrow" aria-hidden="true">↗</span></a>{' '}
      <a className="index-row pub-row reveal" href="https://ujcontent.uj.ac.za/esploro/outputs/graduate/Dynamic-cone-penetration-resistance-of-fibre-reinforced/9949610107691" target="_blank" rel="noopener"><img className="pub-thumb" src="/Images/research/road.svg" alt="" loading="lazy" />
      <div><span className="pub-meta">Road Systems · Ground Resilience</span>
      <h3 className="row-title">Dynamic Cone Penetration Resistance of Fibre-Reinforced Road Subgrades</h3></div>
      <p className="row-desc">Investigation of reinforced subgrade behavior for stronger road performance under demanding geotechnical conditions.</p>
      <span className="row-arrow" aria-hidden="true">↗</span></a>{' '}
      <a className="index-row pub-row reveal" href="https://jglobal.jst.go.jp/en/public/202602254896573998" target="_blank" rel="noopener"><img className="pub-thumb" src="/Images/research/pavement.svg" alt="" loading="lazy" />
      <div><span className="pub-meta">Pavement Materials · Performance</span>
      <h3 className="row-title">Performance of Polypropylene Fiber in Compacted Residual Soil for Pavement Applications</h3></div>
      <p className="row-desc">Performance-oriented material study supporting practical soil improvement strategies for pavement applications.</p>
      <span className="row-arrow" aria-hidden="true">↗</span></a></div></div></section>
      <section className="sec sec-line" id="completed-projects" aria-labelledby="completedHeading"><div className="wrap"><div className="sec-head"><div className="sec-tag reveal"><span className="idx">(04)</span>{' '}
      <span className="name">Portfolio</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="completedHeading">Completed{' '}
      <em>projects</em></h2></div>
      <div className="proj-grid"><div className="proj-cell reveal"><img className="thumb" src="/Images/research/materials.svg" alt="Polymer concrete research" loading="lazy" />
      <h3>Polymer-Enhanced Concrete</h3>
      <div className="meta"><span><strong>Lead</strong>Ridwan Taiwo</span>{' '}
      <span><strong>Type</strong>Review Article</span>{' '}
      <span><strong>Focus</strong>Sustainable Materials</span></div>
      <p>A structured review of polymer-enhanced concrete innovations with emphasis on durability, resilience, and sustainable pathways for construction systems.</p></div>
      <div className="proj-cell reveal reveal-delay-1"><img className="thumb" src="/Images/research/ai-construction.svg" alt="AI in construction" loading="lazy" />
      <h3>Generative AI in Construction</h3>
      <div className="meta"><span><strong>Lead</strong>Ridwan Taiwo</span>{' '}
      <span><strong>Type</strong>Delphi + Case Study</span>{' '}
      <span><strong>Focus</strong>Applied AI</span></div>
      <p>A Delphi-guided research framework with a practical case-study pathway showing how generative AI can support construction decision systems.</p></div></div></div></section>
      <section className="sec sec-line" id="videos" aria-labelledby="videosHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(05)</span>{' '}
      <span className="name">Media</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="videosHeading">Watch &amp;{' '}
      <em>learn</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">Visual overviews of our research approach, lab methodology, and project concepts in development.</p></div>
      <div className="video-grid"><div className="reveal"><div className="video-frame"><video controls playsInline preload="none" poster="/Images/research/lab-overview-poster.jpg" src="/Videos/lab-overview.mp4" aria-label="Lab overview: the Rankine Method, four focus domains, FloodSight, MycoLoop, AquaPulse, and the team. Music and on-screen text, no speech." /></div>
      <div className="video-cap"><span className="mono">Video 01 — Lab overview</span>{' '}
      <span className="mono">1 min 10 s</span></div></div>
      <div className="reveal reveal-delay-1"><div className="video-frame"><img src="/Images/research/methodology.svg" alt="" loading="lazy" />
      <div className="veil"><span>Coming Soon</span></div></div>
      <div className="video-cap"><span className="mono">Video 02 — Research methodology</span>{' '}
      <span className="mono">In production</span></div></div></div></div></section>
      <section className="sec sec-line" id="concepts" aria-labelledby="conceptsHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(06)</span>{' '}
      <span className="name">Pipeline</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="conceptsHeading">Concepts in{' '}
      <em>development</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">Ideas moving from insight to prototype — each targeting an underserved gap in water, environment, and infrastructure intelligence.</p></div>
      <div className="index-list"><Link className="index-row concept-row reveal" href="/mycoloop"><span className="num">C.01</span>
      <h3 className="row-title">MycoLoop ↗</h3>
      <div className="concept-detail"><span className="k">Domain</span>
      <span className="v">Circular agriculture and bio-based materials.</span>{' '}
      <span className="k">Problem</span>
      <span className="v">Crop residue is widely burned, wasting value and polluting the air.</span>{' '}
      <span className="k">Approach</span>
      <span className="v">Mycelium units that turn residue into mushrooms, packaging, and compost.</span>{' '}
      <span className="k">Stage</span>
      <span className="v">Laboratory validation (TRL 4).</span></div></Link>
      <div className="index-row concept-row reveal"><span className="num">C.02</span>
      <h3 className="row-title">BoreholeIQ</h3>
      <div className="concept-detail"><span className="k">Domain</span>
      <span className="v">Water infrastructure intelligence.</span>{' '}
      <span className="k">Problem</span>
      <span className="v">Boreholes are often managed reactively and fail without warning.</span>{' '}
      <span className="k">Approach</span>
      <span className="v">Low-cost sensor monitoring with predictive failure analytics for private borehole systems.</span>{' '}
      <span className="k">Users</span>
      <span className="v">Estates, schools, hospitals, churches, private facility operators.</span></div></div>
      <div className="index-row concept-row reveal"><span className="num">C.03</span>
      <h3 className="row-title">AquaCheck</h3>
      <div className="concept-detail"><span className="k">Domain</span>
      <span className="v">Water quality intelligence.</span>{' '}
      <span className="k">Problem</span>
      <span className="v">Many households and communities consume untested water.</span>{' '}
      <span className="k">Approach</span>
      <span className="v">Portable testing with mobile logging, contamination mapping, and treatment recommendations.</span>{' '}
      <span className="k">Users</span>
      <span className="v">Households, small labs, NGOs, and community health actors.</span></div></div>
      <div className="index-row concept-row reveal"><span className="num">C.04</span>
      <h3 className="row-title">FloodSense Nigeria</h3>
      <div className="concept-detail"><span className="k">Domain</span>
      <span className="v">Flood risk intelligence.</span>{' '}
      <span className="k">Problem</span>
      <span className="v">Communities face recurring flooding with limited early warning.</span>{' '}
      <span className="k">Approach</span>
      <span className="v">Public geospatial, rainfall, elevation, and river data for prediction and alerts.</span>{' '}
      <span className="k">Users</span>
      <span className="v">Community leaders, emergency agencies, NGOs, and local authorities.</span></div></div>
      <div className="index-row concept-row reveal"><span className="num">C.05</span>
      <h3 className="row-title">PureFlow</h3>
      <div className="concept-detail"><span className="k">Domain</span>
      <span className="v">Decentralized water treatment.</span>{' '}
      <span className="k">Problem</span>
      <span className="v">Rural communities face unsafe or expensive water access.</span>{' '}
      <span className="k">Approach</span>
      <span className="v">Solar-powered modular micro-stations with remote monitoring and health tracking.</span>{' '}
      <span className="k">Users</span>
      <span className="v">Community operators, rural entrepreneurs, and local institutions.</span></div></div>
      <div className="index-row concept-row reveal"><span className="num">C.06</span>
      <h3 className="row-title">HydroScout</h3>
      <div className="concept-detail"><span className="k">Domain</span>
      <span className="v">Water access intelligence.</span>{' '}
      <span className="k">Problem</span>
      <span className="v">Reliable mapping of informal water infrastructure is limited.</span>{' '}
      <span className="k">Approach</span>
      <span className="v">Satellite imagery, OpenStreetMap, drone surveys, and community data collection.</span>{' '}
      <span className="k">Users</span>
      <span className="v">Governments, development agencies, NGOs, and planning institutions.</span></div></div></div></div></section>
      <section className="sec sec-line" aria-labelledby="principlesHeading"><div className="wrap"><div className="sec-head"><div className="sec-tag reveal"><span className="idx">(07)</span>{' '}
      <span className="name">Philosophy</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="principlesHeading">Our research{' '}
      <em>principles</em></h2></div>
      <div className="prog-grid"><div className="prog-cell reveal"><span className="num">P.01</span>
      <h3>Human-Centred AI</h3>
      <p>We design intelligence systems around human judgment, transparency, and social relevance — never the other way around.</p></div>
      <div className="prog-cell reveal reveal-delay-1"><span className="num">P.02</span>
      <h3>Evidence-Led Decisions</h3>
      <p>Our recommendations are grounded in tested data, validated methods, and contextual interpretation of real-world systems.</p></div>
      <div className="prog-cell reveal reveal-delay-2"><span className="num">P.03</span>
      <h3>Sustainability by Design</h3>
      <p>Environmental resilience and long-term viability are embedded at concept and implementation stages — not added on later.</p></div></div></div></section>
      <section className="cta" aria-labelledby="ctaHeading"><div className="wrap"><div className="sec-tag reveal"><span className="idx">(08)</span>{' '}
      <span className="name">Work With Us</span></div>
      <h2 className="cta-title reveal reveal-delay-1" id="ctaHeading">Collaborate with{' '}
      <em>the lab</em></h2>
      <p className="cta-sub reveal reveal-delay-2">We welcome institutional conversations, applied research collaborations, and partnership opportunities focused on intelligent systems, sustainable infrastructure, and environmental resilience.</p>
      <div className="cta-actions reveal reveal-delay-2"><Link href="/contact" className="btn-solid">Start a Conversation</Link>{' '}
      <Link href="/partnership" className="btn-outline">View Partnerships</Link></div></div></section>
    </>
  );
}

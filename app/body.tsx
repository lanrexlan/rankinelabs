import Link from 'next/link';
import HeroLoop from '@/components/HeroLoop';

export default function HomeBody() {
  return (
    <>
      <section className="hero" aria-label="Introduction"><div className="wrap"><div className="hero-meta"><span className="mono">An applied research &amp; innovation lab</span>{' '}
      <span className="mono" style={{ textAlign: "center" }}>AI · Sustainability · Smart Agriculture</span>{' '}
      <span className="mono">Est. 2024</span></div>
      <div className="hero-title-block"><h1 className="hero-headline">Intelligence for a{' '}
      <em>liveable future</em></h1>
      <div className="hero-below"><div className="hero-links"><a className="text-link" href="#focus">Explore the work{' '}
      <span>→</span></a>{' '}
      <Link className="text-link" href="/about">Meet the lab{' '}
      <span>→</span></Link></div>
      <p className="hero-lede">We turn advanced science — machine learning, environmental systems, precision agriculture — into practical frameworks, working tools, and capability that holds up in the field.</p></div></div></div>
      <figure className="hero-figure"><HeroLoop image="/Images/home-hero-lagos-flood-map.jpg" video="/Videos/home-hero-lagos-flood-map.mp4" alt="FloodSight map of flood risk across 15 local government areas in Lagos, from low in green to very high in red" />
      <div className="wrap"><figcaption className="hero-caption"><span className="mono">Fig. 01 — Flood risk across Lagos, mapped by FloodSight</span>{' '}
      <span className="mono">Sense · Model · Prove · Scale</span></figcaption></div></figure></section>
      <div className="ticker" aria-hidden="true"><div className="ticker-track"><div className="ticker-set"><span>AI for STEM Innovation</span>{' '}
      <span>Sustainability &amp; Circularity</span>{' '}
      <span>Smart Agriculture &amp; Food Security</span>{' '}
      <span>Cross-Disciplinary Innovation</span>{' '}
      <span>Applied Research</span>{' '}
      <span>Systems Thinking</span></div>
      <div className="ticker-set"><span>AI for STEM Innovation</span>{' '}
      <span>Sustainability &amp; Circularity</span>{' '}
      <span>Smart Agriculture &amp; Food Security</span>{' '}
      <span>Cross-Disciplinary Innovation</span>{' '}
      <span>Applied Research</span>{' '}
      <span>Systems Thinking</span></div></div></div>
      <section className="stats" aria-label="Lab statistics"><div className="wrap"><div className="stats-grid"><div className="stat-cell reveal"><div className="stat-num">4</div>
      <div className="stat-label mono">Focus Domains</div></div>
      <div className="stat-cell reveal reveal-delay-1"><div className="stat-num">5+</div>
      <div className="stat-label mono">Active Programmes</div></div>
      <div className="stat-cell reveal reveal-delay-2"><div className="stat-num">3</div>
      <div className="stat-label mono">Core Sectors</div></div>
      <div className="stat-cell reveal reveal-delay-3"><div className="stat-num">∞</div>
      <div className="stat-label mono">Systems Thinking</div></div></div></div></section>
      <section className="sec about" id="about" aria-labelledby="aboutHeading"><div className="wrap"><div className="about-grid"><div className="about-side"><div className="sec-tag reveal"><span className="idx">(01)</span>{' '}
      <span className="name" id="aboutHeading">The Lab</span></div>
      <div className="about-tags reveal reveal-delay-1"><span className="mono">Applied Research</span>{' '}
      <span className="mono">Capacity Building</span>{' '}
      <span className="mono">Knowledge Translation</span>{' '}
      <span className="mono">Systems Innovation</span></div></div>
      <div className="about-body"><p className="about-lede reveal">We exist at the threshold between what science knows and what the world urgently needs —{' '}
      <em>and we build the bridge.</em></p>
      <div className="about-cols reveal reveal-delay-1"><div><p>Rankine Innovation Lab bridges advanced technology with sustainable development through applied research, education, and systems innovation across AI, environmental science, and smart agriculture.</p></div>
      <div><p>More than a consultancy or traditional research centre, we turn complex science into practical frameworks, build capability, and deliver programmes that create measurable change.</p>
      <p>Rooted in African excellence and globally relevant, Rankine combines intellectual rigour with practical applicability.</p></div></div></div></div></div></section>
      <section className="sec method" id="method" aria-labelledby="methodHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(02)</span>{' '}
      <span className="name">Signature Methodology</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="methodHeading">The{' '}
      <em>Rankine Method</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">A four-phase system for turning intelligence into transformation — the operating logic behind every project and programme we run.</p></div>
      <div className="index-list"><div className="index-row reveal"><span className="num">01</span>
      <h3 className="row-title">Sense</h3>
      <p className="row-desc">We begin by deeply reading the environment — ecological signals, data patterns, community contexts, and systemic pressures — before any intervention is designed.</p>
      <span className="row-arrow" aria-hidden="true" /></div>
      <div className="index-row reveal"><span className="num">02</span>
      <h3 className="row-title">Model</h3>
      <p className="row-desc">We construct rigorous conceptual and computational models that represent the system — identifying leverage points, feedback loops, and intervention possibilities.</p>
      <span className="row-arrow" aria-hidden="true" /></div>
      <div className="index-row reveal"><span className="num">03</span>
      <h3 className="row-title">Prove</h3>
      <p className="row-desc">Through pilot studies, structured experiments, and validated frameworks, we test ideas against reality — refining until the evidence is robust and reproducible.</p>
      <span className="row-arrow" aria-hidden="true" /></div>
      <div className="index-row reveal"><span className="num">04</span>
      <h3 className="row-title">Scale</h3>
      <p className="row-desc">We design everything for replication. From institutional partnerships to open toolkits, our solutions are built to grow beyond the lab and into lasting systemic change.</p>
      <span className="row-arrow" aria-hidden="true" /></div></div></div></section>
      <section className="sec focus" id="focus" aria-labelledby="focusHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(03)</span>{' '}
      <span className="name">What We Work On</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="focusHeading">Four domains.<br />One{' '}
      <em>unified</em>{' '}vision.</h2></div>
      <p className="sec-head-note reveal reveal-delay-2">Each domain reflects a critical frontier where knowledge, technology, and sustainability intersect. Together, they form an integrated approach to building a more intelligent and liveable world.</p></div>
      <div className="index-list domains-list"><Link className="index-row reveal" href="/programmes"><span className="num">D.01</span>
      <h3 className="row-title">AI for STEM Innovation</h3>
      <p className="row-desc">Machine learning, data science, and computational reasoning applied to scientific education and research practice — building the next generation of evidence-based problem solvers.</p>
      <span className="row-arrow" aria-hidden="true">→</span></Link>{' '}
      <Link className="index-row reveal" href="/programmes"><span className="num">D.02</span>
      <h3 className="row-title">Sustainability &amp; Circularity</h3>
      <p className="row-desc">From circular economic design to ecological regeneration — our work on sustainability bridges environmental science with institutional capacity and measurable ecological outcomes.</p>
      <span className="row-arrow" aria-hidden="true">→</span></Link>{' '}
      <Link className="index-row reveal" href="/programmes"><span className="num">D.03</span>
      <h3 className="row-title">Smart Agriculture &amp; Food Security</h3>
      <p className="row-desc">Precision agronomy, remote sensing, and climate-adaptive farming systems — deploying data intelligence in service of food sovereignty and agricultural resilience.</p>
      <span className="row-arrow" aria-hidden="true">→</span></Link>{' '}
      <Link className="index-row reveal" href="/programmes"><span className="num">D.04</span>
      <h3 className="row-title">Cross-Disciplinary Innovation</h3>
      <p className="row-desc">The most transformative solutions emerge at disciplinary intersections. We create structured spaces where AI, ecology, economics, and social systems meet and generate breakthroughs together.</p>
      <span className="row-arrow" aria-hidden="true">→</span></Link></div></div></section>
      <section className="sec sec-dark flagship" id="flagship" aria-labelledby="flagshipHeading"><div className="wrap"><div className="sec-head"><div className="sec-tag reveal"><span className="idx">(04)</span>{' '}
      <span className="name">Flagship Project</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="flagshipHeading">AquaPulse{' '}
      <em>AP-100</em></h2></div>
      <div className="flagship-grid"><div className="flagship-content"><p className="flagship-kicker reveal">The{' '}
      <strong>AP-100 Smart Leak Detection Sensor</strong>{' '}— real-time acoustic and moisture leak detection powered by AI, built for the world's water networks. AquaPulse combines piezo-electric acoustic sensing, subsurface moisture probing, and an onboard AI classifier. The leak-detection model reached 94% accuracy on recordings from an operating water network in Hong Kong. AP-100 hardware is in development.</p>
      <div className="flagship-stats reveal reveal-delay-1"><div className="flagship-stat"><div className="num">94%</div>
      <div className="lbl">Model accuracy on recordings</div></div>
      <div className="flagship-stat"><div className="num">Dual</div>
      <div className="lbl">Acoustic + moisture sensing</div></div>
      <div className="flagship-stat"><div className="num">Solar</div>
      <div className="lbl">Battery-backed, off-grid design</div></div></div>
      <ul className="flagship-features reveal reveal-delay-2"><li>Onboard AST-MLP AI engine with interpretable attention maps — no black-box decisions</li>
      <li>Solar-battery hybrid power for full off-grid deployment in rural and infrastructure-poor regions</li>
      <li>Real-time alerts via cloud dashboard, WiFi, 4G, and SMS</li>
      <li>Non-invasive clamp-on installation — no excavation or service interruption</li></ul>
      <Link href="/research#aquapulse" className="text-link reveal reveal-delay-3">See the full project{' '}
      <span>→</span></Link></div>
      <div className="flagship-media"><div className="flagship-img-frame reveal"><img className="flagship-img" src="/Images/aquapulse.jpg" alt="Visualisation of the AquaPulse AP-100 sensor clamped onto a water pipe" loading="lazy" /></div>
      <div className="flagship-img-caption reveal reveal-delay-1"><span className="mono">AP-100 product visualisation, made with AI tools. Not a field photograph.</span>{' '}
      <span className="mono">Municipal · Industrial · Off-grid</span></div></div></div></div></section>
      <section className="sec programmes" id="programmes" aria-labelledby="programmesHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(05)</span>{' '}
      <span className="name">What We Offer</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="programmesHeading">Programmes built for{' '}
      <em>real outcomes</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">Selected programme pathways designed to build measurable capability. Explore the full catalogue for deeper tracks and custom delivery.</p></div>
      <div className="prog-grid"><div className="prog-cell reveal"><span className="num">P.01</span>
      <h3>AI for STEM and Research Practice</h3>
      <p>Applied machine learning and AI-assisted research workflows for scientists, researchers, and educators.</p>
      <ul className="prog-outcomes"><li>Data pipeline design for research contexts</li>
      <li>AI-augmented scientific communication</li></ul></div>
      <div className="prog-cell reveal reveal-delay-1"><span className="num">P.02</span>
      <h3>Circular Systems &amp; Sustainability Training</h3>
      <p>Practical training in circular design, ecological accounting, and sustainability strategy.</p>
      <ul className="prog-outcomes"><li>Circular design frameworks</li>
      <li>Life-cycle assessment literacy</li></ul></div>
      <div className="prog-cell reveal reveal-delay-2"><span className="num">P.03</span>
      <h3>Innovation Sprints for Institutions</h3>
      <p>Focused sprint engagements for organisations tackling high-priority sustainability and technology challenges.</p>
      <ul className="prog-outcomes"><li>Challenge framing and rapid testing</li>
      <li>Institutional action roadmap</li></ul></div></div>
      <div className="prog-foot reveal"><Link href="/programmes" className="text-link">View the full programme portfolio{' '}
      <span>→</span></Link></div></div></section>
      <section className="sec why" id="why" aria-labelledby="whyHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(06)</span>{' '}
      <span className="name">Why Engage With Us</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="whyHeading">What makes{' '}
      <em>Rankine different</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">Rankine pairs intellectual depth with practical delivery, so ideas convert into durable capability and measurable outcomes.</p></div>
      <div className="why-grid"><div className="why-cell reveal"><span className="num">W.01</span>
      <h3>Practical Learning, Not Just Inspiration</h3>
      <p>Every Rankine programme is designed to produce capability that applies immediately — not conceptual fluency alone, but hands-on, deployable skill.</p></div>
      <div className="why-cell reveal reveal-delay-1"><span className="num">W.02</span>
      <h3>Research-Backed Direction</h3>
      <p>Our frameworks and programmes are grounded in evidence. We do not teach what sounds compelling — we teach what the science confirms and the field validates.</p></div>
      <div className="why-cell reveal"><span className="num">W.03</span>
      <h3>Interdisciplinary Depth</h3>
      <p>AI, ecology, agriculture, and sustainability are not taught in silos here. Our approach is fundamentally integrative — because the world's challenges are too.</p></div>
      <div className="why-cell reveal reveal-delay-1"><span className="num">W.04</span>
      <h3>Future-Oriented Capability</h3>
      <p>We build for where the world is going, not where it has been. Every programme is designed to remain relevant as technology, climate, and society evolve.</p></div></div></div></section>
      <section className="cta" id="contact" aria-labelledby="ctaHeading"><div className="wrap"><div className="sec-tag reveal"><span className="idx">(07)</span>{' '}
      <span className="name">Let's Build Together</span></div>
      <h2 className="cta-title reveal reveal-delay-1" id="ctaHeading">Ready to shape what comes{' '}
      <em>next?</em></h2>
      <p className="cta-sub reveal reveal-delay-2">Whether you are an institution seeking a research and innovation partner, an organisation looking to build internal capability, or a researcher exploring collaboration — Rankine is where serious work gets done.</p>
      <a className="cta-mail reveal reveal-delay-2" href="mailto:admin@rankineinnovationlab.com">admin@rankineinnovationlab.com</a>
      <div className="cta-channels reveal reveal-delay-3"><span className="mono">Partnerships</span>{' '}
      <span className="mono">Research Engagement</span>{' '}
      <span className="mono">Training</span>{' '}
      <span className="mono">Speaking</span>{' '}
      <span className="mono">Collaboration</span></div></div></section>
    </>
  );
}

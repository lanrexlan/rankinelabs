import Link from 'next/link';

export default function AboutBody() {
  return (
    <>
      <section className="hero" aria-labelledby="heroHeading"><div className="wrap"><div className="hero-meta"><span className="mono">Home — About the Lab</span>{' '}
      <span className="mono" style={{ textAlign: "center" }}>Origin · Method · Values</span>{' '}
      <span className="mono">Est. 2024</span></div>
      <div className="hero-title-block"><h1 className="hero-headline hero-headline--page" id="heroHeading">Built to turn advanced knowledge into{' '}
      <em>sustainable progress</em></h1>
      <div className="hero-below"><div className="hero-links"><a className="text-link" href="#origin">Our story{' '}
      <span>↓</span></a>{' '}
      <Link className="text-link" href="/programmes">See programmes{' '}
      <span>→</span></Link></div>
      <p className="hero-lede">Rankine Innovation Lab exists at the threshold where emerging science meets the world's most urgent needs — and we build the bridge between them with rigour, creativity, and applied intention.</p></div></div></div></section>
      <section className="stats" aria-label="Lab overview statistics" style={{ borderTop: "1px solid var(--line)" }}><div className="wrap"><div className="stats-grid"><div className="stat-cell reveal"><div className="stat-num">2024</div>
      <div className="stat-label mono">Founded · Incorporated 2026</div></div>
      <div className="stat-cell reveal reveal-delay-1"><div className="stat-num">4</div>
      <div className="stat-label mono">Focus Domains</div></div>
      <div className="stat-cell reveal reveal-delay-2"><div className="stat-num">5+</div>
      <div className="stat-label mono">Active Programmes</div></div>
      <div className="stat-cell reveal reveal-delay-3"><div className="stat-num">∞</div>
      <div className="stat-label mono">Systems Thinking</div></div></div></div></section>
      <section className="sec sec-line" id="origin" aria-labelledby="originHeading"><div className="wrap"><div className="about-grid"><div className="about-side"><div className="sec-tag reveal"><span className="idx">(01)</span>{' '}
      <span className="name" id="originHeading">Origin &amp; Purpose</span></div>
      <div className="about-tags reveal reveal-delay-1"><span className="mono">Applied Research</span>{' '}
      <span className="mono">Knowledge Translation</span>{' '}
      <span className="mono">Capacity Building</span>{' '}
      <span className="mono">Systems Thinking</span>{' '}
      <span className="mono">Innovation Design</span></div></div>
      <div><p className="about-lede reveal">The gap between what science knows and what communities can use is not a knowledge problem.{' '}
      <em>It is a translation problem.</em></p>
      <p className="reveal reveal-delay-1" style={{ fontSize: "0.97rem", lineHeight: "1.78", color: "var(--ink-soft)", maxWidth: "68ch", marginBottom: "clamp(2rem,4vw,3rem)" }}>The world is not short of breakthroughs. It is short of the infrastructure — the translational layer — that converts scientific progress into real, deployable capability.</p>
      <div className="origin-block reveal"><span className="lbl">The Problem</span>
      <p>Advanced technologies — machine learning, precision sensing, circular systems design, environmental modelling — are evolving at a pace that most institutions, practitioners, and communities cannot match. The tools exist. The research exists. But the capacity to understand, apply, and build on that research remains deeply unequal — and that inequality has consequences for people, ecosystems, and economies alike.</p></div>
      <div className="origin-block reveal"><span className="lbl">The Need</span>
      <p>What is needed is not more information — there is already more of it than anyone can process. What is needed is practical, deployable, human-centred capability: the ability to take complex knowledge and turn it into action. Rankine was founded specifically to meet that need — to build the kind of applied learning and innovation infrastructure that allows people, organisations, and systems to do something real with the science of our time.</p></div>
      <div className="origin-block reveal"><span className="lbl">Our Response</span>
      <p>We operate at the intersection of artificial intelligence, environmental science, smart agriculture, and cross-disciplinary innovation. These are not arbitrary choices — they represent the domains where the stakes are highest, the science is most powerful, and the translational gap is widest. Rankine is built to close that gap: through rigorous programmes, applied research frameworks, knowledge translation resources, and long-term institutional partnerships.</p></div>
      <div className="origin-block reveal"><span className="lbl">Our Anchor</span>
      <p>Rankine is rooted in African intellectual excellence and oriented toward global relevance. This is not incidental — it is foundational. Some of the most urgent sustainability challenges, most dynamic agricultural contexts, and most untapped innovation potential in the world are concentrated in the African continent and the broader Global South. We build from that context, with that context in mind, and for that context first — while maintaining rigorous standards that make our work globally applicable and globally conversant.</p></div>
      <div className="origin-callout reveal"><p>"Rankine is not a place where people come to be inspired. It is a place where people come to build genuine, grounded, evidence-backed capability — and to leave ready to apply it."</p>
      <div className="attr">— The Rankine Founding Principle</div></div></div></div></div></section>
      <section className="sec sec-dark" id="mvv" aria-labelledby="mvvHeading"><div className="wrap"><div className="sec-head"><div className="sec-tag reveal"><span className="idx">(02)</span>{' '}
      <span className="name">Mission, Vision &amp; Values</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="mvvHeading">What we{' '}
      <em>stand for</em></h2></div>
      <div className="why-grid" style={{ borderColor: "var(--line-dark)" }}><div className="why-cell reveal" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>Mission</span>
      <h3>Translate advanced technology into practical capability for sustainable progress.</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>Every programme, framework, and piece of research we develop exists to move scientific and technological knowledge from the realm of the theoretical into the hands of people who can use it to make a measurable difference — in their institutions, communities, and ecosystems.</p></div>
      <div className="why-cell reveal reveal-delay-1" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>Vision</span>
      <h3>Innovation ecosystems that responsibly build, deploy, and sustain solutions that improve lives, systems, and the planet.</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>We are working toward a future where the capacity to innovate is not concentrated in a small number of elite institutions — where the tools of advanced technology, the principles of ecological science, and the practice of rigorous design are genuinely distributed, genuinely accessible, and genuinely applied.</p></div></div>
      <div className="index-list values-list" style={{ borderColor: "var(--line-dark)", marginTop: "clamp(2.5rem,5vw,4rem)" }}><div className="index-row reveal" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>V.01</span>
      <h3 className="row-title">Practical &amp; Field-Ready</h3>
      <p className="row-desc" style={{ color: "var(--paper-on-dark-soft)" }}>We measure success by whether our work is deployable, not just defensible.</p></div>
      <div className="index-row reveal" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>V.02</span>
      <h3 className="row-title">Human-Centred</h3>
      <p className="row-desc" style={{ color: "var(--paper-on-dark-soft)" }}>Technology serves people. People shape systems. Systems must serve life.</p></div>
      <div className="index-row reveal" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>V.03</span>
      <h3 className="row-title">Cross-Disciplinary</h3>
      <p className="row-desc" style={{ color: "var(--paper-on-dark-soft)" }}>The most important problems do not respect academic boundaries — neither do we.</p></div>
      <div className="index-row reveal" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>V.04</span>
      <h3 className="row-title">Transparent &amp; Evidence-Led</h3>
      <p className="row-desc" style={{ color: "var(--paper-on-dark-soft)" }}>We teach and build what the evidence confirms, not what the market wants to hear.</p></div>
      <div className="index-row reveal" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>V.05</span>
      <h3 className="row-title">Sustainability-Rooted</h3>
      <p className="row-desc" style={{ color: "var(--paper-on-dark-soft)" }}>Ecological responsibility is not a topic we teach — it is the air we breathe here.</p></div></div></div></section>
      <section className="sec sec-line" id="different" aria-labelledby="differentHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(03)</span>{' '}
      <span className="name">Our Positioning</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="differentHeading">Not what you've{' '}
      <em>seen before</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">Rankine occupies a distinct position that does not map cleanly onto existing categories. Understanding what we are not is the fastest way to understand what we are — and why that difference matters.</p></div>
      <div className="compare-wrap reveal"><table className="compare-table" aria-label="How Rankine differs from other institutions"><thead><tr><th scope="col">Category</th>
      <th scope="col">Others Typically Offer</th>
      <th scope="col">Rankine Delivers</th></tr></thead>
      <tbody><tr><td className="td-category">EdTech Platforms</td>
      <td>Video courses and certificates with no deployment context or ongoing support</td>
      <td className="td-us">Applied programmes with real-world frameworks, field validation, and institutional integration</td></tr>
      <tr><td className="td-category">Research Groups</td>
      <td>Peer-reviewed publication cycles with limited knowledge translation for non-academic audiences</td>
      <td className="td-us">Research designed to translate — toolkits, explainers, pilots, and practitioner resources built in from the start</td></tr>
      <tr><td className="td-category">Sustainability NGOs</td>
      <td>Awareness campaigns and policy advocacy with limited technical depth or capability transfer</td>
      <td className="td-us">Deep technical capability building — participants leave able to design, measure, and implement, not just advocate</td></tr>
      <tr><td className="td-category">AI Consultancies</td>
      <td>Proprietary tools and scoped solutions with no long-term knowledge transfer to clients</td>
      <td className="td-us">Capacity building as the core product — organisations develop internal intelligence, not dependency on external vendors</td></tr>
      <tr><td className="td-category">Training Companies</td>
      <td>Generic skills content adapted for multiple sectors without domain depth or research grounding</td>
      <td className="td-us">Purpose-built, research-backed programmes aligned to specific innovation challenges and real deployment contexts</td></tr></tbody></table></div>
      <div className="prog-grid" style={{ marginTop: "clamp(2.5rem,5vw,4rem)" }}><div className="prog-cell reveal"><span className="num">A</span>
      <h3>Applied Learning &amp; Innovation Hub</h3>
      <p>We are a place where learning and innovation happen together — not in sequence. Every programme is designed around a real challenge, and every framework is tested in a real context before it is taught.</p></div>
      <div className="prog-cell reveal reveal-delay-1"><span className="num">B</span>
      <h3>Where Knowledge Becomes Action</h3>
      <p>The measure of success at Rankine is not comprehension — it is application. We design every output with a deployment pathway: how will this be used, by whom, in what context, and to what effect?</p></div>
      <div className="prog-cell reveal reveal-delay-2"><span className="num">C</span>
      <h3>Capability, Not Consumption</h3>
      <p>There is a profound difference between consuming information and building capability. We are built for the latter — creating people who can design, validate, and scale solutions rather than people who can describe them.</p></div></div></div></section>
      <section className="sec sec-line" id="method" aria-labelledby="methodHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(04)</span>{' '}
      <span className="name">Signature Methodology</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="methodHeading">The{' '}
      <em>Rankine Method</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">Every programme, research project, and partnership at Rankine follows a proprietary four-phase system. It is not a checklist — it is a way of thinking about how knowledge becomes change. Each phase builds on the last, and together they form the engine behind everything the lab does.</p></div>
      <div className="index-list method-list"><div className="index-row reveal"><span className="num">01</span>
      <div><h3 className="row-title">Sense</h3></div>
      <p className="row-desc">Before designing anything, we read the system deeply — its signals, pressures, actors, and rhythms.</p>
      <div className="method-detail"><span>Ecological and data signal mapping</span>{' '}
      <span>Community and institutional context analysis</span>{' '}
      <span>Consequential knowledge-gap identification</span>{' '}
      <span>Stakeholder needs assessment and landscape review</span></div></div>
      <div className="index-row reveal"><span className="num">02</span>
      <div><h3 className="row-title">Model</h3></div>
      <p className="row-desc">We construct rigorous representations of the system — conceptual, computational, and relational.</p>
      <div className="method-detail"><span>Conceptual and computational frameworks</span>{' '}
      <span>Feedback loop and leverage point identification</span>{' '}
      <span>Programme architecture and pathway design</span>{' '}
      <span>Hypothesis generation for testing and validation</span></div></div>
      <div className="index-row reveal"><span className="num">03</span>
      <div><h3 className="row-title">Prove</h3></div>
      <p className="row-desc">We test rigorously — pilot studies, structured experiments, field validation, iterative refinement.</p>
      <div className="method-detail"><span>Structured pilots with measurable outcomes</span>{' '}
      <span>Evidence-based iterative refinement</span>{' '}
      <span>Outcome tracking and impact measurement</span>{' '}
      <span>Peer review and external validation</span></div></div>
      <div className="index-row reveal"><span className="num">04</span>
      <div><h3 className="row-title">Scale</h3></div>
      <p className="row-desc">Everything we build is designed for replication — open toolkits, institutional partnerships, growing ecosystems.</p>
      <div className="method-detail"><span>Open knowledge resources and toolkits</span>{' '}
      <span>Partnership and train-the-trainer models</span>{' '}
      <span>Cross-context adaptation frameworks</span>{' '}
      <span>Living programme evolution per cohort</span></div></div></div>
      <div className="prog-foot reveal" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "2rem", flexWrap: "wrap" }}><p style={{ fontFamily: "var(--font-display)", fontWeight: "520", fontSize: "clamp(1.1rem,1.8vw,1.45rem)", lineHeight: "1.4", letterSpacing: "-0.015em", maxWidth: "52ch" }}>The Rankine Method is not a fixed script — it is a{' '}
      <em style={{ fontStyle: "normal", color: "var(--copper)" }}>discipline of mind</em>: rigorous at every phase, honest about uncertainty, and relentlessly oriented toward real-world application.</p>
      <Link href="/programmes" className="text-link">Explore programmes{' '}
      <span>→</span></Link></div></div></section>
      <section className="sec sec-dark" id="philosophy" aria-labelledby="philosophyHeading"><div className="wrap"><div className="sec-tag reveal"><span className="idx">(05)</span>{' '}
      <span className="name">Our Belief</span></div>
      <h2 className="phil-statement reveal reveal-delay-1" id="philosophyHeading">Innovation is only meaningful when it becomes{' '}
      <em>usable, measurable, and sustainable.</em></h2>
      <p className="phil-sub reveal reveal-delay-2">We hold this not as a marketing position but as a design constraint. It governs every programme we build, every framework we develop, and every partnership we enter. If the work does not create real capability in the hands of real people facing real challenges, it has not yet fulfilled its purpose.</p>
      <div className="convictions"><div className="conviction reveal"><span className="num">Conviction 01</span>
      <p className="claim">The world's most urgent problems are{' '}
      <em>solvable</em>{' '}with existing science.</p>
      <p>The challenge is not scientific — it is translational. The tools, the data, and the frameworks already exist. What is missing is the applied infrastructure to deploy them where they matter most.</p></div>
      <div className="conviction reveal reveal-delay-1"><span className="num">Conviction 02</span>
      <p className="claim">Capacity is more powerful than{' '}
      <em>any single solution.</em></p>
      <p>A transferred solution solves one problem. Built capacity solves many. Rankine invests in capability — the ability to understand, design, adapt, and apply — because capability compounds over time in ways that solutions alone cannot.</p></div>
      <div className="conviction reveal reveal-delay-2"><span className="num">Conviction 03</span>
      <p className="claim">Sustainability is not a sector — it is a{' '}
      <em>way of building.</em></p>
      <p>We do not treat sustainability as a topic within certain programmes. It is a foundational operating principle — present in how we design, how we measure, how we partner, and what we are willing to build or refuse to build.</p></div></div></div></section>
      <section className="cta" id="about-cta" aria-labelledby="ctaHeading"><div className="wrap"><div className="sec-tag reveal"><span className="idx">(06)</span>{' '}
      <span className="name">Build with Rankine</span></div>
      <h2 className="cta-title reveal reveal-delay-1" id="ctaHeading">Ready to work at the{' '}
      <em>frontier?</em></h2>
      <p className="cta-sub reveal reveal-delay-2">Whether you are a researcher, educator, institution, or organisation — if you are serious about turning advanced knowledge into sustainable, deployable impact, Rankine is where that work happens.</p>
      <div className="cta-actions reveal reveal-delay-2"><Link href="/programmes" className="btn-solid">View Programmes</Link>{' '}
      <a href="mailto:admin@rankineinnovationlab.com" className="btn-outline">Get in Touch</a></div>
      <div className="cta-channels reveal reveal-delay-3"><span className="mono">Explore Programmes</span>{' '}
      <span className="mono">Partnership Enquiries</span>{' '}
      <span className="mono">Research Engagement</span></div></div></section>
    </>
  );
}

import Link from 'next/link';

export default function AboutBody() {
  return (
    <>
      <section className="hero" aria-labelledby="heroHeading"><div className="wrap"><div className="hero-meta"><span className="mono">Home / About the lab</span>{' '}
      <span className="mono" style={{ textAlign: "center" }}>Origin · Method · Values</span>{' '}
      <span className="mono">Est. 2024</span></div>
      <div className="hero-title-block"><h1 className="hero-headline hero-headline--page" id="heroHeading">Built to turn advanced knowledge into{' '} <em>sustainable progress</em></h1>
      <div className="hero-below"><div className="hero-links"><a className="text-link" href="#origin">Our story{' '}
      <span>↓</span></a>{' '}
      <Link className="text-link" href="/programmes">See programmes{' '}
      <span>→</span></Link></div>
      <p className="hero-lede">Science moves faster than most people can use it. Rankine Innovation Lab works in that gap, turning new research into things people can use.</p></div></div></div></section>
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
      <div><p className="about-lede reveal">Science already knows a great deal that communities can't yet use.{' '} <em>The missing step is translation.</em></p>
      <p className="reveal reveal-delay-1" style={{ fontSize: "0.97rem", lineHeight: "1.78", color: "var(--ink-soft)", maxWidth: "68ch", marginBottom: "clamp(2rem,4vw,3rem)" }}>The world is not short of breakthroughs. It is short of people and organisations who can turn them into something that works in practice.</p>
      <div className="origin-block reveal"><span className="lbl">The Problem</span>
      <p>Machine learning, precision sensing, circular design and environmental modelling are moving faster than most institutions, practitioners and communities can follow. The tools and the research exist. The ability to understand them, apply them and build on them is very unevenly shared, and people, ecosystems and economies pay for that.</p></div>
      <div className="origin-block reveal"><span className="lbl">The Need</span>
      <p>More information won't fix this. There is already more than anyone can process. People need practical skill: the ability to take complex knowledge and act on it. We founded Rankine to help people, organisations and whole systems do something real with today's science.</p></div>
      <div className="origin-block reveal"><span className="lbl">Our Response</span>
      <p>We work in artificial intelligence, environmental science, smart agriculture and the spaces between them. We chose these areas because the stakes are high, the science is strong and the gap between research and use is wide. We work on that gap through training, applied research, knowledge resources and long-term partnerships with institutions.</p></div>
      <div className="origin-block reveal"><span className="lbl">Our Anchor</span>
      <p>Rankine is rooted in Africa. Some of the most urgent sustainability problems, the most varied farming conditions and the most overlooked talent in the world are on the African continent and across the Global South. We build for that context first, to standards that let the work travel.</p></div>
      <div className="origin-callout reveal"><p>"People don't come to Rankine to be inspired. They come to build real capability, backed by evidence, and to leave ready to use it."</p>
      <div className="attr">The Rankine founding principle</div></div></div></div></div></section>
      <section className="sec sec-dark" id="mvv" aria-labelledby="mvvHeading"><div className="wrap"><div className="sec-head"><div className="sec-tag reveal"><span className="idx">(02)</span>{' '}
      <span className="name">Mission, Vision &amp; Values</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="mvvHeading">What we{' '}
      <em>stand for</em></h2></div>
      <div className="why-grid" style={{ borderColor: "var(--line-dark)" }}><div className="why-cell reveal" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>Mission</span>
      <h3>Turn advanced technology into practical skills for sustainable progress.</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>Every programme, framework and piece of research we develop is meant to reach people who can use it to make a measurable difference where they work and live.</p></div>
      <div className="why-cell reveal reveal-delay-1" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>Vision</span>
      <h3>Places where people can responsibly build, use and keep going the solutions that improve lives, systems and the planet.</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>Today the ability to innovate sits in a small number of elite institutions. We want advanced technology, ecological science and good design to be within reach of far more people, and in use.</p></div></div>
      <div className="index-list values-list" style={{ borderColor: "var(--line-dark)", marginTop: "clamp(2.5rem,5vw,4rem)" }}><div className="index-row reveal" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>V.01</span>
      <h3 className="row-title">Practical &amp; Field-Ready</h3>
      <p className="row-desc" style={{ color: "var(--paper-on-dark-soft)" }}>We ask whether our work can be used, as well as whether it can be defended.</p></div>
      <div className="index-row reveal" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>V.02</span>
      <h3 className="row-title">Human-Centred</h3>
      <p className="row-desc" style={{ color: "var(--paper-on-dark-soft)" }}>Technology should serve people, and systems should serve life.</p></div>
      <div className="index-row reveal" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>V.03</span>
      <h3 className="row-title">Cross-Disciplinary</h3>
      <p className="row-desc" style={{ color: "var(--paper-on-dark-soft)" }}>The most important problems cross academic boundaries, so we do too.</p></div>
      <div className="index-row reveal" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>V.04</span>
      <h3 className="row-title">Transparent &amp; Evidence-Led</h3>
      <p className="row-desc" style={{ color: "var(--paper-on-dark-soft)" }}>We teach and build what the evidence confirms, even when the market would rather hear something else.</p></div>
      <div className="index-row reveal" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>V.05</span>
      <h3 className="row-title">Sustainability-Rooted</h3>
      <p className="row-desc" style={{ color: "var(--paper-on-dark-soft)" }}>Ecological responsibility runs through all our work. It isn't a separate subject.</p></div></div></div></section>
      <section className="sec sec-line" id="different" aria-labelledby="differentHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(03)</span>{' '}
      <span className="name">Our Positioning</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="differentHeading">Not what you've{' '}
      <em>seen before</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">Rankine doesn't fit neatly into an existing category. It is easier to see what we are by comparing us with the things we aren't.</p></div>
      <div className="compare-wrap reveal"><table className="compare-table" aria-label="How Rankine differs from other institutions"><thead><tr><th scope="col">Category</th>
      <th scope="col">Others Typically Offer</th>
      <th scope="col">Rankine Delivers</th></tr></thead>
      <tbody><tr><td className="td-category">EdTech Platforms</td>
      <td>Video courses and certificates with no practical context or ongoing support</td>
      <td className="td-us">Applied programmes that use real frameworks, are checked in the field and fit into your institution</td></tr>
      <tr><td className="td-category">Research Groups</td>
      <td>Peer-reviewed papers, with little translated for people outside academia</td>
      <td className="td-us">Research designed to be used, with toolkits, explainers, pilots and practitioner resources planned from the start</td></tr>
      <tr><td className="td-category">Sustainability NGOs</td>
      <td>Awareness campaigns and policy advocacy with limited technical depth or skills transfer</td>
      <td className="td-us">Technical training that leaves participants able to design, measure and implement as well as advocate</td></tr>
      <tr><td className="td-category">AI Consultancies</td>
      <td>Proprietary tools and fixed-scope projects, with little knowledge left behind</td>
      <td className="td-us">Training is the main product. Organisations build their own knowledge and don't have to depend on outside vendors</td></tr>
      <tr><td className="td-category">Training Companies</td>
      <td>Generic skills content reused across sectors, without depth or research behind it</td>
      <td className="td-us">Purpose-built programmes, backed by research and matched to specific problems</td></tr></tbody></table></div>
      <div className="prog-grid" style={{ marginTop: "clamp(2.5rem,5vw,4rem)" }}><div className="prog-cell reveal"><span className="num">A</span>
      <h3>Applied Learning &amp; Innovation Hub</h3>
      <p>At Rankine, learning and innovation happen together. Every programme is built around a real challenge, and every framework is tested in a real setting before we teach it.</p></div>
      <div className="prog-cell reveal reveal-delay-1"><span className="num">B</span>
      <h3>Where Knowledge Becomes Action</h3>
      <p>We judge our work by whether people apply it. For everything we produce, we ask how it will be used, by whom, where and to what effect.</p></div>
      <div className="prog-cell reveal reveal-delay-2"><span className="num">C</span>
      <h3>Capability, Not Consumption</h3>
      <p>Taking in information and being able to act on it are different things. We train people to design, test and scale solutions.</p></div></div></div></section>
      <section className="sec sec-line" id="method" aria-labelledby="methodHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(04)</span>{' '}
      <span className="name">Signature Methodology</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="methodHeading">The{' '}
      <em>Rankine Method</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">Every programme, research project and partnership at Rankine goes through the same four phases, and each one builds on the last. Together they describe how we think knowledge becomes change.</p></div>
      <div className="index-list method-list"><div className="index-row reveal"><span className="num">01</span>
      <div><h3 className="row-title">Sense</h3></div>
      <p className="row-desc">Before we design anything, we study the system: its signals, its pressures, the people in it and how it changes over time.</p>
      <div className="method-detail"><span>Ecological and data signal mapping</span>{' '}
      <span>Community and institutional context analysis</span>{' '}
      <span>Consequential knowledge-gap identification</span>{' '}
      <span>Stakeholder needs assessment and landscape review</span></div></div>
      <div className="index-row reveal"><span className="num">02</span>
      <div><h3 className="row-title">Model</h3></div>
      <p className="row-desc">We build careful models of the system: conceptual, computational and relational.</p>
      <div className="method-detail"><span>Conceptual and computational frameworks</span>{' '}
      <span>Identifying feedback loops and points of leverage</span>{' '}
      <span>Programme architecture and pathway design</span>{' '}
      <span>Hypothesis generation for testing and validation</span></div></div>
      <div className="index-row reveal"><span className="num">03</span>
      <div><h3 className="row-title">Prove</h3></div>
      <p className="row-desc">We test through pilot studies, structured experiments, field checks and repeated refinement.</p>
      <div className="method-detail"><span>Structured pilots with measurable outcomes</span>{' '}
      <span>Evidence-based iterative refinement</span>{' '}
      <span>Outcome tracking and impact measurement</span>{' '}
      <span>Peer review and external validation</span></div></div>
      <div className="index-row reveal"><span className="num">04</span>
      <div><h3 className="row-title">Scale</h3></div>
      <p className="row-desc">We build so that others can repeat the work, through open toolkits, partnerships with institutions and a growing network.</p>
      <div className="method-detail"><span>Open knowledge resources and toolkits</span>{' '}
      <span>Partnership and train-the-trainer models</span>{' '}
      <span>Cross-context adaptation frameworks</span>{' '}
      <span>Programmes that change with each cohort</span></div></div></div>
      <div className="prog-foot reveal" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "2rem", flexWrap: "wrap" }}><p style={{ fontFamily: "var(--font-display)", fontWeight: "520", fontSize: "clamp(1.1rem,1.8vw,1.45rem)", lineHeight: "1.4", letterSpacing: "-0.015em", maxWidth: "52ch" }}>The Rankine Method is{' '} <em style={{ fontStyle: "normal", color: "var(--copper)" }}>a way of thinking</em>{' '}more than a script. It asks us to be rigorous at every phase, honest about uncertainty and focused on real use.</p>
      <Link href="/programmes" className="text-link">Explore programmes{' '}
      <span>→</span></Link></div></div></section>
      <section className="sec sec-dark" id="philosophy" aria-labelledby="philosophyHeading"><div className="wrap"><div className="sec-tag reveal"><span className="idx">(05)</span>{' '}
      <span className="name">Our Belief</span></div>
      <h2 className="phil-statement reveal reveal-delay-1" id="philosophyHeading">Innovation only means something when it is{' '} <em>usable, measurable and sustainable.</em></h2>
      <p className="phil-sub reveal reveal-delay-2">This is a design rule for us. It applies to every programme, framework and partnership. If the work doesn't leave real people more able to deal with real problems, it isn't finished.</p>
      <div className="convictions"><div className="conviction reveal"><span className="num">Conviction 01</span>
      <p className="claim">Many of the world's most urgent problems are{' '} <em>solvable</em>{' '}with existing science.</p>
      <p>The tools, the data and the frameworks already exist. What is missing is the applied work to put them where they matter most.</p></div>
      <div className="conviction reveal reveal-delay-1"><span className="num">Conviction 02</span>
      <p className="claim">Capacity is more powerful than{' '}
      <em>any single solution.</em></p>
      <p>One solution solves one problem. People who can understand, design, adapt and apply will go on to solve many. That is why we invest in capability.</p></div>
      <div className="conviction reveal reveal-delay-2"><span className="num">Conviction 03</span>
      <p className="claim">Sustainability is a{' '} <em>way of building.</em></p>
      <p>We don't keep sustainability for certain programmes. It affects how we design, how we measure, who we partner with, and what we agree or refuse to build.</p></div></div></div></section>
      <section className="cta" id="about-cta" aria-labelledby="ctaHeading"><div className="wrap"><div className="sec-tag reveal"><span className="idx">(06)</span>{' '}
      <span className="name">Build with Rankine</span></div>
      <h2 className="cta-title reveal reveal-delay-1" id="ctaHeading">Ready to work{' '} <em>with us?</em></h2>
      <p className="cta-sub reveal reveal-delay-2">If you are a researcher, educator, institution or organisation that wants to turn advanced knowledge into something people can use, get in touch.</p>
      <div className="cta-actions reveal reveal-delay-2"><Link href="/programmes" className="btn-solid">View Programmes</Link>{' '}
      <a href="mailto:admin@rankineinnovationlab.com" className="btn-outline">Get in Touch</a></div>
      <div className="cta-channels reveal reveal-delay-3"><span className="mono">Explore Programmes</span>{' '}
      <span className="mono">Partnership Enquiries</span>{' '}
      <span className="mono">Research Engagement</span></div></div></section>
    </>
  );
}

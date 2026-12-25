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
      <p className="hero-lede">We turn research in machine learning, environmental systems and precision agriculture into frameworks and tools people can use in the field, and we train people to use them.</p></div></div></div>
      <figure className="hero-figure"><HeroLoop image="/Images/home-hero-lagos-flood-map.jpg" video="/Videos/home-hero-lagos-flood-map.mp4" alt="FloodSight map of flood risk across 15 local government areas in Lagos, from low in green to very high in red" />
      <div className="wrap"><figcaption className="hero-caption"><span className="mono">Fig. 01: Flood risk across Lagos, mapped by FloodSight</span>{' '}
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
      <div className="about-body"><p className="about-lede reveal">There is a gap between what science knows and what people need.{' '} <em>We build the bridge.</em></p>
      <div className="about-cols reveal reveal-delay-1"><div><p>Rankine Innovation Lab works on sustainable development through applied research, education and practical tools. Our main areas are AI, environmental science and smart agriculture.</p></div>
      <div><p>We do some of what a consultancy does and some of what a research centre does. We make complex science usable, train people, and run programmes whose results can be measured.</p>
      <p>The lab is rooted in Africa, and its work is meant to be useful anywhere.</p></div></div></div></div></div></section>
      <section className="sec method" id="method" aria-labelledby="methodHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(02)</span>{' '}
      <span className="name">Signature Methodology</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="methodHeading">The{' '}
      <em>Rankine Method</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">Four phases that every Rankine project and programme goes through.</p></div>
      <div className="index-list"><div className="index-row reveal"><span className="num">01</span>
      <h3 className="row-title">Sense</h3>
      <p className="row-desc">We start by reading the place: ecological signals, data patterns, the community and the pressures on the system. Nothing gets designed before that.</p>
      <span className="row-arrow" aria-hidden="true" /></div>
      <div className="index-row reveal"><span className="num">02</span>
      <h3 className="row-title">Model</h3>
      <p className="row-desc">We build conceptual and computational models of the system to see what drives it, how its parts affect each other and where a change would make the most difference.</p>
      <span className="row-arrow" aria-hidden="true" /></div>
      <div className="index-row reveal"><span className="num">03</span>
      <h3 className="row-title">Prove</h3>
      <p className="row-desc">We test ideas in pilot studies and structured experiments, and keep refining until the evidence is robust and others can reproduce it.</p>
      <span className="row-arrow" aria-hidden="true" /></div>
      <div className="index-row reveal"><span className="num">04</span>
      <h3 className="row-title">Scale</h3>
      <p className="row-desc">We design work so that others can repeat it. Partnerships and open toolkits let a solution keep going without the lab.</p>
      <span className="row-arrow" aria-hidden="true" /></div></div></div></section>
      <section className="sec focus" id="focus" aria-labelledby="focusHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(03)</span>{' '}
      <span className="name">What We Work On</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="focusHeading">Four domains.<br />One{' '}
      <em>unified</em>{' '}vision.</h2></div>
      <p className="sec-head-note reveal reveal-delay-2">We work in four areas where knowledge, technology and sustainability meet. Many of our projects draw on more than one.</p></div>
      <div className="index-list domains-list"><Link className="index-row reveal" href="/programmes"><span className="num">D.01</span>
      <h3 className="row-title">AI for STEM Innovation</h3>
      <p className="row-desc">Machine learning, data science and computational thinking for science education and research practice.</p>
      <span className="row-arrow" aria-hidden="true">→</span></Link>{' '}
      <Link className="index-row reveal" href="/programmes"><span className="num">D.02</span>
      <h3 className="row-title">Sustainability &amp; Circularity</h3>
      <p className="row-desc">Circular design, ecological restoration, and helping institutions measure their environmental results.</p>
      <span className="row-arrow" aria-hidden="true">→</span></Link>{' '}
      <Link className="index-row reveal" href="/programmes"><span className="num">D.03</span>
      <h3 className="row-title">Smart Agriculture &amp; Food Security</h3>
      <p className="row-desc">Precision agronomy, remote sensing and farming systems that adapt to climate, in support of food security and more resilient farms.</p>
      <span className="row-arrow" aria-hidden="true">→</span></Link>{' '}
      <Link className="index-row reveal" href="/programmes"><span className="num">D.04</span>
      <h3 className="row-title">Cross-Disciplinary Innovation</h3>
      <p className="row-desc">Some problems need more than one field. We bring AI, ecology, economics and social science into the same room to work on them.</p>
      <span className="row-arrow" aria-hidden="true">→</span></Link></div></div></section>
      <section className="sec sec-dark flagship" id="flagship" aria-labelledby="flagshipHeading"><div className="wrap"><div className="sec-head"><div className="sec-tag reveal"><span className="idx">(04)</span>{' '}
      <span className="name">Flagship Project</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="flagshipHeading">AquaPulse{' '}
      <em>AP-100</em></h2></div>
      <div className="flagship-grid"><div className="flagship-content"><p className="flagship-kicker reveal">The{' '} <strong>AP-100 Smart Leak Detection Sensor</strong>{' '}uses sound, soil moisture and AI to find leaks in water networks as they happen. AquaPulse combines piezo-electric acoustic sensing, a subsurface moisture probe and an onboard AI classifier. The leak-detection model reached 94% accuracy on recordings from an operating water network in Hong Kong. AP-100 hardware is in development.</p>
      <div className="flagship-stats reveal reveal-delay-1"><div className="flagship-stat"><div className="num">94%</div>
      <div className="lbl">Model accuracy on recordings</div></div>
      <div className="flagship-stat"><div className="num">Dual</div>
      <div className="lbl">Acoustic + moisture sensing</div></div>
      <div className="flagship-stat"><div className="num">Solar</div>
      <div className="lbl">Battery-backed, off-grid design</div></div></div>
      <ul className="flagship-features reveal reveal-delay-2"><li>Onboard AST-MLP AI engine with attention maps that show why it flagged a leak</li>
      <li>Solar and battery power for off-grid use in rural areas and places with little infrastructure</li>
      <li>Real-time alerts by cloud dashboard, WiFi, 4G and SMS</li>
      <li>Clamps on from outside, so there is no excavation or interruption to service</li></ul>
      <Link href="/research#aquapulse" className="text-link reveal reveal-delay-3">See the full project{' '}
      <span>→</span></Link></div>
      <div className="flagship-media"><div className="flagship-img-frame reveal"><img className="flagship-img" src="/Images/aquapulse.jpg" alt="Visualisation of the AquaPulse AP-100 sensor clamped onto a water pipe" loading="lazy" /></div>
      <div className="flagship-img-caption reveal reveal-delay-1"><span className="mono">AP-100 product visualisation, made with AI tools. Not a field photograph.</span>{' '}
      <span className="mono">Municipal · Industrial · Off-grid</span></div></div></div></div></section>
      <section className="sec programmes" id="programmes" aria-labelledby="programmesHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(05)</span>{' '}
      <span className="name">What We Offer</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="programmesHeading">Programmes built for{' '}
      <em>real outcomes</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">A few of our programmes. The full catalogue has deeper tracks and custom delivery.</p></div>
      <div className="prog-grid"><div className="prog-cell reveal"><span className="num">P.01</span>
      <h3>AI for STEM and Research Practice</h3>
      <p>Applied machine learning and AI-assisted research workflows for scientists, researchers and educators.</p>
      <ul className="prog-outcomes"><li>Data pipeline design for research contexts</li>
      <li>AI-augmented scientific communication</li></ul></div>
      <div className="prog-cell reveal reveal-delay-1"><span className="num">P.02</span>
      <h3>Circular Systems &amp; Sustainability Training</h3>
      <p>Practical training in circular design, ecological accounting and sustainability strategy.</p>
      <ul className="prog-outcomes"><li>Circular design frameworks</li>
      <li>Life-cycle assessment literacy</li></ul></div>
      <div className="prog-cell reveal reveal-delay-2"><span className="num">P.03</span>
      <h3>Innovation Sprints for Institutions</h3>
      <p>Short, focused sprints for organisations with an urgent sustainability or technology problem.</p>
      <ul className="prog-outcomes"><li>Challenge framing and rapid testing</li>
      <li>Institutional action roadmap</li></ul></div></div>
      <div className="prog-foot reveal"><Link href="/programmes" className="text-link">View the full programme portfolio{' '}
      <span>→</span></Link></div></div></section>
      <section className="sec why" id="why" aria-labelledby="whyHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(06)</span>{' '}
      <span className="name">Why Engage With Us</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="whyHeading">What makes{' '}
      <em>Rankine different</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">We care about the research and about whether people can use it.</p></div>
      <div className="why-grid"><div className="why-cell reveal"><span className="num">W.01</span>
      <h3>Practical learning</h3>
      <p>You leave a Rankine programme with skills you can use straight away, because you practise them during the programme.</p></div>
      <div className="why-cell reveal reveal-delay-1"><span className="num">W.02</span>
      <h3>Research-Backed Direction</h3>
      <p>Our programmes are grounded in evidence. We teach what the science confirms and what has held up in the field.</p></div>
      <div className="why-cell reveal"><span className="num">W.03</span>
      <h3>Interdisciplinary Depth</h3>
      <p>We teach AI, ecology, agriculture and sustainability together, because real problems rarely stay inside one subject.</p></div>
      <div className="why-cell reveal reveal-delay-1"><span className="num">W.04</span>
      <h3>Future-Oriented Capability</h3>
      <p>We design programmes to stay useful as technology, climate and society change.</p></div></div></div></section>
      <section className="cta" id="contact" aria-labelledby="ctaHeading"><div className="wrap"><div className="sec-tag reveal"><span className="idx">(07)</span>{' '}
      <span className="name">Let's Build Together</span></div>
      <h2 className="cta-title reveal reveal-delay-1" id="ctaHeading">Ready to shape what comes{' '}
      <em>next?</em></h2>
      <p className="cta-sub reveal reveal-delay-2">If you are an institution looking for a research partner, an organisation that wants to build skills in-house, or a researcher with an idea to share, we would like to hear from you.</p>
      <a className="cta-mail reveal reveal-delay-2" href="mailto:admin@rankineinnovationlab.com">admin@rankineinnovationlab.com</a>
      <div className="cta-channels reveal reveal-delay-3"><span className="mono">Partnerships</span>{' '}
      <span className="mono">Research Engagement</span>{' '}
      <span className="mono">Training</span>{' '}
      <span className="mono">Speaking</span>{' '}
      <span className="mono">Collaboration</span></div></div></section>
    </>
  );
}

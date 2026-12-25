'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import init from './legacy-script';

export default function KnowledgeHubBody() {
  useEffect(() => init(), []);
  return (
    <>
      <section className="hero" aria-labelledby="heroHeading"><div className="wrap"><div className="hero-meta"><span className="mono">Home / Knowledge Hub</span>{' '}
      <span className="mono" style={{ textAlign: "center" }}>Practical knowledge from the lab</span>{' '}
      <span className="mono">16 Resources</span></div>
      <div className="hero-title-block"><h1 className="hero-headline hero-headline--page" id="heroHeading">Knowledge for people building{' '}
      <em>the future</em></h1>
      <div className="hero-below"><div className="hero-links"><a className="text-link" href="#kh-first-wave">Browse the library{' '}
      <span>↓</span></a>{' '}
      <a className="text-link" href="#kh-subscribe">Get insights by email{' '}
      <span>↓</span></a></div>
      <p className="hero-lede">The Knowledge Hub is where we share what we learn from research and practice. It covers AI, sustainability and smart agriculture, and it is written so that people working in those fields can use it.</p></div></div></div></section>
      <section className="stats" aria-label="Content overview" style={{ borderTop: "1px solid var(--line)" }}><div className="wrap"><div className="stats-grid"><div className="stat-cell reveal"><div className="stat-num">7</div>
      <div className="stat-label mono">Explainers</div></div>
      <div className="stat-cell reveal reveal-delay-1"><div className="stat-num">3</div>
      <div className="stat-label mono">Frameworks</div></div>
      <div className="stat-cell reveal reveal-delay-2"><div className="stat-num">3</div>
      <div className="stat-label mono">Playbooks</div></div>
      <div className="stat-cell reveal reveal-delay-3"><div className="stat-num">3</div>
      <div className="stat-label mono">Lab Notes</div></div></div></div></section>
      <section className="sec sec-line" id="kh-resources" aria-labelledby="resHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(01)</span>{' '}
      <span className="name">Featured Resources</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="resHeading">Good places{' '}
      <em>to start</em></h2></div>
      <a href="#kh-first-wave" className="text-link reveal reveal-delay-2">All resources{' '}
      <span>↓</span></a></div>
      <div className="feature-row reveal"><div><div className="kicker">Featured Explainer · 14 min read</div>
      <h3>Why Retrieval-Augmented Generation Matters for Technical Domains</h3></div>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end" }}><p>Why technical teams should tie generative AI to sources they can check, and what to evaluate before using it.</p>
      <Link href="/knowledge-hub/explainers/why-retrieval-augmented-generation-matters-for-technical-domains" className="text-link">Read explainer{' '}
      <span>→</span></Link></div></div>
      <div className="prog-grid"><div className="prog-cell reveal"><span className="num">Explainer · 9 min</span>
      <h3>Climate Smart Agriculture</h3>
      <p>The three pillars of climate-smart agriculture, turned into indicators you can measure and decisions you can make.</p>
      <div className="kh-cell-footer"><Link href="/knowledge-hub/explainers/climate-smart-agriculture-three-pillars" className="text-link">Read{' '}
      <span>→</span></Link>{' '}
      <span className="kh-card-date">Nov 2024</span></div></div>
      <div className="prog-cell reveal reveal-delay-1"><span className="num">Framework · 11 min</span>
      <h3>A Circularity Readiness Model for Infrastructure Decisions</h3>
      <p>A way to check whether procurement, design, data and governance are ready for a circularity decision you can defend.</p>
      <div className="kh-cell-footer"><Link href="/knowledge-hub/frameworks/circularity-readiness-model-for-infrastructure-decisions" className="text-link">Read{' '}
      <span>→</span></Link>{' '}
      <span className="kh-card-date">Oct 2024</span></div></div>
      <div className="prog-cell reveal reveal-delay-2"><span className="num">Lab Notes · 7 min</span>
      <h3>Where Smart-System Ambition Collides with Data Reality</h3>
      <p>Why ambitious smart-system plans fail when nobody has planned for data quality, ownership and maintenance.</p>
      <div className="kh-cell-footer"><Link href="/knowledge-hub/lab-notes/where-smart-system-ambition-collides-with-data-reality" className="text-link">Read{' '}
      <span>→</span></Link>{' '}
      <span className="kh-card-date">Sep 2024</span></div></div>
      <div className="prog-cell reveal"><span className="num">Playbook · 18 min</span>
      <h3>How to Run a Small AI-for-STEM Capability Session</h3>
      <p>How to run a short team session that turns interest in AI for STEM into a few safe next steps.</p>
      <div className="kh-cell-footer"><Link href="/knowledge-hub/playbooks/how-to-run-a-small-ai-for-stem-capability-session" className="text-link">Read{' '}
      <span>→</span></Link>{' '}
      <span className="kh-card-date">Aug 2024</span></div></div>
      <div className="prog-cell reveal reveal-delay-1"><span className="num">Framework · 13 min</span>
      <h3>AI Adoption Readiness for Research Teams</h3>
      <p>A framework for checking whether your research team is ready to use AI tools responsibly.</p>
      <div className="kh-cell-footer"><Link href="/knowledge-hub/frameworks/ai-adoption-readiness-for-research-teams" className="text-link">Read{' '}
      <span>→</span></Link>{' '}
      <span className="kh-card-date">Jul 2024</span></div></div>
      <div className="prog-cell reveal reveal-delay-2"><span className="num">Playbook · 10 min</span>
      <h3>How to Design a Low-Cost Environmental Monitoring Pilot</h3>
      <p>How to design a small monitoring pilot around one decision before paying for a full system.</p>
      <div className="kh-cell-footer"><Link href="/knowledge-hub/playbooks/how-to-design-a-low-cost-environmental-monitoring-pilot" className="text-link">Read{' '}
      <span>→</span></Link>{' '}
      <span className="kh-card-date">Jun 2024</span></div></div></div></div></section>
      <section className="sec sec-dark" id="kh-categories" aria-labelledby="catHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(02)</span>{' '}
      <span className="name">Content Types</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="catHeading">Every format has a{' '}
      <em>purpose</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">The library has four formats. Pick the one that suits what you need to do now.</p></div>
      <div className="why-grid" style={{ borderColor: "var(--line-dark)" }}><div className="why-cell reveal" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>7 explainers</span>
      <h3>Clear explanations of complex topics</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>Careful, readable explanations of the science and systems we work on, written for practitioners as well as specialists.</p></div>
      <div className="why-cell reveal reveal-delay-1" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>3 lab notes</span>
      <h3>Field observations and research notes</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>What we are observing, testing and learning before it becomes a formal finding.</p></div>
      <div className="why-cell reveal" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>3 playbooks</span>
      <h3>Practical step-by-step implementation guides</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>Step-by-step guides to doing one thing well, checked in practice before we publish them.</p></div>
      <div className="why-cell reveal reveal-delay-1" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>3 frameworks</span>
      <h3>Structures you can reuse for decisions and design</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>Ways of organising a decision that are built from evidence and can be used in different settings.</p></div></div></div></section>
      <section className="sec sec-line" id="kh-first-wave" aria-labelledby="khWaveHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(03)</span>{' '}
      <span className="name">Resource Library</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="khWaveHeading">All 16 resources,{' '} <em>ready to read</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">Each resource has its own page. Filter by format, or scroll through the full list below.</p></div>
      <div className="filter-bar reveal" id="kh-discover" role="group" aria-label="Filter by content type"><span className="lbl">Filter:</span>
      <button className="filter-tag active" onClick={(event: any) => { const w = window as any; w.setFilter(event.currentTarget,'all'); }}>All</button>
      <button className="filter-tag" onClick={(event: any) => { const w = window as any; w.setFilter(event.currentTarget,'explainer'); }}>Explainers</button>
      <button className="filter-tag" onClick={(event: any) => { const w = window as any; w.setFilter(event.currentTarget,'framework'); }}>Frameworks</button>
      <button className="filter-tag" onClick={(event: any) => { const w = window as any; w.setFilter(event.currentTarget,'playbook'); }}>Playbooks</button>
      <button className="filter-tag" onClick={(event: any) => { const w = window as any; w.setFilter(event.currentTarget,'labnote'); }}>Lab Notes</button>
      <span className="filter-count" aria-live="polite">Showing{' '}
      <span id="resultCount">16</span>{' '}resources</span></div>
      <div className="index-list" id="libraryList"><Link className="index-row lib-row" data-type="explainer" href="/knowledge-hub/explainers/rag-for-stem-decision-support"><span className="type">Explainer</span>
      <h3 className="row-title">RAG for STEM Decision Support</h3>
      <p className="row-desc">AI for STEM Innovation</p>
      <span className="row-arrow" aria-hidden="true">→</span></Link>{' '}
      <Link className="index-row lib-row" data-type="explainer" href="/knowledge-hub/explainers/circular-economy-for-construction"><span className="type">Explainer</span>
      <h3 className="row-title">Circular Economy for Construction</h3>
      <p className="row-desc">Sustainability &amp; Circularity</p>
      <span className="row-arrow" aria-hidden="true">→</span></Link>{' '}
      <Link className="index-row lib-row" data-type="explainer" href="/knowledge-hub/explainers/climate-smart-agriculture-three-pillars"><span className="type">Explainer</span>
      <h3 className="row-title">Climate Smart Agriculture</h3>
      <p className="row-desc">Smart Agriculture &amp; Food Security</p>
      <span className="row-arrow" aria-hidden="true">→</span></Link>{' '}
      <Link className="index-row lib-row" data-type="explainer" href="/knowledge-hub/explainers/mycelium-and-soil-resilience"><span className="type">Explainer</span>
      <h3 className="row-title">Mycelium and Soil Resilience</h3>
      <p className="row-desc">Sustainability &amp; Circularity</p>
      <span className="row-arrow" aria-hidden="true">→</span></Link>{' '}
      <Link className="index-row lib-row" data-type="explainer" href="/knowledge-hub/explainers/what-biogeotechnics-is-and-why-it-matters"><span className="type">Explainer</span>
      <h3 className="row-title">What Biogeotechnics Is and Why It Matters</h3>
      <p className="row-desc">Cross-Disciplinary Innovation</p>
      <span className="row-arrow" aria-hidden="true">→</span></Link>{' '}
      <Link className="index-row lib-row" data-type="explainer" href="/knowledge-hub/explainers/why-water-intelligence-is-becoming-a-strategic-capability"><span className="type">Explainer</span>
      <h3 className="row-title">Why Water Intelligence Is Becoming a Strategic Capability</h3>
      <p className="row-desc">Smart Agriculture &amp; Food Security</p>
      <span className="row-arrow" aria-hidden="true">→</span></Link>{' '}
      <Link className="index-row lib-row" data-type="explainer" href="/knowledge-hub/explainers/why-retrieval-augmented-generation-matters-for-technical-domains"><span className="type">Explainer</span>
      <h3 className="row-title">Why Retrieval-Augmented Generation Matters for Technical Domains</h3>
      <p className="row-desc">AI for STEM Innovation</p>
      <span className="row-arrow" aria-hidden="true">→</span></Link>{' '}
      <Link className="index-row lib-row" data-type="framework" href="/knowledge-hub/frameworks/ai-adoption-readiness-for-research-teams"><span className="type">Framework</span>
      <h3 className="row-title">AI Adoption Readiness for Research Teams</h3>
      <p className="row-desc">AI for STEM Innovation</p>
      <span className="row-arrow" aria-hidden="true">→</span></Link>{' '}
      <Link className="index-row lib-row" data-type="framework" href="/knowledge-hub/frameworks/circularity-readiness-model-for-infrastructure-decisions"><span className="type">Framework</span>
      <h3 className="row-title">A Circularity Readiness Model for Infrastructure Decisions</h3>
      <p className="row-desc">Sustainability &amp; Circularity</p>
      <span className="row-arrow" aria-hidden="true">→</span></Link>{' '}
      <Link className="index-row lib-row" data-type="framework" href="/knowledge-hub/frameworks/screening-framework-for-bio-based-material-innovation"><span className="type">Framework</span>
      <h3 className="row-title">A Screening Framework for Bio-Based Material Innovation</h3>
      <p className="row-desc">Sustainability &amp; Circularity</p>
      <span className="row-arrow" aria-hidden="true">→</span></Link>{' '}
      <Link className="index-row lib-row" data-type="playbook" href="/knowledge-hub/playbooks/how-to-turn-a-research-paper-into-a-decision-brief"><span className="type">Playbook</span>
      <h3 className="row-title">How to Turn a Research Paper into a Decision Brief</h3>
      <p className="row-desc">Cross-Disciplinary Innovation</p>
      <span className="row-arrow" aria-hidden="true">→</span></Link>{' '}
      <Link className="index-row lib-row" data-type="playbook" href="/knowledge-hub/playbooks/how-to-design-a-low-cost-environmental-monitoring-pilot"><span className="type">Playbook</span>
      <h3 className="row-title">How to Design a Low-Cost Environmental Monitoring Pilot</h3>
      <p className="row-desc">Smart Agriculture &amp; Food Security</p>
      <span className="row-arrow" aria-hidden="true">→</span></Link>{' '}
      <Link className="index-row lib-row" data-type="playbook" href="/knowledge-hub/playbooks/how-to-run-a-small-ai-for-stem-capability-session"><span className="type">Playbook</span>
      <h3 className="row-title">How to Run a Small AI-for-STEM Capability Session</h3>
      <p className="row-desc">AI for STEM Innovation</p>
      <span className="row-arrow" aria-hidden="true">→</span></Link>{' '}
      <Link className="index-row lib-row" data-type="labnote" href="/knowledge-hub/lab-notes/what-repeated-reading-of-genai-papers-is-revealing"><span className="type">Lab Note</span>
      <h3 className="row-title">What Repeated Reading of GenAI Papers Is Revealing</h3>
      <p className="row-desc">AI for STEM Innovation</p>
      <span className="row-arrow" aria-hidden="true">→</span></Link>{' '}
      <Link className="index-row lib-row" data-type="labnote" href="/knowledge-hub/lab-notes/where-smart-system-ambition-collides-with-data-reality"><span className="type">Lab Note</span>
      <h3 className="row-title">Where Smart-System Ambition Collides with Data Reality</h3>
      <p className="row-desc">Smart Agriculture &amp; Food Security</p>
      <span className="row-arrow" aria-hidden="true">→</span></Link>{' '}
      <Link className="index-row lib-row" data-type="labnote" href="/knowledge-hub/lab-notes/what-mycelium-based-engineering-changes-about-sustainability-conversations"><span className="type">Lab Note</span>
      <h3 className="row-title">What Mycelium-Based Engineering Changes About Sustainability Conversations</h3>
      <p className="row-desc">Sustainability &amp; Circularity</p>
      <span className="row-arrow" aria-hidden="true">→</span></Link></div></div></section>
      <section className="sec sec-line" id="kh-editorial" aria-labelledby="edHeading"><div className="wrap"><div className="about-grid"><div className="about-side"><div className="sec-tag reveal"><span className="idx">(04)</span>{' '}
      <span className="name">Deep Read</span></div>
      <div className="about-tags reveal reveal-delay-1"><span className="mono">Lab Note</span>{' '}
      <span className="mono">4 min read</span>{' '}
      <span className="mono">Knowledge Translation</span></div></div>
      <div><h2 className="sec-title reveal" id="edHeading" style={{ marginBottom: "clamp(1.5rem,3vw,2.25rem)" }}>Where smart-system ambition collides with{' '}
      <em>data reality</em></h2>
      <blockquote className="deep-quote reveal reveal-delay-1">"Many smart-system projects fail before modelling starts, because the data underneath are sparse, inconsistent or cut off from the decisions they should inform."</blockquote>
      <div className="deep-cols reveal reveal-delay-2"><p>This lab note looks at a problem we keep seeing: ambitious smart-system plans built on weak data. Observations are sparse, records don't agree and nobody is clearly responsible for them, so people stop trusting the results.</p>
      <p>It suggests starting with a narrow pilot, naming who maintains it and agreeing in advance what reading should trigger action.</p></div>
      <div className="deep-callout reveal reveal-delay-2"><div className="k">Key Insight</div>
      <div className="v">A smart system is worth more when its data are reliable, someone is responsible for it and people review it regularly. A more complex dashboard adds much less.</div></div>
      <div className="deep-foot reveal reveal-delay-3"><span className="by">Published by Rankine Innovation Lab · Knowledge Translation Series</span>{' '}
      <Link href="/knowledge-hub/lab-notes/where-smart-system-ambition-collides-with-data-reality" className="btn-solid">Read Full Article</Link></div></div></div></div></section>
      <section className="sec sec-dark" id="kh-subscribe" aria-labelledby="subHeading"><div className="wrap"><div className="sec-tag reveal"><span className="idx">(05)</span>{' '}
      <span className="name">Dispatches from the Lab</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="subHeading" style={{ marginBottom: "1.5rem" }}>Get Lab Notes{' '}
      <em>by email</em></h2>
      <p className="sec-head-note reveal reveal-delay-2" style={{ maxWidth: "62ch", marginBottom: "clamp(2rem,4vw,3rem)" }}>We send Rankine Lab Notes when we have something worth saying. You'll get new frameworks, research explained, field observations and early access to tools and explainers. There is no fixed schedule.</p>
      <form className="sub-form reveal reveal-delay-2" onSubmit={(event: any) => { const w = window as any; w.handleSubscribe(event); }} noValidate aria-label="Subscribe to Rankine Lab Notes"><label htmlFor="subEmail" className="skip-link">Your email address</label>
      <input type="email" id="subEmail" placeholder="Your email address" autoComplete="email" required />
      <button type="submit">Subscribe by Email</button></form>
      <p className="sub-status" id="subStatus" role="status" hidden>Your email app should now be open with your request. Press send there and we will add you to the list. If nothing opened, email{' '} <a href="mailto:admin@rankineinnovationlab.com?subject=Subscribe%20to%20Rankine%20Lab%20Notes">admin@rankineinnovationlab.com</a>.</p>
      <div className="sub-benefits reveal reveal-delay-3" aria-label="What you receive"><span className="mono">New frameworks &amp; tools</span>{' '}
      <span className="mono">Research translations</span>{' '}
      <span className="mono">Field observations</span>{' '}
      <span className="mono">Unsubscribe any time</span></div></div></section>
      <section className="sec sec-line" id="kh-philosophy" aria-labelledby="khPhilHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(06)</span>{' '}
      <span className="name">Why This Hub Exists</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="khPhilHeading">How we choose{' '}
      <em>what to publish</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">"There is plenty of information in the world. There is much less knowledge written for the people who have to act on it, with limited time and real constraints."</p></div>
      <p className="reveal" style={{ fontSize: "0.97rem", lineHeight: "1.78", color: "var(--ink-soft)", maxWidth: "68ch", marginBottom: "clamp(2rem,4vw,3rem)" }}>Before we publish anything here, we ask whether a thoughtful practitioner would find it useful at the moment they need it. If the answer is no, we keep working on it.</p>
      <div className="index-list phil-list"><div className="index-row reveal"><span className="num">01</span>
      <h3 className="row-title">Short and Clear</h3>
      <p className="row-desc">We would rather publish one clear explainer than three exhaustive ones that are hard to follow. We edit for a reader with limited time and a real decision to make.</p></div>
      <div className="index-row reveal"><span className="num">02</span>
      <h3 className="row-title">Practice First</h3>
      <p className="row-desc">Each resource starts from a field observation, a tested framework, a research finding or a validated tool. We ask what someone would do differently after reading it.</p></div>
      <div className="index-row reveal"><span className="num">03</span>
      <h3 className="row-title">Written for Decisions</h3>
      <p className="row-desc">Someone in the middle of a decision needs a different resource from a researcher surveying a field. We write for the person making the decision first.</p></div>
      <div className="index-row reveal"><span className="num">04</span>
      <h3 className="row-title">Free to Use</h3>
      <p className="row-desc">You can use these resources without joining a programme or becoming a partner. We don't put them behind enrolment, because useful knowledge should be free to share.</p></div></div></div></section>
      <section className="cta" id="insight-to-application" aria-labelledby="insightApplicationHeading"><div className="wrap"><h2 className="cta-title reveal" id="insightApplicationHeading" style={{ fontSize: "clamp(2rem,4.5vw,3.8rem)" }}>From insight{' '}
      <em>to application</em></h2>
      <p className="cta-sub reveal reveal-delay-1">Use these resources alongside our research and programmes.</p>
      <div className="cta-actions reveal reveal-delay-2"><Link href="/research" className="btn-solid">Read Research</Link>{' '}
      <Link href="/programmes" className="btn-outline">Explore Programmes</Link></div></div></section>
    </>
  );
}

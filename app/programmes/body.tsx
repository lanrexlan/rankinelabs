'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import init from './legacy-script';

export default function ProgrammesBody() {
  useEffect(() => init(), []);
  return (
    <>
      <section className="hero" aria-labelledby="heroHeading"><div className="wrap"><div className="hero-meta"><span className="mono">Home — Programmes</span>{' '}
      <span className="mono" style={{ textAlign: "center" }}>Learners · Professionals · Organisations</span>{' '}
      <span className="mono">Applied Learning &amp; Innovation</span></div>
      <div className="hero-title-block"><h1 className="hero-headline hero-headline--page" id="heroHeading">Programmes designed for{' '}
      <em>real-world capability</em></h1>
      <div className="hero-below"><div className="hero-links"><a className="text-link" href="#categories">Explore all programmes{' '}
      <span>↓</span></a>{' '}
      <a className="text-link" href="#prog-cta">Discuss a custom training{' '}
      <span>↓</span></a></div>
      <p className="hero-lede">Practical, interdisciplinary, and future-facing — every Rankine programme is built around deployment, not just comprehension. You leave with skills, frameworks, and implementation readiness.</p></div></div></div>
      <div className="pillar-band" aria-label="Programme design principles"><div className="wrap"><div className="pillar-band-grid"><div className="pillar"><div className="t">Practical Over Theoretical</div>
      <div className="s">Every session is built around doing, not just understanding</div></div>
      <div className="pillar"><div className="t">Interdisciplinary by Design</div>
      <div className="s">AI, ecology, agriculture, and systems thinking — together</div></div>
      <div className="pillar"><div className="t">Outcome-Based Always</div>
      <div className="s">Defined artefacts, tools, and capability at every exit point</div></div></div></div></div></section>
      <section className="sec sec-line" id="philosophy" aria-labelledby="philHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(01)</span>{' '}
      <span className="name">Our Design Philosophy</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="philHeading">How we build{' '}
      <em>every programme</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">Most training programmes are built around content delivery. Ours are built around capability transfer. That single distinction changes everything — the design, the pacing, the assessment, and what participants leave holding in their hands.</p></div>
      <div className="why-grid"><div className="why-cell reveal"><span className="num">01</span>
      <h3>Practical Over Theoretical</h3>
      <p>Concepts are taught through application, not abstraction. Participants work on real problems, real data, and real design challenges from day one — theory follows practice, never the other way around.</p></div>
      <div className="why-cell reveal reveal-delay-1"><span className="num">02</span>
      <h3>Interdisciplinary Over Siloed</h3>
      <p>Our programmes deliberately cross domain boundaries. An AI programme integrates ecological thinking. A sustainability training incorporates data science. This is not variety — it is how real innovation actually works.</p></div>
      <div className="why-cell reveal"><span className="num">03</span>
      <h3>Outcome-Based Over Passive</h3>
      <p>Every programme defines its outputs in advance: the frameworks, models, plans, or prototypes that participants will produce. Learning is structured around producing those outputs, not simply covering material.</p></div>
      <div className="why-cell reveal reveal-delay-1"><span className="num">04</span>
      <h3>Designed for Implementation</h3>
      <p>We build with deployment in mind from the first session. Participants do not just understand — they produce artefacts, plans, and decisions that can be applied in their contexts the week after the programme ends.</p></div></div></div></section>
      <section className="sec sec-line" id="categories" aria-labelledby="catHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(02)</span>{' '}
      <span className="name">Programme Catalogue</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="catHeading">Structured for every{' '}
      <em>type of learner</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">Select your engagement context below. Each category surfaces the programmes most relevant to your situation — whether you are an individual learner, a practitioner, or an institution.</p></div>
      <div className="tab-bar reveal" role="tablist" aria-label="Audience categories"><button className="tab-btn active" role="tab" aria-selected="true" aria-controls="panel-learners" id="tab-learners" onClick={(event: any) => { const w = window as any; w.switchTab('learners'); }}>Learners &amp; Students</button>
      <button className="tab-btn" role="tab" aria-selected="false" aria-controls="panel-professionals" id="tab-professionals" onClick={(event: any) => { const w = window as any; w.switchTab('professionals'); }}>Professionals &amp; Researchers</button>
      <button className="tab-btn" role="tab" aria-selected="false" aria-controls="panel-organisations" id="tab-organisations" onClick={(event: any) => { const w = window as any; w.switchTab('organisations'); }}>Organisations &amp; Institutions</button></div>
      <div className="tab-panel active" id="panel-learners" role="tabpanel" aria-labelledby="tab-learners"><div className="tab-intro"><span className="lbl">For Learners</span>
      <p className="txt">Structured pathways for students, early-career scientists, and curious minds at the intersection of technology and sustainability.</p>
      <span className="count">2 Programmes</span></div>
      <div className="prog-grid cards-2"><article className="prog-cell reveal"><span className="num">AI · STEM</span>
      <h3>AI for STEM and Research Practice</h3>
      <p>A structured pathway that equips science students and early-career researchers with applied machine learning, data analysis, and AI-assisted research methodologies — building the capability to use intelligent tools as genuine instruments of discovery.</p>
      <span className="prog-card-audience">Ideal for: Science students &amp; early-career researchers</span>
      <ul className="prog-outcomes" aria-label="Programme outcomes"><li>Design and execute a research data pipeline</li>
      <li>Interpret and critically apply ML model outputs</li>
      <li>Produce AI-augmented communication artefacts</li>
      <li>Build a personal applied AI toolkit</li></ul>
      <div className="prog-card-footer"><a href="#prog-cta" className="text-link">Apply interest{' '}
      <span>→</span></a>{' '}
      <span className="prog-card-format">Cohort · Bootcamp</span></div></article>
      <article className="prog-cell reveal reveal-delay-1"><span className="num">Smart Agriculture</span>
      <h3>Smart Agriculture &amp; Food Security Labs</h3>
      <p>An intensive applied training combining soil sensing, remote data, climate modelling, and agronomy practice. Designed for students in agricultural sciences, environmental studies, and geography who want to apply digital intelligence to food systems.</p>
      <span className="prog-card-audience">Ideal for: Agriculture &amp; environmental science students</span>
      <ul className="prog-outcomes" aria-label="Programme outcomes"><li>Configure and interpret IoT field sensors</li>
      <li>Develop a climate-adaptive crop scenario</li>
      <li>Conduct a food systems resilience assessment</li>
      <li>Present findings with data visualisation</li></ul>
      <div className="prog-card-footer"><a href="#prog-cta" className="text-link">Apply interest{' '}
      <span>→</span></a>{' '}
      <span className="prog-card-format">Workshop · Lab</span></div></article></div></div>
      <div className="tab-panel" id="panel-professionals" role="tabpanel" aria-labelledby="tab-professionals"><div className="tab-intro"><span className="lbl">For Professionals</span>
      <p className="txt">Advanced capability programmes for researchers, practitioners, and specialists who need to move from awareness to action in applied innovation and sustainability.</p>
      <span className="count">3 Programmes</span></div>
      <div className="prog-grid"><article className="prog-cell reveal"><span className="num">Sustainability</span>
      <h3>Circular Systems &amp; Sustainability Training</h3>
      <p>A rigorous but accessible programme on circular economy principles, ecological accounting, and designing for sustainability across industrial and social systems — built for professionals who need to act on sustainability, not just report on it.</p>
      <span className="prog-card-audience">Ideal for: Sustainability leads, policy practitioners, planners</span>
      <ul className="prog-outcomes" aria-label="Programme outcomes"><li>Apply circular design frameworks</li>
      <li>Conduct a basic life-cycle assessment</li>
      <li>Develop a sustainability strategy</li>
      <li>Present a regenerative redesign proposal</li></ul>
      <div className="prog-card-footer"><a href="#prog-cta" className="text-link">Request details{' '}
      <span>→</span></a>{' '}
      <span className="prog-card-format">Cohort · Workshop</span></div></article>
      <article className="prog-cell reveal reveal-delay-1"><span className="num">Applied AI</span>
      <h3>Responsible Innovation &amp; Applied AI</h3>
      <p>A practitioner-level programme exploring how to design, evaluate, and deploy AI systems responsibly — integrating ethical frameworks, sustainability constraints, and real-world deployment considerations into technical AI practice.</p>
      <span className="prog-card-audience">Ideal for: AI practitioners, product teams, innovation managers</span>
      <ul className="prog-outcomes" aria-label="Programme outcomes"><li>Apply responsible AI evaluation frameworks</li>
      <li>Design a sustainability-integrated AI roadmap</li>
      <li>Build an algorithmic impact assessment</li>
      <li>Develop an AI ethics policy brief</li></ul>
      <div className="prog-card-footer"><a href="#prog-cta" className="text-link">Request details{' '}
      <span>→</span></a>{' '}
      <span className="prog-card-format">Cohort · Sprint</span></div></article>
      <article className="prog-cell reveal reveal-delay-2"><span className="num">Smart Agriculture</span>
      <h3>Agricultural Intelligence for Practitioners</h3>
      <p>An advanced professional track applying precision data, remote sensing, and AI-assisted agronomy to real field and institutional contexts. Designed for agronomists, extension officers, and agricultural development practitioners ready to deploy intelligent systems.</p>
      <span className="prog-card-audience">Ideal for: Agronomists, extension workers, development practitioners</span>
      <ul className="prog-outcomes" aria-label="Programme outcomes"><li>Deploy a precision field sensing system</li>
      <li>Interpret satellite data for crop analysis</li>
      <li>Design a data-driven advisory framework</li>
      <li>Produce a climate-resilient farm plan</li></ul>
      <div className="prog-card-footer"><a href="#prog-cta" className="text-link">Request details{' '}
      <span>→</span></a>{' '}
      <span className="prog-card-format">Workshop · Fieldwork</span></div></article></div></div>
      <div className="tab-panel" id="panel-organisations" role="tabpanel" aria-labelledby="tab-organisations"><div className="tab-intro"><span className="lbl">For Organisations</span>
      <p className="txt">Bespoke institutional programmes, embedded partnerships, and innovation sprints for organisations ready to build lasting internal capability.</p>
      <span className="count">3 Programmes</span></div>
      <div className="prog-grid"><article className="prog-cell reveal"><span className="num">Innovation</span>
      <h3>Innovation Sprints for Institutions</h3>
      <p>A time-bounded, immersive problem-solving experience for organisations applying innovation methodology to their most complex sustainability or technology challenges. Intensive, evidence-driven, and oriented toward a deliverable institutional plan.</p>
      <span className="prog-card-audience">Ideal for: Leadership teams, innovation units, strategy departments</span>
      <ul className="prog-outcomes" aria-label="Programme outcomes"><li>A scoped institutional challenge statement</li>
      <li>A rapid prototyped solution model</li>
      <li>A validated institutional action roadmap</li>
      <li>A guide for rerunning the sprint internally</li></ul>
      <div className="prog-card-footer"><a href="#prog-cta" className="text-link">Enquire now{' '}
      <span>→</span></a>{' '}
      <span className="prog-card-format">Intensive Sprint</span></div></article>
      <article className="prog-cell reveal reveal-delay-1"><span className="num">Capacity Building</span>
      <h3>Organisational Capacity-Building Partnerships</h3>
      <p>Long-term embedded partnerships with institutions, universities, and organisations to build internal capability in AI, sustainability, and research-led decision-making. Not a course — a structural transformation in how your organisation thinks and acts.</p>
      <span className="prog-card-audience">Ideal for: Universities, government bodies, development organisations</span>
      <ul className="prog-outcomes" aria-label="Programme outcomes"><li>A bespoke co-designed curriculum</li>
      <li>Trained internal facilitators and champions</li>
      <li>Research infrastructure advisory</li>
      <li>Ongoing knowledge ecosystem partnership</li></ul>
      <div className="prog-card-footer"><a href="#prog-cta" className="text-link">Start a conversation{' '}
      <span>→</span></a>{' '}
      <span className="prog-card-format">Partnership · Embedded</span></div></article>
      <article className="prog-cell reveal reveal-delay-2"><span className="num">Custom Training</span>
      <h3>Custom Institutional Training Design</h3>
      <p>A fully bespoke programme development service for organisations with specific, complex training needs that do not map to any existing offering. Rankine designs, validates, and pilots a custom programme around your exact context, challenges, and capability goals.</p>
      <span className="prog-card-audience">Ideal for: Organisations with specialist or sector-specific requirements</span>
      <ul className="prog-outcomes" aria-label="Programme outcomes"><li>A needs analysis and learning architecture</li>
      <li>A bespoke pilot with outcome measurement</li>
      <li>A validated, scalable training product</li>
      <li>An implementation and facilitator package</li></ul>
      <div className="prog-card-footer"><a href="#prog-cta" className="text-link">Request a proposal{' '}
      <span>→</span></a>{' '}
      <span className="prog-card-format">Bespoke · Custom</span></div></article></div></div></div></section>
      <section className="sec sec-dark" id="featured" aria-labelledby="featHeading"><div className="wrap"><div className="featured-grid"><div className="featured-side"><div className="sec-tag reveal"><span className="idx">(03)</span>{' '}
      <span className="name">Flagship Programme</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="featHeading">Closer look:{' '}
      <em>AI for STEM</em></h2>
      <p className="featured-intro reveal reveal-delay-2" style={{ marginTop: "1.75rem" }}>This programme exists because the gap between AI capability and scientific practice is growing faster than most researchers can bridge alone. We build that bridge — giving scientists, educators, and research practitioners the applied fluency to use intelligent systems as genuine instruments of discovery, not just as tools described in papers.</p></div>
      <div><div className="reveal"><div className="mono" style={{ color: "var(--copper-lt)", marginBottom: "1rem" }}>What Participants Build</div>
      <ul className="flagship-features"><li>A complete data pipeline designed for their specific research context</li>
      <li>A validated ML model with documented interpretation methodology</li>
      <li>An AI-augmented research communication piece ready for peer review</li>
      <li>A personal applied AI toolkit for ongoing use in their field</li>
      <li>A written framework for evaluating AI tools in their discipline</li></ul></div>
      <div className="featured-meta reveal reveal-delay-1"><div><div className="k">Format</div>
      <div className="v">Cohort Bootcamp</div></div>
      <div><div className="k">Duration</div>
      <div className="v">4–6 Weeks</div></div>
      <div><div className="k">Delivery</div>
      <div className="v">Live + Asynchronous</div></div>
      <div><div className="k">Ideal For</div>
      <div className="v">Researchers, Educators</div></div></div>
      <div className="featured-actions reveal reveal-delay-2"><a href="#prog-cta" className="btn-solid">Apply Interest</a>{' '}
      <a href="#prog-cta" className="btn-outline">Request Programme Deck</a></div></div></div></div></section>
      <section className="sec sec-line" id="outcomes" aria-labelledby="outHeading"><div className="wrap"><div className="about-grid"><div className="about-side"><div className="sec-tag reveal"><span className="idx">(04)</span>{' '}
      <span className="name" id="outHeading">What You Leave With</span></div></div>
      <div><p className="about-lede reveal">You leave with things you can{' '}
      <em>actually use.</em></p>
      <p className="reveal reveal-delay-1" style={{ fontSize: "0.97rem", lineHeight: "1.78", color: "var(--ink-soft)", maxWidth: "68ch", marginBottom: "clamp(2rem,4vw,3rem)" }}>Rankine programmes are assessed by what participants produce, not just what they can recall. Every programme has a defined set of exit artefacts — tangible outputs that demonstrate real capability and apply immediately.</p>
      <div className="why-grid outcomes-grid6"><div className="why-cell reveal"><span className="num">O.01</span>
      <h3>Practical Skills</h3>
      <p>Hands-on technical and analytical abilities exercised in real contexts — not described in slides, but built in sessions.</p></div>
      <div className="why-cell reveal reveal-delay-1"><span className="num">O.02</span>
      <h3>Frameworks</h3>
      <p>Reusable decision-making and design tools you can apply to new problems long after the programme ends.</p></div>
      <div className="why-cell reveal"><span className="num">O.03</span>
      <h3>Artefacts &amp; Prototypes</h3>
      <p>Physical or digital deliverables — models, plans, assessments, communication pieces — produced during the programme.</p></div>
      <div className="why-cell reveal reveal-delay-1"><span className="num">O.04</span>
      <h3>Decision-Making Tools</h3>
      <p>Structured instruments for navigating complex trade-offs: evaluation matrices, impact frameworks, governance checklists.</p></div>
      <div className="why-cell reveal"><span className="num">O.05</span>
      <h3>Implementation Readiness</h3>
      <p>The ability — and the plan — to act immediately: a roadmap, an action agenda, or a deployment strategy ready for week one back at work.</p></div>
      <div className="why-cell reveal reveal-delay-1"><span className="num">O.06</span>
      <h3>Research Fluency</h3>
      <p>The capacity to read, evaluate, and build on current research in AI, sustainability, and agricultural intelligence — so learning does not stop when the programme does.</p></div></div></div></div></div></section>
      <section className="sec sec-line" id="delivery" aria-labelledby="delivHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(05)</span>{' '}
      <span className="name">How We Deliver</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="delivHeading">Formats built for{' '}
      <em>different contexts</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">Every format is designed to deliver the same quality of outcomes — the difference is pacing, intensity, and deployment context. Choose the format that fits your timeline and learning goals, or combine formats for a bespoke engagement.</p></div>
      <div className="index-list"><div className="index-row fmt-row reveal"><span className="num">F.01</span>
      <h3 className="row-title">Workshops</h3>
      <p className="row-desc">Single-day or multi-day focused sessions built around a specific challenge, skill, or framework. High intensity, deep focus, immediate outputs.</p>
      <span className="fmt-badge">1–3 Days</span></div>
      <div className="index-row fmt-row reveal"><span className="num">F.02</span>
      <h3 className="row-title">Bootcamps</h3>
      <p className="row-desc">Intensive immersive experiences combining daily live sessions, applied projects, and structured review. Designed for rapid capability building in a compressed timeframe.</p>
      <span className="fmt-badge">5–10 Days</span></div>
      <div className="index-row fmt-row reveal"><span className="num">F.03</span>
      <h3 className="row-title">Cohort Programmes</h3>
      <p className="row-desc">Structured multi-week programmes with a defined cohort moving through phased learning together. Live sessions, asynchronous work, peer review, and a capstone output.</p>
      <span className="fmt-badge">4–8 Weeks</span></div>
      <div className="index-row fmt-row reveal"><span className="num">F.04</span>
      <h3 className="row-title">Institutional Training</h3>
      <p className="row-desc">Organisation-wide or team-level training engagements designed to build shared language, frameworks, and capability across a group. Can include train-the-trainer elements.</p>
      <span className="fmt-badge">Custom Duration</span></div>
      <div className="index-row fmt-row reveal"><span className="num">F.05</span>
      <h3 className="row-title">Innovation Sprints</h3>
      <p className="row-desc">A facilitated problem-solving process producing a validated roadmap or prototype within a defined time window. High commitment, high output, high relevance to immediate institutional challenges.</p>
      <span className="fmt-badge">3–5 Days</span></div></div></div></section>
      <section className="sec sec-dark" id="why" aria-labelledby="whyHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(06)</span>{' '}
      <span className="name">Why This Lab</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="whyHeading">Why learn with{' '}
      <em>Rankine?</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">There are many places to access information about AI, sustainability, or precision agriculture. There is only one place where all three are integrated, practically taught, research-grounded, and built for real deployment from the first session.</p></div>
      <div className="why-grid" style={{ borderColor: "var(--line-dark)" }}><div className="why-cell reveal" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>01</span>
      <h3>Practical Outputs, Not Just Awareness</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>You leave every Rankine programme with tangible things: frameworks, prototypes, plans, and tools — not just a certificate and a slide deck summary.</p></div>
      <div className="why-cell reveal reveal-delay-1" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>02</span>
      <h3>Interdisciplinary Exposure</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>You will encounter thinking from ecology, data science, social systems, and design in every programme — because breakthrough thinking happens at disciplinary borders.</p></div>
      <div className="why-cell reveal" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>03</span>
      <h3>Research-Informed Teaching</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>Everything taught at Rankine is grounded in current research and field validation. We do not teach trends — we teach what the evidence confirms and what practitioners report works.</p></div>
      <div className="why-cell reveal reveal-delay-1" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>04</span>
      <h3>Future-Facing Relevance</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>Our programmes are designed for where the field is heading — not where it has been. Curricula are actively updated to reflect frontier developments in AI, ecological science, and innovation practice.</p></div>
      <div className="why-cell reveal" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>05</span>
      <h3>Sustainability-Focused Capability</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>Ecological responsibility is not a module in our programmes — it is the organising principle beneath all of them. Every skill built here is oriented toward systems that are regenerative, not extractive.</p></div>
      <div className="why-cell reveal reveal-delay-1" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>06</span>
      <h3>African Excellence, Global Standard</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>Built from a tradition of intellectual rigour rooted in the African context, with standards of quality and ambition that speak fluently to the global innovation conversation.</p></div></div></div></section>
      <section className="sec sec-line" id="prog-cta" aria-labelledby="ctaHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(07)</span>{' '}
      <span className="name">Start Your Engagement</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="ctaHeading">Ready to build{' '}
      <em>real capability?</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">Whether you are an individual ready to apply, an organisation seeking a partner, or a team with a specific challenge — the right starting point is a conversation.</p></div>
      <div className="prog-grid"><div className="prog-cell reveal"><span className="num">For Individuals</span>
      <h3>Request a Programme Deck</h3>
      <p>Get the full curriculum detail, format, outcomes, and pricing for any Rankine programme — sent directly to you within 48 hours of your request.</p>
      <div className="prog-outcomes" style={{ marginTop: "auto" }}><a href="mailto:admin@rankineinnovationlab.com" className="text-link">Request now{' '}
      <span>→</span></a></div></div>
      <div className="prog-cell reveal reveal-delay-1"><span className="num">For Organisations</span>
      <h3>Discuss a Custom Training</h3>
      <p>If your organisation's needs don't map cleanly to a standard offering, let's design something bespoke. Tell us your challenge and we'll propose a response built around it.</p>
      <div className="prog-outcomes" style={{ marginTop: "auto" }}><a href="mailto:admin@rankineinnovationlab.com" className="text-link">Start a conversation{' '}
      <span>→</span></a></div></div>
      <div className="prog-cell reveal reveal-delay-2"><span className="num">For Future Cohorts</span>
      <h3>Join a Future Cohort</h3>
      <p>Register your interest for upcoming cohort programmes. We'll notify you when applications open for your area of focus — AI, sustainability, agriculture, or cross-disciplinary innovation.</p>
      <div className="prog-outcomes" style={{ marginTop: "auto" }}><a href="mailto:admin@rankineinnovationlab.com" className="text-link">Register interest{' '}
      <span>→</span></a></div></div></div></div></section>
      <section className="cta" id="programme-pathways" aria-labelledby="programmePathwaysHeading"><div className="wrap"><h2 className="cta-title reveal" id="programmePathwaysHeading" style={{ fontSize: "clamp(2rem,4.5vw,3.8rem)" }}>Programme pathways and{' '}
      <em>supporting knowledge</em></h2>
      <p className="cta-sub reveal reveal-delay-1">Pair programme participation with curated insights and partnership pathways to sustain implementation outcomes.</p>
      <div className="cta-actions reveal reveal-delay-2"><Link href="/knowledge-hub" className="btn-solid">Knowledge Hub</Link>{' '}
      <Link href="/partnership" className="btn-outline">Partnership Pathways</Link></div></div></section>
    </>
  );
}

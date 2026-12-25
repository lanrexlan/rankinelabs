'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import init from './legacy-script';

export default function ProgrammesBody() {
  useEffect(() => init(), []);
  return (
    <>
      <section className="hero" aria-labelledby="heroHeading"><div className="wrap"><div className="hero-meta"><span className="mono">Home / Programmes</span>{' '}
      <span className="mono" style={{ textAlign: "center" }}>Learners · Professionals · Organisations</span>{' '}
      <span className="mono">Applied Learning &amp; Innovation</span></div>
      <div className="hero-title-block"><h1 className="hero-headline hero-headline--page" id="heroHeading">Programmes designed for{' '}
      <em>real-world capability</em></h1>
      <div className="hero-below"><div className="hero-links"><a className="text-link" href="#categories">Explore all programmes{' '}
      <span>↓</span></a>{' '}
      <a className="text-link" href="#prog-cta">Discuss a custom training{' '}
      <span>↓</span></a></div>
      <p className="hero-lede">Rankine programmes are practical, draw on several disciplines and are built to be used. You leave with skills, frameworks and a plan for putting them to work.</p></div></div></div>
      <div className="pillar-band" aria-label="Programme design principles"><div className="wrap"><div className="pillar-band-grid"><div className="pillar"><div className="t">Practical Over Theoretical</div>
      <div className="s">You learn by doing in every session</div></div>
      <div className="pillar"><div className="t">Interdisciplinary by Design</div>
      <div className="s">AI, ecology, agriculture and systems thinking, taught together</div></div>
      <div className="pillar"><div className="t">Outcome-Based Always</div>
      <div className="s">You finish with tools and work you can show</div></div></div></div></div></section>
      <section className="sec sec-line" id="philosophy" aria-labelledby="philHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(01)</span>{' '}
      <span className="name">Our Design Philosophy</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="philHeading">How we build{' '}
      <em>every programme</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">Most training is built around delivering content. Ours is built around what people can do afterwards, and that affects the design, the pace, the assessment and what participants take away.</p></div>
      <div className="why-grid"><div className="why-cell reveal"><span className="num">01</span>
      <h3>Practical Over Theoretical</h3>
      <p>Participants work on real problems, real data and real design challenges from the first day. The theory comes after the practice.</p></div>
      <div className="why-cell reveal reveal-delay-1"><span className="num">02</span>
      <h3>Interdisciplinary Over Siloed</h3>
      <p>Our programmes cross subject boundaries on purpose. An AI programme includes ecological thinking, and a sustainability course includes data science, because real projects need both.</p></div>
      <div className="why-cell reveal"><span className="num">03</span>
      <h3>Outcome-Based Over Passive</h3>
      <p>Every programme says in advance what participants will produce, whether that is a framework, a model, a plan or a prototype. The learning is organised around making it.</p></div>
      <div className="why-cell reveal reveal-delay-1"><span className="num">04</span>
      <h3>Designed for Implementation</h3>
      <p>We plan for use from the first session. Participants produce plans and tools they can apply in the week after the programme ends.</p></div></div></div></section>
      <section className="sec sec-line" id="categories" aria-labelledby="catHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(02)</span>{' '}
      <span className="name">Programme Catalogue</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="catHeading">Structured for every{' '}
      <em>type of learner</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">Choose the description closest to you. Each one shows the programmes that suit an individual learner, a practitioner or an institution.</p></div>
      <div className="tab-bar reveal" role="tablist" aria-label="Audience categories"><button className="tab-btn active" role="tab" aria-selected="true" aria-controls="panel-learners" id="tab-learners" onClick={(event: any) => { const w = window as any; w.switchTab('learners'); }}>Learners &amp; Students</button>
      <button className="tab-btn" role="tab" aria-selected="false" aria-controls="panel-professionals" id="tab-professionals" onClick={(event: any) => { const w = window as any; w.switchTab('professionals'); }}>Professionals &amp; Researchers</button>
      <button className="tab-btn" role="tab" aria-selected="false" aria-controls="panel-organisations" id="tab-organisations" onClick={(event: any) => { const w = window as any; w.switchTab('organisations'); }}>Organisations &amp; Institutions</button></div>
      <div className="tab-panel active" id="panel-learners" role="tabpanel" aria-labelledby="tab-learners"><div className="tab-intro"><span className="lbl">For Learners</span>
      <p className="txt">Structured programmes for students, early-career scientists and anyone curious about technology and sustainability.</p>
      <span className="count">2 Programmes</span></div>
      <div className="prog-grid cards-2"><article className="prog-cell reveal"><span className="num">AI · STEM</span>
      <h3>AI for STEM and Research Practice</h3>
      <p>A structured programme that gives science students and early-career researchers applied skills in machine learning, data analysis and AI-assisted research, so they can use these tools in their own investigations.</p>
      <span className="prog-card-audience">Ideal for: Science students &amp; early-career researchers</span>
      <ul className="prog-outcomes" aria-label="Programme outcomes"><li>Design and execute a research data pipeline</li>
      <li>Interpret and critically apply ML model outputs</li>
      <li>Produce AI-augmented communication artefacts</li>
      <li>Build a personal applied AI toolkit</li></ul>
      <div className="prog-card-footer"><a href="#prog-cta" className="text-link">Apply interest{' '}
      <span>→</span></a>{' '}
      <span className="prog-card-format">Cohort · Bootcamp</span></div></article>
      <article className="prog-cell reveal reveal-delay-1"><span className="num">Smart Agriculture</span>
      <h3>Smart agriculture and food security labs</h3>
      <p>Intensive applied training in soil sensing, remote data, climate modelling and agronomy. It is for students in agricultural sciences, environmental studies and geography who want to apply digital tools to food systems.</p>
      <span className="prog-card-audience">Ideal for: Agriculture &amp; environmental science students</span>
      <ul className="prog-outcomes" aria-label="Programme outcomes"><li>Configure and interpret IoT field sensors</li>
      <li>Develop a climate-adaptive crop scenario</li>
      <li>Conduct a food systems resilience assessment</li>
      <li>Present findings with data visualisation</li></ul>
      <div className="prog-card-footer"><a href="#prog-cta" className="text-link">Apply interest{' '}
      <span>→</span></a>{' '}
      <span className="prog-card-format">Workshop · Lab</span></div></article></div></div>
      <div className="tab-panel" id="panel-professionals" role="tabpanel" aria-labelledby="tab-professionals"><div className="tab-intro"><span className="lbl">For Professionals</span>
      <p className="txt">Advanced programmes for researchers, practitioners and specialists who already know the topic and now need to act on it.</p>
      <span className="count">3 Programmes</span></div>
      <div className="prog-grid"><article className="prog-cell reveal"><span className="num">Sustainability</span>
      <h3>Circular systems and sustainability training</h3>
      <p>A rigorous but accessible programme on circular economy principles, ecological accounting and sustainable design across industry and society. It is for professionals who need to act on sustainability as well as report on it.</p>
      <span className="prog-card-audience">Ideal for: Sustainability leads, policy practitioners, planners</span>
      <ul className="prog-outcomes" aria-label="Programme outcomes"><li>Apply circular design frameworks</li>
      <li>Conduct a basic life-cycle assessment</li>
      <li>Develop a sustainability strategy</li>
      <li>Present a regenerative redesign proposal</li></ul>
      <div className="prog-card-footer"><a href="#prog-cta" className="text-link">Request details{' '}
      <span>→</span></a>{' '}
      <span className="prog-card-format">Cohort · Workshop</span></div></article>
      <article className="prog-cell reveal reveal-delay-1"><span className="num">Applied AI</span>
      <h3>Responsible innovation and applied AI</h3>
      <p>A practitioner programme on designing, evaluating and deploying AI systems responsibly. It brings ethics, sustainability limits and real deployment questions into technical AI work.</p>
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
      <p>An advanced professional track that applies precision data, remote sensing and AI-assisted agronomy to real fields and institutions. It is for agronomists, extension officers and agricultural development practitioners who are ready to put these systems to use.</p>
      <span className="prog-card-audience">Ideal for: Agronomists, extension workers, development practitioners</span>
      <ul className="prog-outcomes" aria-label="Programme outcomes"><li>Deploy a precision field sensing system</li>
      <li>Interpret satellite data for crop analysis</li>
      <li>Design a data-driven advisory framework</li>
      <li>Produce a climate-resilient farm plan</li></ul>
      <div className="prog-card-footer"><a href="#prog-cta" className="text-link">Request details{' '}
      <span>→</span></a>{' '}
      <span className="prog-card-format">Workshop · Fieldwork</span></div></article></div></div>
      <div className="tab-panel" id="panel-organisations" role="tabpanel" aria-labelledby="tab-organisations"><div className="tab-intro"><span className="lbl">For Organisations</span>
      <p className="txt">Custom programmes, embedded partnerships and innovation sprints for organisations that want lasting skills in-house.</p>
      <span className="count">3 Programmes</span></div>
      <div className="prog-grid"><article className="prog-cell reveal"><span className="num">Innovation</span>
      <h3>Innovation Sprints for Institutions</h3>
      <p>A short, immersive problem-solving programme for organisations facing a complex sustainability or technology challenge. It is intensive, works from evidence and ends with a plan your institution can carry out.</p>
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
      <p>Long-term embedded partnerships that help institutions, universities and organisations build their own skills in AI, sustainability and research-led decisions. This goes further than a course, because it changes how the organisation works.</p>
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
      <p>A custom programme for organisations whose training needs don't fit anything we already offer. We design, validate and pilot it around your setting, your challenges and the skills you want to build.</p>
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
      <p className="featured-intro reveal reveal-delay-2" style={{ marginTop: "1.75rem" }}>AI is moving faster than most researchers can keep up with alone. This programme gives scientists, educators and research practitioners enough hands-on skill to use AI tools in their own investigations, as well as read about them.</p></div>
      <div><div className="reveal"><div className="mono" style={{ color: "var(--copper-lt)", marginBottom: "1rem" }}>What Participants Build</div>
      <ul className="flagship-features"><li>A complete data pipeline designed for their own research</li>
      <li>A validated ML model with a documented method for interpreting it</li>
      <li>An AI-assisted research communication piece ready for peer review</li>
      <li>A personal AI toolkit to keep using in their field</li>
      <li>A written framework for evaluating AI tools in their discipline</li></ul></div>
      <div className="featured-meta reveal reveal-delay-1"><div><div className="k">Format</div>
      <div className="v">Cohort Bootcamp</div></div>
      <div><div className="k">Duration</div>
      <div className="v">4 to 6 weeks</div></div>
      <div><div className="k">Delivery</div>
      <div className="v">Live + Asynchronous</div></div>
      <div><div className="k">Ideal For</div>
      <div className="v">Researchers, Educators</div></div></div>
      <div className="featured-actions reveal reveal-delay-2"><a href="#prog-cta" className="btn-solid">Apply Interest</a>{' '}
      <a href="#prog-cta" className="btn-outline">Request Programme Deck</a></div></div></div></div></section>
      <section className="sec sec-line" id="outcomes" aria-labelledby="outHeading"><div className="wrap"><div className="about-grid"><div className="about-side"><div className="sec-tag reveal"><span className="idx">(04)</span>{' '}
      <span className="name" id="outHeading">What You Leave With</span></div></div>
      <div><p className="about-lede reveal">You leave with things you can{' '} <em>use.</em></p>
      <p className="reveal reveal-delay-1" style={{ fontSize: "0.97rem", lineHeight: "1.78", color: "var(--ink-soft)", maxWidth: "68ch", marginBottom: "clamp(2rem,4vw,3rem)" }}>We assess programmes by what participants produce as well as what they remember. Each one ends with a defined set of work you can apply straight away.</p>
      <div className="why-grid outcomes-grid6"><div className="why-cell reveal"><span className="num">O.01</span>
      <h3>Practical Skills</h3>
      <p>Technical and analytical skills you practise in the sessions, on real problems.</p></div>
      <div className="why-cell reveal reveal-delay-1"><span className="num">O.02</span>
      <h3>Frameworks</h3>
      <p>Decision and design tools you can reuse on new problems long after the programme ends.</p></div>
      <div className="why-cell reveal"><span className="num">O.03</span>
      <h3>Artefacts &amp; Prototypes</h3>
      <p>Work you produce during the programme, such as models, plans, assessments and communication pieces.</p></div>
      <div className="why-cell reveal reveal-delay-1"><span className="num">O.04</span>
      <h3>Decision-Making Tools</h3>
      <p>Tools for thinking through difficult trade-offs, such as evaluation matrices, impact frameworks and governance checklists.</p></div>
      <div className="why-cell reveal"><span className="num">O.05</span>
      <h3>Implementation Readiness</h3>
      <p>A roadmap, an action list or a deployment plan, ready for your first week back at work.</p></div>
      <div className="why-cell reveal reveal-delay-1"><span className="num">O.06</span>
      <h3>Research Fluency</h3>
      <p>The ability to read, evaluate and build on current research in AI, sustainability and agriculture, so you keep learning after the programme ends.</p></div></div></div></div></div></section>
      <section className="sec sec-line" id="delivery" aria-labelledby="delivHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(05)</span>{' '}
      <span className="name">How We Deliver</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="delivHeading">Formats built for{' '}
      <em>different contexts</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">Every format aims for the same quality of results. They differ in pace, intensity and setting. Choose the one that suits your schedule and goals, or combine them.</p></div>
      <div className="index-list"><div className="index-row fmt-row reveal"><span className="num">F.01</span>
      <h3 className="row-title">Workshops</h3>
      <p className="row-desc">Sessions of one or more days on a specific challenge, skill or framework. They are intensive and produce something you can use at once.</p>
      <span className="fmt-badge">1 to 3 days</span></div>
      <div className="index-row fmt-row reveal"><span className="num">F.02</span>
      <h3 className="row-title">Bootcamps</h3>
      <p className="row-desc">Immersive programmes that combine daily live sessions, applied projects and structured review. They are for building skills in a short time.</p>
      <span className="fmt-badge">5 to 10 days</span></div>
      <div className="index-row fmt-row reveal"><span className="num">F.03</span>
      <h3 className="row-title">Cohort Programmes</h3>
      <p className="row-desc">Programmes over several weeks for a group that learns together. They include live sessions, independent work, peer review and a final project.</p>
      <span className="fmt-badge">4 to 8 weeks</span></div>
      <div className="index-row fmt-row reveal"><span className="num">F.04</span>
      <h3 className="row-title">Institutional Training</h3>
      <p className="row-desc">Training for a team or a whole organisation that gives everyone the same language, frameworks and skills. It can include train-the-trainer sessions.</p>
      <span className="fmt-badge">Custom Duration</span></div>
      <div className="index-row fmt-row reveal"><span className="num">F.05</span>
      <h3 className="row-title">Innovation Sprints</h3>
      <p className="row-desc">A guided problem-solving process that produces a validated roadmap or prototype in a fixed time. It asks for a lot of commitment and deals with a problem your institution has now.</p>
      <span className="fmt-badge">3 to 5 days</span></div></div></div></section>
      <section className="sec sec-dark" id="why" aria-labelledby="whyHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(06)</span>{' '}
      <span className="name">Why This Lab</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="whyHeading">Why learn with{' '}
      <em>Rankine?</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">You can learn about AI, sustainability or precision agriculture in many places. Rankine teaches the three together, in practice, from research, and with real use in mind from the first session.</p></div>
      <div className="why-grid" style={{ borderColor: "var(--line-dark)" }}><div className="why-cell reveal" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>01</span>
      <h3>Practical results</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>You leave with frameworks, prototypes, plans and tools, as well as a certificate.</p></div>
      <div className="why-cell reveal reveal-delay-1" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>02</span>
      <h3>Interdisciplinary Exposure</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>Every programme draws on ecology, data science, social systems and design, because good ideas often come from the edges between subjects.</p></div>
      <div className="why-cell reveal" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>03</span>
      <h3>Research-Informed Teaching</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>What we teach is grounded in current research and in work that has been checked in the field. We teach what the evidence supports and what practitioners say works.</p></div>
      <div className="why-cell reveal reveal-delay-1" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>04</span>
      <h3>Future-Facing Relevance</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>We update our curricula as AI, ecological science and innovation practice change.</p></div>
      <div className="why-cell reveal" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>05</span>
      <h3>Sustainability-Focused Capability</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>Ecological responsibility runs through every programme. The skills are meant for systems that restore more than they use up.</p></div>
      <div className="why-cell reveal reveal-delay-1" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>06</span>
      <h3>African Excellence, Global Standard</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>Our programmes come from an African tradition of serious scholarship and are built to standards that hold anywhere.</p></div></div></div></section>
      <section className="sec sec-line" id="prog-cta" aria-labelledby="ctaHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(07)</span>{' '}
      <span className="name">Start Your Engagement</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="ctaHeading">Ready to build{' '}
      <em>real capability?</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">You might be ready to apply, looking for a partner or facing a specific challenge as a team. In each case, the best place to start is a conversation.</p></div>
      <div className="prog-grid"><div className="prog-cell reveal"><span className="num">For Individuals</span>
      <h3>Request a Programme Deck</h3>
      <p>Get the full curriculum, format, outcomes and pricing for any Rankine programme. We'll send it to you within 48 hours of your request.</p>
      <div className="prog-outcomes" style={{ marginTop: "auto" }}><a href="mailto:admin@rankineinnovationlab.com" className="text-link">Request now{' '}
      <span>→</span></a></div></div>
      <div className="prog-cell reveal reveal-delay-1"><span className="num">For Organisations</span>
      <h3>Discuss a Custom Training</h3>
      <p>If a standard programme doesn't fit your organisation, we can design one that does. Tell us the challenge and we'll propose something built around it.</p>
      <div className="prog-outcomes" style={{ marginTop: "auto" }}><a href="mailto:admin@rankineinnovationlab.com" className="text-link">Start a conversation{' '}
      <span>→</span></a></div></div>
      <div className="prog-cell reveal reveal-delay-2"><span className="num">For Future Cohorts</span>
      <h3>Join a Future Cohort</h3>
      <p>Register your interest in an upcoming group programme. We'll tell you when applications open in your area: AI, sustainability, agriculture or cross-disciplinary innovation.</p>
      <div className="prog-outcomes" style={{ marginTop: "auto" }}><a href="mailto:admin@rankineinnovationlab.com" className="text-link">Register interest{' '}
      <span>→</span></a></div></div></div></div></section>
      <section className="cta" id="programme-pathways" aria-labelledby="programmePathwaysHeading"><div className="wrap"><h2 className="cta-title reveal" id="programmePathwaysHeading" style={{ fontSize: "clamp(2rem,4.5vw,3.8rem)" }}>Programme pathways and{' '}
      <em>supporting knowledge</em></h2>
      <p className="cta-sub reveal reveal-delay-1">Reading and partnership options to go with a programme and help the results last.</p>
      <div className="cta-actions reveal reveal-delay-2"><Link href="/knowledge-hub" className="btn-solid">Knowledge Hub</Link>{' '}
      <Link href="/partnership" className="btn-outline">Partnership Pathways</Link></div></div></section>
    </>
  );
}

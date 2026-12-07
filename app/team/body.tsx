import Link from 'next/link';

export default function TeamBody() {
  return (
    <>
      <section className="hero" aria-labelledby="heroHeading"><div className="wrap"><div className="hero-meta"><span className="mono">Home — Team</span>{' '}
      <span className="mono" style={{ textAlign: "center" }}>The People Behind the Lab</span>{' '}
      <span className="mono">Founders · Leads · Associates</span></div>
      <div className="hero-title-block"><h1 className="hero-headline hero-headline--page" id="heroHeading">The people shaping Rankine{' '}
      <em>Innovation Lab</em></h1>
      <div className="hero-below"><div className="hero-links"><a className="text-link" href="#pi-profiles">Meet the founders{' '}
      <span>↓</span></a>{' '}
      <a className="text-link" href="#pi-team">Extended team{' '}
      <span>↓</span></a></div>
      <p className="hero-lede">Rankine is defined by the researchers, innovators, and systems thinkers who guide its intellectual direction — individuals who bring rigour, originality, and a commitment to applied progress across artificial intelligence, sustainability, and the environmental sciences.</p></div></div></div>
      <div className="names-band" aria-label="Our team"><div className="wrap"><div className="names-grid"><div className="name-cell"><div className="r">Co-Founder &amp; Chief Science Officer</div>
      <div className="n">Ridwan Taiwo PhD</div></div>
      <div className="name-cell"><div className="r">Co-Founder &amp; Technical Lead</div>
      <div className="n">Adesola Habeeb Adegoke</div></div>
      <div className="name-cell"><div className="r">CTO</div>
      <div className="n">Nathaniel Olaniyan</div></div>
      <div className="name-cell"><div className="r">COO</div>
      <div className="n">Olanrewaju Akande</div></div></div></div></div></section>
      <section className="sec sec-line" id="pi-intro" aria-labelledby="introHeading"><div className="wrap"><div className="about-grid"><div className="about-side"><div className="sec-tag reveal"><span className="idx">(01)</span>{' '}
      <span className="name" id="introHeading">Guided By</span></div></div>
      <div><p className="about-lede reveal">"The problems that matter most do not belong to any single discipline —{' '}
      <em>and neither do the people best positioned to address them."</em></p>
      <p className="reveal reveal-delay-1" style={{ fontSize: "0.97rem", lineHeight: "1.78", color: "var(--ink-soft)", maxWidth: "68ch", marginBottom: "clamp(2rem,4vw,3rem)" }}>Rankine Innovation Lab is built by a multidisciplinary team of founders, researchers, collaborators, and applied practitioners. Our members work across artificial intelligence, environmental systems, sustainability design, and practical research translation. The lab's character — rigorous, applied, interdisciplinary, and African-rooted — comes from how this broader team works together.</p>
      <div className="why-grid"><div className="why-cell reveal"><span className="num">D.01</span>
      <h2>Artificial Intelligence</h2>
      <p>Applied machine learning, intelligent systems design, and the responsible deployment of AI in scientific and institutional contexts.</p></div>
      <div className="why-cell reveal reveal-delay-1"><span className="num">D.02</span>
      <h2>Sustainability Science</h2>
      <p>Circular systems thinking, ecological accounting, and the design of economies and organisations that regenerate rather than extract.</p></div>
      <div className="why-cell reveal"><span className="num">D.03</span>
      <h2>Environmental Systems</h2>
      <p>Remote sensing, environmental modelling, and the integration of ecological intelligence into decision-making at scale.</p></div>
      <div className="why-cell reveal reveal-delay-1"><span className="num">D.04</span>
      <h2>Applied Innovation</h2>
      <p>Innovation methodology, knowledge translation, and the building of systems that convert research into capability and change.</p></div></div></div></div></div></section>
      <section className="sec sec-line" id="pi-profiles" aria-labelledby="profilesHeading"><div className="wrap"><div className="sec-head"><div className="sec-tag reveal"><span className="idx">(02)</span>{' '}
      <span className="name">The Founders</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="profilesHeading">A team for{' '}
      <em>applied innovation</em></h2></div>
      <article className="profile" aria-labelledby="tr-name"><div className="profile-portrait reveal"><img src="/Images/New-Ridwan.jpg" alt="Portrait of Ridwan Taiwo, Co-Founder of Rankine Innovation Lab" />
      <div className="cap"><span className="mono">Pioneer 01</span>{' '}
      <span className="mono">Co-Founder · Co-Director</span></div></div>
      <div><h3 className="profile-name reveal" id="tr-name">Ridwan{' '}
      <em>Taiwo PhD</em></h3>
      <div className="profile-role reveal">Co-Founder · Co-Director · Rankine Innovation Lab</div>
      <blockquote className="profile-quote reveal reveal-delay-1">"Intelligence is only as valuable as the clarity with which it can be communicated and the precision with which it can be acted upon."</blockquote>
      <div className="profile-bio reveal reveal-delay-1"><p>Ridwan Taiwo (PhD) is a co-founder and co-director of Rankine Innovation Lab, where he shapes the intellectual and strategic direction of the lab's work at the intersection of applied artificial intelligence and sustainable development. His contribution to Rankine is rooted in a conviction that the most consequential applications of AI are not in autonomous systems operating at vast scale — but in the quiet, rigorous work of giving researchers, practitioners, and institutions better tools for understanding and acting on complex problems.</p>
      <p>His approach is fundamentally applied and integrative: committed to frameworks that hold up in real contexts, tools that practitioners can use without specialist AI training, and research that is designed from the outset for translation and deployment rather than isolated publication. Ridwan's thinking at Rankine draws from systems design, applied machine learning, and the philosophy of scientific practice — oriented always toward what it means for knowledge to be genuinely useful rather than merely technically correct.</p></div>
      <div className="profile-label reveal">Areas of Focus</div>
      <div className="profile-tags reveal"><span>Applied AI</span>{' '}
      <span>Systems Design</span>{' '}
      <span>Innovation Strategy</span>{' '}
      <span>Knowledge Translation</span>{' '}
      <span>Research Practice</span>{' '}
      <span>Sustainability Intelligence</span></div>
      <div className="profile-label reveal">Working Principles</div>
      <ul className="profile-principles reveal"><li>Intelligent systems should reduce complexity for the people who depend on them — not increase it.</li>
      <li>Research that cannot be translated into a usable tool or a teachable framework has not yet finished its work.</li>
      <li>African intellectual excellence is not a regional qualifier — it is a globally relevant way of building.</li></ul>
      <div className="profile-actions reveal"><a href="#pi-cta" className="text-link">Collaborate with Ridwan{' '}
      <span>→</span></a>{' '}
      <a href="mailto:ridwan@rankineinnovationlab.com" className="text-link">Get in touch{' '}
      <span>→</span></a></div></div></article>
      <article className="profile" aria-labelledby="aa-name"><div className="profile-portrait reveal"><img src="/Images/adesola.jpg" alt="Portrait of Adesola Habeeb Adegoke, Co-Founder and Co-Director of Rankine Innovation Lab" />
      <div className="cap"><span className="mono">Pioneer 02</span>{' '}
      <span className="mono">Co-Founder · Co-Director</span></div></div>
      <div><h3 className="profile-name reveal" id="aa-name">Adesola Habeeb{' '}
      <em>Adegoke</em></h3>
      <div className="profile-role reveal">Co-Founder · Co-Director · Rankine Innovation Lab</div>
      <blockquote className="profile-quote reveal reveal-delay-1">"Institutional research is strongest where intelligent systems, infrastructure, and biological innovation are designed to work together."</blockquote>
      <div className="profile-bio reveal reveal-delay-1"><p>Adesola Habeeb Adegoke serves as Co-Founder and Co-Director of Rankine Innovation Lab, where he leads research at the intersection of artificial intelligence, sustainable infrastructure, and biotechnology (biogeotechnics). His work advances an applied research agenda focused on building robust frameworks that connect scientific insight to institutional decision-making and real-world implementation.</p>
      <p>At Rankine, his leadership combines systems-oriented scientific thinking with translational discipline, ensuring that research outputs are methodologically rigorous, operationally relevant, and suited to complex environments. He focuses on developing integrated models and programmes that strengthen long-term capability across infrastructure resilience, intelligent systems, and biotechnology-enabled sustainability.</p></div>
      <div className="profile-label reveal">Areas of Focus</div>
      <div className="profile-tags reveal"><span>Artificial Intelligence</span>{' '}
      <span>Sustainable Infrastructure</span>{' '}
      <span>Biotechnology</span>{' '}
      <span>Biogeotechnics</span>{' '}
      <span>Research Leadership</span>{' '}
      <span>Translational Systems</span></div>
      <div className="profile-label reveal">Working Principles</div>
      <ul className="profile-principles reveal"><li>Strong research programmes are built to guide real institutional choices, not just produce isolated findings.</li>
      <li>AI, sustainable infrastructure, and biogeotechnics deliver the greatest value when designed as one integrated system.</li>
      <li>Scientific rigour matters most when it translates into durable capability across organisations and communities.</li></ul>
      <div className="profile-actions reveal"><a href="#pi-cta" className="text-link">Collaborate with Habeeb{' '}
      <span>→</span></a>{' '}
      <a href="mailto:habeeb.adegoke@rankineinnovationlab.com" className="text-link">Get in touch{' '}
      <span>→</span></a></div></div></article></div></section>
      <section className="sec sec-dark" id="pi-expertise" aria-labelledby="expHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(03)</span>{' '}
      <span className="name">Collective Expertise</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="expHeading">Six domains.{' '}
      <em>One coherent vision.</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">The expertise clusters at Rankine reflect the domains where the founders' combined capabilities are strongest — and where the most consequential applied work is currently happening. These are not silos; they are overlapping fields that the lab treats as a single integrated inquiry.</p></div>
      <div className="why-grid" style={{ borderColor: "var(--line-dark)" }}><div className="why-cell reveal" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>E.01</span>
      <h3>Intelligent Systems</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>Applied machine learning, AI systems design, model interpretability, and the principled deployment of intelligent tools in real scientific and institutional practice. Core strengths: applied ML, systems design, explainability.</p></div>
      <div className="why-cell reveal reveal-delay-1" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>E.02</span>
      <h2>Sustainability Science</h2>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>Circular economy design, ecological accounting, life-cycle analysis, and the translation of sustainability theory into operational frameworks for organisations and systems. Core strengths: circular design, LCA, strategy.</p></div>
      <div className="why-cell reveal" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>E.03</span>
      <h3>Environmental Resilience</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>Remote sensing, environmental data systems, climate modelling, and the integration of ecological intelligence into governance and institutional decision frameworks. Core strengths: remote sensing, modelling, governance.</p></div>
      <div className="why-cell reveal reveal-delay-1" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>E.04</span>
      <h3>Smart Agriculture</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>Precision agronomy, IoT sensing, satellite data for crop monitoring, and data-driven farming systems designed to function within real resource constraints. Core strengths: precision agriculture, IoT &amp; sensing, food systems.</p></div>
      <div className="why-cell reveal" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>E.05</span>
      <h3>Applied Research</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>Research methodology, pilot study design, evidence validation, and the construction of applied research programmes that produce usable outcomes rather than isolated publications. Core strengths: methodology, pilot design, validation.</p></div>
      <div className="why-cell reveal reveal-delay-1" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>E.06</span>
      <h3>Knowledge Translation</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>The architecture of accessible scientific communication — frameworks, explainers, curriculum design, and the pedagogical systems that make complex knowledge genuinely usable for non-specialist decision-makers. Core strengths: curriculum, framework development, communication.</p></div></div></div></section>
      <section className="sec sec-line" id="pi-team" aria-labelledby="teamHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(04)</span>{' '}
      <span className="name">The Full Team</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="teamHeading">Every role.{' '}
      <em>One direction.</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">Rankine operates through a team of founders, technology leaders, and research specialists whose expertise spans clinical science, technology systems, and applied knowledge delivery.</p></div>
      <div className="team-sub reveal">Technology &amp; Operations</div>
      <div className="team-grid"><article className="team-card reveal" aria-label="Nathaniel Olaniyan, Chief Technology Officer"><div className="team-card-head"><div className="team-avatar"><img src="/Images/Nathaniel.jpg" alt="Nathaniel Olaniyan" /></div>
      <div><span className="role">Chief Technology Officer</span>
      <h3>Nathaniel Olaniyan</h3></div></div>
      <p>Nathaniel leads Rankine's technology architecture and digital infrastructure. A product designer, he brings a rare combination of scientific literacy and systems-level design thinking to the lab's platforms and tools.</p>
      <div className="profile-tags"><span>Product Design</span>{' '}
      <span>Technology Systems</span>{' '}
      <span>Digital Infrastructure</span>{' '}
      <span>UX &amp; Interface</span></div></article>
      <article className="team-card reveal reveal-delay-1" aria-label="Olanrewaju Akande, Chief Operating Officer"><div className="team-card-head"><div className="team-avatar"><img src="/Images/Olanrewaju.png" alt="Olanrewaju Akande" /></div>
      <div><span className="role">Chief Operating Officer</span>
      <h3>Olanrewaju Akande</h3></div></div>
      <p>Olanrewaju leads operations, commercial partnerships, and market expansion at Rankine. With active focus on business development across West Africa and South Asia, he manages the lab's investor relations and regulatory strategy — translating Rankine's research mission into durable commercial ground.</p>
      <div className="profile-tags"><span>Operations</span>{' '}
      <span>Business Development</span>{' '}
      <span>Investor Relations</span>{' '}
      <span>Regulatory Strategy</span></div></article></div>
      <div className="team-sub reveal">Research Associates</div>
      <div className="team-grid"><article className="team-card reveal" aria-label="Hafsat Alabere, Research Associate"><div className="team-card-head"><div className="team-avatar"><img src="/Images/alabere-hafsat.jpg" alt="Hafsat Alabere" /></div>
      <div><span className="role">Research Associate · Biomedical &amp; Cross-Disciplinary</span>
      <h3>Hafsat Alabere</h3></div></div>
      <p>A biomedical scientist and microbiologist currently completing her PhD at West Virginia University School of Medicine. Hafsat contributes to the lab's biomedical and cross-disciplinary innovation agenda, working at the intersection of microbiology, infectious disease, and AI-applied research.</p>
      <div className="profile-tags"><span>Microbiology</span>{' '}
      <span>Biomedical Science</span>{' '}
      <span>Infectious Disease</span>{' '}
      <span>AI-Applied Research</span></div></article>
      <article className="team-card reveal reveal-delay-1" aria-label="Olatunji Ameenat, Clinical Research Fellow"><div className="team-card-head"><div className="team-avatar" aria-hidden="true"><svg viewBox="0 0 72 72" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="sil-grad-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#C98F55" stopOpacity="0.35" />
      <stop offset="100%" stopColor="#8B4A28" stopOpacity="0.55" /></linearGradient></defs>
      <ellipse cx="36" cy="26" rx="13" ry="15" fill="url(#sil-grad-a)" />
      <path d="M8 72 Q8 50 22 46 Q28 44 36 44 Q44 44 50 46 Q64 50 64 72Z" fill="url(#sil-grad-a)" />
      <circle cx="36" cy="26" r="2.5" fill="#8B4A28" opacity="0.6" /></svg></div>
      <div><span className="role">Clinical Research Fellow</span>
      <h3>Olatunji Ameenat</h3></div></div>
      <p>A Registered Nurse with over three years of hands-on clinical experience, Ameenat holds a Diploma in Nursing from Osun State School of Nursing and a BSc (Hons) in International Nursing from the University of Suffolk, UK. She bridges frontline clinical practice with Rankine's health-oriented research.</p>
      <div className="profile-tags"><span>Clinical Practice</span>{' '}
      <span>Health Research</span>{' '}
      <span>International Nursing</span>{' '}
      <span>Evidence-Based Care</span></div></article>
      <article className="team-card reveal" aria-label="Jimoh Damilola, Research and Teaching Associate"><div className="team-card-head"><div className="team-avatar" aria-hidden="true"><svg viewBox="0 0 72 72" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="sil-grad-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8e9e78" stopOpacity="0.4" />
      <stop offset="100%" stopColor="#687558" stopOpacity="0.6" /></linearGradient></defs>
      <ellipse cx="36" cy="26" rx="13" ry="15" fill="url(#sil-grad-b)" />
      <path d="M8 72 Q8 50 22 46 Q28 44 36 44 Q44 44 50 46 Q64 50 64 72Z" fill="url(#sil-grad-b)" />
      <circle cx="36" cy="26" r="2.5" fill="#687558" opacity="0.7" /></svg></div>
      <div><span className="role">Research &amp; Teaching Associate</span>
      <h3>Jimoh Damilola</h3></div></div>
      <p>With a background in Anatomy and experience as a trained tutor, Damilola contributes across Rankine's research and education functions. Her dual grounding in life sciences and knowledge delivery makes her central to the lab's mission of translating research into teachable, actionable insight.</p>
      <div className="profile-tags"><span>Anatomy</span>{' '}
      <span>Knowledge Translation</span>{' '}
      <span>Teaching &amp; Pedagogy</span>{' '}
      <span>Life Sciences</span></div></article></div></div></section>
      <section className="sec" id="pi-cta" aria-labelledby="ctaHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(05)</span>{' '}
      <span className="name">Work With the Lab</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="ctaHeading">Serious work begins with{' '}
      <em>the right people</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">If you are a researcher, institution, organisation, or funder who believes in the same vision of applied, translational, sustainability-oriented innovation — there is a place for you in the Rankine ecosystem.</p></div>
      <div className="why-grid"><div className="why-cell reveal"><span className="num">Research</span>
      <h3>Research Collaboration</h3>
      <p>Joint inquiries, co-authorship, pilot studies, and applied research partnerships across AI, sustainability, smart agriculture, and environmental intelligence.</p>
      <a href="mailto:admin@rankineinnovationlab.com" className="text-link" style={{ marginTop: "1rem" }}>Start a conversation{' '}
      <span>→</span></a></div>
      <div className="why-cell reveal reveal-delay-1"><span className="num">Speaking</span>
      <h3>Speaking &amp; Keynotes</h3>
      <p>The Rankine founders speak on applied AI, sustainable innovation, knowledge translation, and the future of interdisciplinary research practice. Available for conferences, institutional events, and public programmes.</p>
      <a href="mailto:admin@rankineinnovationlab.com" className="text-link" style={{ marginTop: "1rem" }}>Book a speaker{' '}
      <span>→</span></a></div>
      <div className="why-cell reveal"><span className="num">Partnerships</span>
      <h3>Institutional Partnerships</h3>
      <p>Long-term embedded collaboration for institutions seeking to build genuine applied innovation capability — co-designed programmes, shared research infrastructure, and organisational capacity development.</p>
      <a href="mailto:admin@rankineinnovationlab.com" className="text-link" style={{ marginTop: "1rem" }}>Explore partnerships{' '}
      <span>→</span></a></div>
      <div className="why-cell reveal reveal-delay-1"><span className="num">Fellows &amp; Advisors</span>
      <h3>Join the Inner Circle</h3>
      <p>If you are a researcher, practitioner, or institutional leader who shares Rankine's values and wants to contribute to its growing intellectual community — as a fellow, advisor, or visiting contributor — we want to hear from you.</p>
      <a href="mailto:admin@rankineinnovationlab.com" className="text-link" style={{ marginTop: "1rem" }}>Express interest{' '}
      <span>→</span></a></div></div>
      <div className="band reveal"><div><span className="k">Begin the Conversation</span>
      <h3>Ready to build something that{' '}
      <em>lasts?</em></h3></div>
      <div className="band-actions"><a href="mailto:admin@rankineinnovationlab.com" className="btn-solid">Contact Rankine</a>{' '}
      <Link href="/programmes" className="btn-outline">View Programmes</Link></div></div></div></section>
    </>
  );
}

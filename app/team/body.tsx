import Link from 'next/link';

export default function TeamBody() {
  return (
    <>
      <section className="hero" aria-labelledby="heroHeading"><div className="wrap"><div className="hero-meta"><span className="mono">Home / Team</span>{' '}
      <span className="mono" style={{ textAlign: "center" }}>The people behind the lab</span>{' '}
      <span className="mono">Founders · Leads · Associates</span></div>
      <div className="hero-title-block"><h1 className="hero-headline hero-headline--page" id="heroHeading">The people shaping Rankine{' '}
      <em>Innovation Lab</em></h1>
      <div className="hero-below"><div className="hero-links"><a className="text-link" href="#pi-profiles">Meet the founders{' '}
      <span>↓</span></a>{' '}
      <a className="text-link" href="#pi-team">Extended team{' '}
      <span>↓</span></a></div>
      <p className="hero-lede">Rankine is led by researchers, innovators and systems thinkers who work on applied problems in artificial intelligence, sustainability and the environmental sciences.</p></div></div></div>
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
      <div><p className="about-lede reveal">"The problems that matter most do not belong to any single discipline,{' '} <em>and neither do the people best placed to work on them."</em></p>
      <p className="reveal reveal-delay-1" style={{ fontSize: "0.97rem", lineHeight: "1.78", color: "var(--ink-soft)", maxWidth: "68ch", marginBottom: "clamp(2rem,4vw,3rem)" }}>Our founders, researchers, collaborators and practitioners come from different fields. They work on artificial intelligence, environmental systems, sustainable design and turning research into practice. The lab is rigorous, applied and rooted in Africa because of how this wider team works together.</p>
      <div className="why-grid"><div className="why-cell reveal"><span className="num">D.01</span>
      <h2>Artificial Intelligence</h2>
      <p>Applied machine learning, intelligent systems design, and responsible use of AI in science and institutions.</p></div>
      <div className="why-cell reveal reveal-delay-1"><span className="num">D.02</span>
      <h2>Sustainability Science</h2>
      <p>Circular systems, ecological accounting, and the design of economies and organisations that restore more than they take.</p></div>
      <div className="why-cell reveal"><span className="num">D.03</span>
      <h2>Environmental Systems</h2>
      <p>Remote sensing, environmental modelling and using ecological information in large-scale decisions.</p></div>
      <div className="why-cell reveal reveal-delay-1"><span className="num">D.04</span>
      <h2>Applied Innovation</h2>
      <p>Innovation methods, knowledge translation and turning research into skills and change.</p></div></div></div></div></div></section>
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
      <div className="profile-bio reveal reveal-delay-1"><p>Ridwan Taiwo (PhD) is a co-founder and co-director of Rankine Innovation Lab. He leads the lab's thinking and strategy where applied artificial intelligence meets sustainable development. He believes AI matters most when it gives researchers, practitioners and institutions better tools for understanding complex problems and acting on them, more than in autonomous systems running at vast scale.</p>
      <p>His approach is applied. He wants frameworks that hold up in real settings, tools that practitioners can use without specialist AI training, and research that is designed from the start to be used. His work at Rankine draws on systems design, applied machine learning and the philosophy of science, and he keeps asking whether a piece of knowledge is useful as well as correct.</p></div>
      <div className="profile-label reveal">Areas of Focus</div>
      <div className="profile-tags reveal"><span>Applied AI</span>{' '}
      <span>Systems Design</span>{' '}
      <span>Innovation Strategy</span>{' '}
      <span>Knowledge Translation</span>{' '}
      <span>Research Practice</span>{' '}
      <span>Sustainability Intelligence</span></div>
      <div className="profile-label reveal">Working Principles</div>
      <ul className="profile-principles reveal"><li>Intelligent systems should make things simpler for the people who depend on them.</li>
      <li>Research isn't finished until someone can use it as a tool or teach it as a framework.</li>
      <li>African intellectual excellence is relevant to the whole world.</li></ul>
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
      <div className="profile-bio reveal reveal-delay-1"><p>Adesola Habeeb Adegoke is a co-founder and co-director of Rankine Innovation Lab. He leads research that connects artificial intelligence, sustainable infrastructure and biotechnology, particularly biogeotechnics. His work builds frameworks that help institutions use scientific findings in real decisions and projects.</p>
      <p>At Rankine he combines systems thinking with attention to how research gets used, so that results are rigorous and practical in complex settings. He develops integrated models and programmes that build long-term capability in infrastructure resilience, intelligent systems and sustainability through biotechnology.</p></div>
      <div className="profile-label reveal">Areas of Focus</div>
      <div className="profile-tags reveal"><span>Artificial Intelligence</span>{' '}
      <span>Sustainable Infrastructure</span>{' '}
      <span>Biotechnology</span>{' '}
      <span>Biogeotechnics</span>{' '}
      <span>Research Leadership</span>{' '}
      <span>Translational Systems</span></div>
      <div className="profile-label reveal">Working Principles</div>
      <ul className="profile-principles reveal"><li>Strong research programmes should guide real choices in institutions as well as produce findings.</li>
      <li>AI, sustainable infrastructure and biogeotechnics are most useful when they are designed as one system.</li>
      <li>Scientific rigour matters most when organisations and communities gain skills that last.</li></ul>
      <div className="profile-actions reveal"><a href="#pi-cta" className="text-link">Collaborate with Habeeb{' '}
      <span>→</span></a>{' '}
      <a href="mailto:habeeb.adegoke@rankineinnovationlab.com" className="text-link">Get in touch{' '}
      <span>→</span></a></div></div></article></div></section>
      <section className="sec sec-dark" id="pi-expertise" aria-labelledby="expHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(03)</span>{' '}
      <span className="name">Collective Expertise</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="expHeading">Six areas of{' '} <em>expertise</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">These are the areas where our founders are strongest and where most of our applied work is happening. They overlap, and many projects draw on several of them.</p></div>
      <div className="why-grid" style={{ borderColor: "var(--line-dark)" }}><div className="why-cell reveal" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>E.01</span>
      <h3>Intelligent Systems</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>Applied machine learning, AI systems design, model interpretability and responsible use of AI in science and institutions. Core strengths: applied ML, systems design, explainability.</p></div>
      <div className="why-cell reveal reveal-delay-1" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>E.02</span>
      <h2>Sustainability Science</h2>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>Circular economy design, ecological accounting, life-cycle analysis and turning sustainability theory into working frameworks. Core strengths: circular design, LCA, strategy.</p></div>
      <div className="why-cell reveal" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>E.03</span>
      <h3>Environmental Resilience</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>Remote sensing, environmental data systems, climate modelling and using ecological information in governance and institutional decisions. Core strengths: remote sensing, modelling, governance.</p></div>
      <div className="why-cell reveal reveal-delay-1" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>E.04</span>
      <h3>Smart Agriculture</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>Precision agronomy, IoT sensing, satellite crop monitoring and data-based farming systems that work within real resource limits. Core strengths: precision agriculture, IoT &amp; sensing, food systems.</p></div>
      <div className="why-cell reveal" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>E.05</span>
      <h3>Applied Research</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>Research methodology, pilot study design, evidence validation and applied research programmes that lead to something people can use. Core strengths: methodology, pilot design, validation.</p></div>
      <div className="why-cell reveal reveal-delay-1" style={{ borderColor: "var(--line-dark)" }}><span className="num" style={{ color: "var(--copper-lt)" }}>E.06</span>
      <h3>Knowledge Translation</h3>
      <p style={{ color: "var(--paper-on-dark-soft)" }}>Clear scientific communication, including frameworks, explainers and curricula that help non-specialists use complex knowledge to make decisions. Core strengths: curriculum, framework development, communication.</p></div></div></div></section>
      <section className="sec sec-line" id="pi-team" aria-labelledby="teamHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(04)</span>{' '}
      <span className="name">The Full Team</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="teamHeading">Every role.{' '}
      <em>One direction.</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">Rankine is run by founders, technology leaders and research specialists with experience in clinical science, technology and education.</p></div>
      <div className="team-sub reveal">Technology &amp; Operations</div>
      <div className="team-grid"><article className="team-card reveal" aria-label="Nathaniel Olaniyan, Chief Technology Officer"><div className="team-card-head"><div className="team-avatar"><img src="/Images/Nathaniel.jpg" alt="Nathaniel Olaniyan" /></div>
      <div><span className="role">Chief Technology Officer</span>
      <h3>Nathaniel Olaniyan</h3></div></div>
      <p>Nathaniel leads Rankine's technology architecture and digital infrastructure. He is a product designer who combines scientific literacy with systems-level design in the lab's platforms and tools.</p>
      <div className="profile-tags"><span>Product Design</span>{' '}
      <span>Technology Systems</span>{' '}
      <span>Digital Infrastructure</span>{' '}
      <span>UX &amp; Interface</span></div></article>
      <article className="team-card reveal reveal-delay-1" aria-label="Olanrewaju Akande, Chief Operating Officer"><div className="team-card-head"><div className="team-avatar"><img src="/Images/Olanrewaju.png" alt="Olanrewaju Akande" /></div>
      <div><span className="role">Chief Operating Officer</span>
      <h3>Olanrewaju Akande</h3></div></div>
      <p>Olanrewaju leads operations, commercial partnerships and market expansion at Rankine. He works on business development across West Africa and South Asia, and manages the lab's investor relations and regulatory strategy.</p>
      <div className="profile-tags"><span>Operations</span>{' '}
      <span>Business Development</span>{' '}
      <span>Investor Relations</span>{' '}
      <span>Regulatory Strategy</span></div></article></div>
      <div className="team-sub reveal">Research Associates</div>
      <div className="team-grid"><article className="team-card reveal" aria-label="Hafsat Alabere, Research Associate"><div className="team-card-head"><div className="team-avatar"><img src="/Images/alabere-hafsat.jpg" alt="Hafsat Alabere" /></div>
      <div><span className="role">Research Associate · Biomedical &amp; Cross-Disciplinary</span>
      <h3>Hafsat Alabere</h3></div></div>
      <p>A biomedical scientist and microbiologist completing her PhD at West Virginia University School of Medicine. Hafsat contributes to the lab's biomedical and cross-disciplinary research in microbiology, infectious disease and applied AI.</p>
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
      <p>A Registered Nurse with over three years of clinical experience, Ameenat holds a Diploma in Nursing from Osun State School of Nursing and a BSc (Hons) in International Nursing from the University of Suffolk, UK. She connects frontline clinical practice with Rankine's health research.</p>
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
      <p>Damilola has a background in Anatomy and experience as a trained tutor, and contributes to both research and education at Rankine. She helps turn the lab's research into something that can be taught and used.</p>
      <div className="profile-tags"><span>Anatomy</span>{' '}
      <span>Knowledge Translation</span>{' '}
      <span>Teaching &amp; Pedagogy</span>{' '}
      <span>Life Sciences</span></div></article></div></div></section>
      <section className="sec" id="pi-cta" aria-labelledby="ctaHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(05)</span>{' '}
      <span className="name">Work With the Lab</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="ctaHeading">Serious work begins with{' '}
      <em>the right people</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">If you are a researcher, institution, organisation or funder who cares about applied, sustainable innovation, there is a place for you at Rankine.</p></div>
      <div className="why-grid"><div className="why-cell reveal"><span className="num">Research</span>
      <h3>Research Collaboration</h3>
      <p>Joint projects, co-authorship, pilot studies and applied research partnerships in AI, sustainability, smart agriculture and the environment.</p>
      <a href="mailto:admin@rankineinnovationlab.com" className="text-link" style={{ marginTop: "1rem" }}>Start a conversation{' '}
      <span>→</span></a></div>
      <div className="why-cell reveal reveal-delay-1"><span className="num">Speaking</span>
      <h3>Speaking &amp; Keynotes</h3>
      <p>Our founders speak on applied AI, sustainable innovation, knowledge translation and working across disciplines. They are available for conferences, institutional events and public programmes.</p>
      <a href="mailto:admin@rankineinnovationlab.com" className="text-link" style={{ marginTop: "1rem" }}>Book a speaker{' '}
      <span>→</span></a></div>
      <div className="why-cell reveal"><span className="num">Partnerships</span>
      <h3>Institutional Partnerships</h3>
      <p>Long-term embedded work for institutions that want to build their own applied innovation skills, through co-designed programmes, shared research infrastructure and staff development.</p>
      <a href="mailto:admin@rankineinnovationlab.com" className="text-link" style={{ marginTop: "1rem" }}>Explore partnerships{' '}
      <span>→</span></a></div>
      <div className="why-cell reveal reveal-delay-1"><span className="num">Fellows &amp; Advisors</span>
      <h3>Join the Inner Circle</h3>
      <p>If you are a researcher, practitioner or institutional leader who shares our values and would like to contribute as a fellow, advisor or visiting contributor, we want to hear from you.</p>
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

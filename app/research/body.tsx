import Link from 'next/link';

export default function ResearchBody() {
  return (
    <>
      <section className="hero" aria-labelledby="pageTitle"><div className="wrap"><div className="hero-meta"><span className="mono">Home / Research &amp; Projects</span>{' '}
      <span className="mono" style={{ textAlign: "center" }}>Projects · Publications · Films</span>{' '}
      <span className="mono">AquaPulse · FloodSight · MycoLoop</span></div>
      <div className="hero-title-block"><h1 className="hero-headline hero-headline--page" id="pageTitle">Applied science,{' '}
      <em>put to use</em></h1>
      <div className="hero-below"><div className="hero-links"><Link className="text-link" href="/aquapulse">Open AquaPulse{' '}
      <span>→</span></Link>{' '}
      <Link className="text-link" href="/floodsight">Open FloodSight{' '}
      <span>→</span></Link>{' '}
      <Link className="text-link" href="/mycoloop">Open MycoLoop{' '}
      <span>→</span></Link>{' '}
      <a className="text-link" href="#featured-research">Read the research{' '}
      <span>↓</span></a></div>
      <p className="hero-lede">We do original research and applied projects on intelligent systems, sustainable infrastructure and environmental resilience, and we design them to be put to use.</p></div></div></div>
      <div className="chip-band"><div className="wrap"><div className="chip-band-inner"><span>Applied AI</span>{' '}
      <span>Water Intelligence</span>{' '}
      <span>Sustainable Materials</span>{' '}
      <span>Resilient Infrastructure</span>{' '}
      <span>Environmental Systems</span></div></div></div></section>
      <section className="sec sec-line" id="concepts" aria-labelledby="conceptsHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(01)</span>{' '}
      <span className="name">Projects</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="conceptsHeading">Our{' '}
      <em>projects</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">Each project starts from a problem communities already face. Open one to see how it works and where it stands.</p></div>
      <div className="index-list"><Link className="index-row concept-row reveal" id="aquapulse" href="/aquapulse"><span className="num">01</span>
      <h3 className="row-title">AquaPulse →</h3>
      <div className="concept-detail"><span className="k">Domain</span>
      <span className="v">Water networks and leak detection.</span>{' '}
      <span className="k">Problem</span>
      <span className="v">Leaks in buried pipes are hard to find, and water is lost until they are.</span>{' '}
      <span className="k">Approach</span>
      <span className="v">A clamp-on sensor that combines sound, soil moisture and onboard AI.</span>{' '}
      <span className="k">Stage</span>
      <span className="v">Leak model tested on recordings. Hardware in development.</span></div></Link>
      <Link className="index-row concept-row reveal" href="/floodsight"><span className="num">02</span>
      <h3 className="row-title">FloodSight →</h3>
      <div className="concept-detail"><span className="k">Domain</span>
      <span className="v">Flood risk and early warning.</span>{' '}
      <span className="k">Problem</span>
      <span className="v">Communities face recurring flooding with limited early warning.</span>{' '}
      <span className="k">Approach</span>
      <span className="v">A flood risk map of 15 Lagos local government areas, combined with recent and forecast rain.</span>{' '}
      <span className="k">Stage</span>
      <span className="v">Online pilot in Lagos.</span></div></Link>
      <Link className="index-row concept-row reveal" href="/mycoloop"><span className="num">03</span>
      <h3 className="row-title">MycoLoop →</h3>
      <div className="concept-detail"><span className="k">Domain</span>
      <span className="v">Circular agriculture and bio-based materials.</span>{' '}
      <span className="k">Problem</span>
      <span className="v">Crop residue is widely burned, wasting value and polluting the air.</span>{' '}
      <span className="k">Approach</span>
      <span className="v">Mycelium units that turn residue into mushrooms, packaging, and compost.</span>{' '}
      <span className="k">Stage</span>
      <span className="v">Laboratory validation (TRL 4).</span></div></Link></div></div></section>
      <section className="sec sec-line" id="completed-projects" aria-labelledby="completedHeading"><div className="wrap"><div className="sec-head"><div className="sec-tag reveal"><span className="idx">(02)</span>{' '}
      <span className="name">Portfolio</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="completedHeading">Completed{' '}
      <em>projects</em></h2></div>
      <div className="proj-grid"><a className="proj-cell reveal" href="https://ira.lib.polyu.edu.hk/bitstream/10397/115044/1/1-s2.0-S2949822824001229-main.pdf" target="_blank" rel="noopener"><img className="thumb" src="/Images/research/project-polymer-concrete.jpg" alt="Drawing of a crack in concrete, held by strands of polymer between the stones" loading="lazy" />
      <h3>Polymer-Enhanced Concrete</h3>
      <div className="meta"><span><strong>Lead</strong>Ridwan Taiwo</span>{' '}
      <span><strong>Type</strong>Review Article</span>{' '}
      <span><strong>Focus</strong>Sustainable Materials</span></div>
      <p>A structured review of polymer-enhanced concrete, covering durability, resilience and sustainability in construction.</p>
      <span className="text-link">Read the paper{' '}
      <span aria-hidden="true">↗</span></span></a>
      <a className="proj-cell reveal reveal-delay-1" href="https://westminsterresearch.westminster.ac.uk/download/3985c1f2dda9cfd733dca4af6a34fd6cdd10bc8fa3e54ba93d516c4c7ed4f35d/22707923/Taiwo%20et%20al%20%282025%29.pdf" target="_blank" rel="noopener"><img className="thumb" src="/Images/research/project-genai-construction.jpg" alt="Drawing of expert views narrowing over three survey rounds, leading to a building frame" loading="lazy" />
      <h3>Generative AI in Construction</h3>
      <div className="meta"><span><strong>Lead</strong>Ridwan Taiwo</span>{' '}
      <span><strong>Type</strong>Delphi + Case Study</span>{' '}
      <span><strong>Focus</strong>Applied AI</span></div>
      <p>A Delphi study and a practical case study showing how generative AI can support decisions in construction.</p>
      <span className="text-link">Read the paper{' '}
      <span aria-hidden="true">↗</span></span></a></div></div></section>
      <section className="sec sec-line" id="featured-research" aria-labelledby="featuredHeading"><div className="wrap"><div className="sec-head"><div className="sec-tag reveal"><span className="idx">(03)</span>{' '}
      <span className="name">Publications</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="featuredHeading">Featured{' '}
      <em>research</em></h2></div>
      <div className="pub-group reveal">Intelligent systems and decision support</div>
      <div className="index-list"><a className="index-row pub-row reveal" href="https://westminsterresearch.westminster.ac.uk/download/3985c1f2dda9cfd733dca4af6a34fd6cdd10bc8fa3e54ba93d516c4c7ed4f35d/22707923/Taiwo%20et%20al%20%282025%29.pdf" target="_blank" rel="noopener"><img className="pub-thumb" src="/Images/research/delphi-rounds.jpg" alt="" loading="lazy" />
      <div><span className="pub-meta">Applied AI · Construction Systems</span>
      <h3 className="row-title">Generative AI in Construction: A Delphi Approach, Framework &amp; Case Study</h3></div>
      <p className="row-desc">Uses a Delphi study to set out practical ways to bring generative AI into construction, with a case study.</p>
      <span className="row-arrow" aria-hidden="true">↗</span></a>{' '}
      <a className="index-row pub-row reveal" href="https://www.researchgate.net/publication/378242291_Generative_AI_in_the_Construction_Industry_A_State-of-the-art_Analysis" target="_blank" rel="noopener"><img className="pub-thumb" src="/Images/research/genai-state-of-the-art.jpg" alt="" loading="lazy" />
      <div><span className="pub-meta">Generative AI · Analysis</span>
      <h3 className="row-title">Generative AI in the Construction Industry: A State-of-the-art Analysis</h3></div>
      <p className="row-desc">A review of the opportunities, constraints and conditions for using generative AI in construction.</p>
      <span className="row-arrow" aria-hidden="true">↗</span></a>{' '}
      <a className="index-row pub-row reveal" href="https://research.amanote.com/publication/SqWZAXQBKQvf0Bhi4sW3/geotechnical-characterization-of-biochar-based-biocover" target="_blank" rel="noopener"><img className="pub-thumb" src="/Images/research/biochar-biocover.jpg" alt="" loading="lazy" />
      <div><span className="pub-meta">Geotechnics · Biocover Systems</span>
      <h3 className="row-title">Geotechnical Characterization of Biochar-Based Biocover</h3></div>
      <p className="row-desc">A geotechnical study of biochar-based covers for sustainable environmental cover systems.</p>
      <span className="row-arrow" aria-hidden="true">↗</span></a></div>
      <div className="pub-group reveal">Sustainable materials and resilient infrastructure</div>
      <div className="index-list"><a className="index-row pub-row reveal" href="https://ira.lib.polyu.edu.hk/bitstream/10397/115044/1/1-s2.0-S2949822824001229-main.pdf" target="_blank" rel="noopener"><img className="pub-thumb" src="/Images/research/polymer-concrete.jpg" alt="" loading="lazy" />
      <div><span className="pub-meta">Review · Resilience Materials</span>
      <h3 className="row-title">Polymer-Enhanced Concrete: Innovations &amp; Pathways for Resilient Materials</h3></div>
      <p className="row-desc">A review of durability, sustainability performance and routes to more resilient construction.</p>
      <span className="row-arrow" aria-hidden="true">↗</span></a>{' '}
      <a className="index-row pub-row reveal" href="https://ujcontent.uj.ac.za/esploro/outputs/graduate/Dynamic-cone-penetration-resistance-of-fibre-reinforced/9949610107691" target="_blank" rel="noopener"><img className="pub-thumb" src="/Images/research/cone-penetration.jpg" alt="" loading="lazy" />
      <div><span className="pub-meta">Road Systems · Ground Resilience</span>
      <h3 className="row-title">Dynamic Cone Penetration Resistance of Fibre-Reinforced Road Subgrades</h3></div>
      <p className="row-desc">Tests how reinforcing a road subgrade with fibres changes its behaviour under demanding ground conditions.</p>
      <span className="row-arrow" aria-hidden="true">↗</span></a>{' '}
      <a className="index-row pub-row reveal" href="https://jglobal.jst.go.jp/en/public/202602254896573998" target="_blank" rel="noopener"><img className="pub-thumb" src="/Images/research/fibre-bridging.jpg" alt="" loading="lazy" />
      <div><span className="pub-meta">Pavement Materials · Performance</span>
      <h3 className="row-title">Performance of Polypropylene Fiber in Compacted Residual Soil for Pavement Applications</h3></div>
      <p className="row-desc">Tests how polypropylene fibre performs in compacted residual soil, to support practical soil improvement for pavements.</p>
      <span className="row-arrow" aria-hidden="true">↗</span></a></div></div></section>
      <section className="sec sec-line" id="research-action" aria-labelledby="methodologyHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(04)</span>{' '}
      <span className="name">Our Methodology</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="methodologyHeading">How research becomes{' '}
      <em>action</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">How our research gets from a question to something in use, while staying close to real systems and institutions.</p></div>
      <div className="index-list"><div className="index-row reveal"><span className="num">S.01</span>
      <h3 className="row-title">Research</h3>
      <p className="row-desc">We study questions that matter to intelligent systems, infrastructure and the environment.</p>
      <span className="row-arrow" aria-hidden="true" /></div>
      <div className="index-row reveal"><span className="num">S.02</span>
      <h3 className="row-title">Frameworks</h3>
      <p className="row-desc">We turn findings into decision frameworks that institutions and practitioners can use.</p>
      <span className="row-arrow" aria-hidden="true" /></div>
      <div className="index-row reveal"><span className="num">S.03</span>
      <h3 className="row-title">Prototypes</h3>
      <p className="row-desc">We develop concepts that can be tested and that fit local constraints and what people need.</p>
      <span className="row-arrow" aria-hidden="true" /></div>
      <div className="index-row reveal"><span className="num">S.04</span>
      <h3 className="row-title">Applied Partnerships</h3>
      <p className="row-desc">We work with partners to pilot, validate and adapt solutions for each setting.</p>
      <span className="row-arrow" aria-hidden="true" /></div></div></div></section>
      <section className="sec sec-line" id="videos" aria-labelledby="videosHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(05)</span>{' '}
      <span className="name">Media</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="videosHeading">Watch &amp;{' '}
      <em>learn</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">Short films about our research approach and the projects we are developing.</p></div>
      <div className="video-grid"><div className="reveal"><div className="video-frame"><video controls playsInline preload="none" poster="/Images/research/lab-overview-poster.jpg" src="/Videos/lab-overview.mp4" aria-label="Lab overview: the Rankine Method, four focus domains, FloodSight, MycoLoop, AquaPulse, and the team. Music and on-screen text, no speech." /></div>
      <div className="video-cap"><span className="mono">Video 01: Lab overview</span>{' '}
      <span className="mono">1 min 10 s</span></div></div>
      <div className="reveal reveal-delay-1"><div className="video-frame"><video controls playsInline preload="none" poster="/Images/research/methodology-poster.jpg" src="/Videos/research-methodology.mp4" aria-label="Research methodology, shown on FloodSight in Lagos: land height, distance to water, ground cover and slope become one flood risk map, which is tested on 18 past floods. Music and on-screen text, no speech." /></div>
      <div className="video-cap"><span className="mono">Video 02: Research methodology</span>{' '}
      <span className="mono">1 min 10 s</span></div></div></div></div></section>
      <section className="sec sec-line" aria-labelledby="principlesHeading"><div className="wrap"><div className="sec-head"><div className="sec-tag reveal"><span className="idx">(06)</span>{' '}
      <span className="name">Philosophy</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="principlesHeading">Our research{' '}
      <em>principles</em></h2></div>
      <div className="prog-grid"><div className="prog-cell reveal"><span className="num">P.01</span>
      <h3>Human-Centred AI</h3>
      <p>We design AI around human judgment, transparency and what matters to people.</p></div>
      <div className="prog-cell reveal reveal-delay-1"><span className="num">P.02</span>
      <h3>Evidence-Led Decisions</h3>
      <p>Our recommendations rest on tested data, validated methods and a careful reading of the real system.</p></div>
      <div className="prog-cell reveal reveal-delay-2"><span className="num">P.03</span>
      <h3>Sustainability by Design</h3>
      <p>We build in environmental resilience and long-term viability from the first concept.</p></div></div></div></section>
      <section className="cta" aria-labelledby="ctaHeading"><div className="wrap"><div className="sec-tag reveal"><span className="idx">(07)</span>{' '}
      <span className="name">Work With Us</span></div>
      <h2 className="cta-title reveal reveal-delay-1" id="ctaHeading">Collaborate with{' '}
      <em>the lab</em></h2>
      <p className="cta-sub reveal reveal-delay-2">We welcome conversations with institutions, research collaborations and partnerships on intelligent systems, sustainable infrastructure and environmental resilience.</p>
      <div className="cta-actions reveal reveal-delay-2"><Link href="/contact" className="btn-solid">Start a Conversation</Link>{' '}
      <Link href="/partnership" className="btn-outline">View Partnerships</Link></div></div></section>
    </>
  );
}

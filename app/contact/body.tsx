'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import init from './legacy-script';

export default function ContactBody() {
  useEffect(() => init(), []);
  return (
    <>
      <section className="hero" aria-labelledby="heroHeading"><div className="wrap"><div className="hero-meta"><span className="mono">Home — Contact</span>{' '}
      <span className="mono" style={{ textAlign: "center" }}>Start a Conversation</span>{' '}
      <span className="mono">Response within 48 hours</span></div>
      <div className="hero-title-block"><h1 className="hero-headline hero-headline--page" id="heroHeading">Let's build something{' '}
      <em>meaningful together</em></h1>
      <div className="hero-below"><div className="hero-links"><a className="text-link" href="#ct-form">Send a message{' '}
      <span>↓</span></a>{' '}
      <a className="text-link" href="#ct-partnership">Partnership enquiries{' '}
      <span>↓</span></a></div>
      <p className="hero-lede">Every important collaboration begins with a single considered message. Whether you are exploring a partnership, seeking a research collaborator, or simply curious about what Rankine does — we would like to hear from you.</p></div></div></div>
      <div className="type-band" aria-label="Enquiry types"><div className="wrap"><div className="type-band-inner"><a href="#ct-form" onClick={(event: any) => { const w = window as any; w.setType('Partnership'); }}>Partnerships</a>{' '}
      <a href="#ct-form" onClick={(event: any) => { const w = window as any; w.setType('Programme Enquiry'); }}>Programmes</a>{' '}
      <a href="#ct-form" onClick={(event: any) => { const w = window as any; w.setType('Research Collaboration'); }}>Research</a>{' '}
      <a href="#ct-form" onClick={(event: any) => { const w = window as any; w.setType('Speaking Invitation'); }}>Speaking</a>{' '}
      <a href="#ct-form" onClick={(event: any) => { const w = window as any; w.setType('General Enquiry'); }}>General</a></div></div></div></section>
      <section className="sec sec-line" id="ct-options" aria-labelledby="optHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(01)</span>{' '}
      <span className="name">How We Can Help</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="optHeading">Five ways to{' '}
      <em>engage with us</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">Rankine works with researchers, practitioners, institutions, and organisations across a range of engagement types. Each pathway below leads to a different kind of relationship — choose the one that matches what you have in mind.</p></div>
      <div className="index-list"><a className="index-row opt-row reveal" href="#ct-form" onClick={(event: any) => { const w = window as any; w.setType('Partnership'); }}><span className="lbl">Collaborate</span>
      <h3 className="row-title">Partnerships</h3>
      <p className="row-desc">Institutional or organisational partnerships for capacity building, embedded innovation, or joint programme delivery.</p>
      <span className="row-arrow" aria-hidden="true">→</span></a>{' '}
      <a className="index-row opt-row reveal" href="#ct-form" onClick={(event: any) => { const w = window as any; w.setType('Programme Enquiry'); }}><span className="lbl">Learn</span>
      <h3 className="row-title">Programmes</h3>
      <p className="row-desc">Enquire about our AI, sustainability, smart agriculture, and custom training programmes for individuals or cohorts.</p>
      <span className="row-arrow" aria-hidden="true">→</span></a>{' '}
      <a className="index-row opt-row reveal" href="#ct-form" onClick={(event: any) => { const w = window as any; w.setType('Research Collaboration'); }}><span className="lbl">Discover</span>
      <h3 className="row-title">Research</h3>
      <p className="row-desc">Research collaboration, commissioned applied research, or joint inquiry in our five core domains.</p>
      <span className="row-arrow" aria-hidden="true">→</span></a>{' '}
      <a className="index-row opt-row reveal" href="#ct-form" onClick={(event: any) => { const w = window as any; w.setType('Speaking Invitation'); }}><span className="lbl">Invite</span>
      <h3 className="row-title">Speaking</h3>
      <p className="row-desc">Book a Rankine team member for keynotes, panels, workshops, or institutional events on AI, sustainability, and innovation.</p>
      <span className="row-arrow" aria-hidden="true">→</span></a>{' '}
      <a className="index-row opt-row reveal" href="#ct-form" onClick={(event: any) => { const w = window as any; w.setType('General Enquiry'); }}><span className="lbl">Connect</span>
      <h3 className="row-title">General</h3>
      <p className="row-desc">Anything else — press enquiries, media, community questions, or simply getting to know the lab better.</p>
      <span className="row-arrow" aria-hidden="true">→</span></a></div></div></section>
      <section className="sec sec-line" id="ct-form" aria-labelledby="formHeading"><div className="wrap"><div className="sec-tag reveal" style={{ marginBottom: "clamp(2rem,4vw,3rem)" }}><span className="idx">(02)</span>{' '}
      <span className="name">Write to Us</span></div>
      <div className="contact-grid"><div><div className="form-head reveal"><h2 id="formHeading">Write to{' '}
      <em>us directly.</em></h2>
      <p>We read every message carefully. Tell us what you have in mind and we will respond within 48 hours.</p></div>
      <form className="form-grid reveal reveal-delay-1" id="contactForm" noValidate onSubmit={(event: any) => { const w = window as any; w.handleFormSubmit(event); }} aria-label="Contact form"><div className="field"><label htmlFor="ctName">Full Name *</label>
      <input type="text" id="ctName" name="name" placeholder="Your full name" autoComplete="name" required /></div>
      <div className="field"><label htmlFor="ctEmail">Email Address *</label>
      <input type="email" id="ctEmail" name="email" placeholder="your@email.com" autoComplete="email" required /></div>
      <div className="field"><label htmlFor="ctOrg">Organisation</label>
      <input type="text" id="ctOrg" name="organisation" placeholder="Your institution or company" autoComplete="organization" /></div>
      <div className="field"><label htmlFor="ctRole">Your Role</label>
      <input type="text" id="ctRole" name="role" placeholder="Researcher, Director, etc." /></div>
      <div className="field full"><label htmlFor="ctType">Area of Interest *</label>
      <select id="ctType" name="enquiry_type" required defaultValue=""><option value="" disabled>Select an enquiry type</option>
      <option value="Partnership">Partnerships &amp; Institutional Collaboration</option>
      <option value="Programme Enquiry">Programme Enquiry — Learners or Organisations</option>
      <option value="Research Collaboration">Research Collaboration or Commission</option>
      <option value="Speaking Invitation">Speaking Invitation or Event</option>
      <option value="Fellowship or Advisory">Fellowship, Advisory or Contributor Role</option>
      <option value="Funding">Funding or Grant Partnership</option>
      <option value="Media">Media or Press Enquiry</option>
      <option value="General Enquiry">General Enquiry</option></select></div>
      <div className="field full"><label htmlFor="ctMessage">Your Message *</label>
      <textarea id="ctMessage" name="message" placeholder="Tell us what you have in mind. The more context you share, the better we can respond." maxLength={1200} required onInput={(event: any) => { const w = window as any; w.updateCharCount(event.currentTarget); }} />
      <div className="char-count" id="charCount" aria-live="polite">0 / 1200 characters</div></div>
      <div className="full"><p className="form-privacy">By submitting this form you agree to our{' '}
      <Link href="/privacy">Privacy Policy</Link>. We never share your details with third parties and we respond to every genuine enquiry personally. No automated replies, no mailing list sign-ups without your consent.</p>
      <button type="submit" className="btn-solid" id="ctSubmitBtn">Send Your Message{' '}
      <span aria-hidden="true">→</span></button></div></form>
      <div className="form-success" id="ctSuccess" role="status" aria-live="polite"><h3>Message{' '}
      <em>received.</em></h3>
      <p>Thank you for reaching out. A member of the Rankine team will read your message carefully and respond within 48 hours. We look forward to the conversation.</p></div></div>
      <aside className="direct-panel reveal reveal-delay-1" aria-label="Direct contact information"><span className="k">Direct Contact</span>
      <h3>Prefer to reach us{' '}
      <em>directly?</em></h3>
      <div className="direct-list"><a href="mailto:admin@rankineinnovationlab.com"><div className="dl">General Enquiries</div>
      <div className="dv">admin@rankineinnovationlab.com</div></a>{' '}
      <a href="mailto:ridwan@rankineinnovationlab.com"><div className="dl">Ridwan Taiwo</div>
      <div className="dv">ridwan@rankineinnovationlab.com</div></a>{' '}
      <a href="mailto:habeeb.adegoke@rankineinnovationlab.com"><div className="dl">Habeeb Adegoke</div>
      <div className="dv">habeeb.adegoke@rankineinnovationlab.com</div></a>{' '}
      <a href="mailto:admin@rankineinnovationlab.com"><div className="dl">Speaking &amp; Events</div>
      <div className="dv">admin@rankineinnovationlab.com</div></a>
      <div><div className="dl">Location</div>
      <div className="dv">Based in Africa</div>
      <div className="dv-sub">Collaborating globally, across time zones</div></div></div>
      <div className="direct-note"><span className="k">Our Commitment</span>
      <p>Every genuine enquiry receives a personal response — not an automated reply. We read each message carefully before responding and we never forward your details without permission.</p>
      <div className="time">Typically within 48 hours</div></div>
      <div className="direct-socials" aria-label="Social presence"><span className="k" style={{ marginBottom: "0.25rem" }}>Find us online</span>{' '}
      <span>X — @RankineLabHQ</span>{' '}
      <span>LinkedIn — Rankine Innovation Lab</span>{' '}
      <span>ResearchGate — Coming soon</span></div></aside></div></div></section>
      <section className="sec sec-dark" id="ct-partnership" aria-labelledby="partnerHeading"><div className="wrap"><div className="sec-tag reveal"><span className="idx">(03)</span>{' '}
      <span className="name">Build Something That Lasts</span></div>
      <div className="partner-grid"><div><blockquote className="partner-quote reveal reveal-delay-1" id="partnerHeading">"The most durable partnerships are not transactional — they are built on{' '}
      <em>shared conviction</em>{' '}about what matters."</blockquote>
      <p className="reveal reveal-delay-2">Rankine is actively seeking institutional partners, organisational collaborators, research co-investigators, and funding partners who share a genuine commitment to applied, translational, sustainability-oriented innovation. We do not pursue partnerships for scale — we pursue them for depth, mutual learning, and lasting impact in the contexts we care most about.</p>
      <p className="reveal reveal-delay-2">If your organisation is grappling with complex challenges at the intersection of technology, sustainability, and knowledge — and you believe that serious applied research and capacity building is part of the answer — we would like to have a conversation.</p>
      <div className="partner-actions reveal reveal-delay-3"><a href="#ct-form" className="btn-solid" onClick={(event: any) => { const w = window as any; w.setType('Partnership'); }}>Start a Partnership Conversation</a>{' '}
      <Link href="/about#method" className="btn-outline">Our Method</Link></div></div>
      <div className="partner-types reveal reveal-delay-2" aria-label="Partner types"><div className="partner-type"><div className="pl">Institutions</div>
      <div className="pt">Universities, research institutes &amp; government science bodies</div></div>
      <div className="partner-type"><div className="pl">Organisations</div>
      <div className="pt">Development organisations, NGOs, social enterprises &amp; companies</div></div>
      <div className="partner-type"><div className="pl">Funders</div>
      <div className="pt">Philanthropic foundations, DFIs &amp; research grant bodies</div></div>
      <div className="partner-type"><div className="pl">Researchers</div>
      <div className="pt">Individual researchers, fellows &amp; visiting contributors</div></div></div></div></div></section>
      <section className="sec" id="ct-faq" aria-labelledby="faqHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(04)</span>{' '}
      <span className="name">Common Questions</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="faqHeading">Before you{' '}
      <em>reach out</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">A few answers to questions we receive often — to help you know whether Rankine is the right place to reach and what to expect when you do.</p></div>
      <div className="faq-list"><details className="faq-item reveal"><summary><span className="qm">Q.01</span>{' '}
      <span className="qt">Who does Rankine work with?</span>{' '}
      <span className="qa" aria-hidden="true">+</span></summary>
      <p className="ans">Rankine works with researchers, educators, practitioners, institutions, and organisations who are serious about applied innovation at the intersection of AI, sustainability, and environmental systems. We are not a mass-market training provider — we seek depth over breadth in every engagement.</p></details>
      <details className="faq-item reveal"><summary><span className="qm">Q.02</span>{' '}
      <span className="qt">What kinds of partnerships does Rankine welcome?</span>{' '}
      <span className="qa" aria-hidden="true">+</span></summary>
      <p className="ans">We welcome research partnerships, institutional capacity-building engagements, co-design relationships, joint programme delivery, and long-term embedded collaborations. We do not pursue superficial brand partnerships or relationships not grounded in shared intellectual purpose.</p></details>
      <details className="faq-item reveal"><summary><span className="qm">Q.03</span>{' '}
      <span className="qt">How quickly will you respond to an enquiry?</span>{' '}
      <span className="qa" aria-hidden="true">+</span></summary>
      <p className="ans">We aim to respond to every genuine enquiry within 48 hours, always with a personal reply. Complex partnership or research enquiries may require an initial acknowledgement followed by a fuller response once the right member of the team has reviewed your message.</p></details>
      <details className="faq-item reveal"><summary><span className="qm">Q.04</span>{' '}
      <span className="qt">Are Rankine's programmes available globally?</span>{' '}
      <span className="qa" aria-hidden="true">+</span></summary>
      <p className="ans">Yes. Although Rankine is based in Africa and much of our applied work is designed for African contexts, our programmes are available globally in both live and asynchronous formats. We work with institutions and cohorts across multiple continents and time zones.</p></details>
      <details className="faq-item reveal"><summary><span className="qm">Q.05</span>{' '}
      <span className="qt">Can Rankine design a custom programme for our organisation?</span>{' '}
      <span className="qa" aria-hidden="true">+</span></summary>
      <p className="ans">Yes — custom programme design is one of our most important service offerings. We work with organisations to design, pilot, and deliver bespoke training and innovation programmes tailored to their specific challenges, teams, and contexts. Contact us with your needs and we'll propose a pathway.</p></details>
      <details className="faq-item reveal"><summary><span className="qm">Q.06</span>{' '}
      <span className="qt">Is there a minimum scale for collaboration?</span>{' '}
      <span className="qa" aria-hidden="true">+</span></summary>
      <p className="ans">No minimum — but we do ask that every engagement is purposeful. We work with individual researchers on focused projects and with large institutions on multi-year programmes. What matters is the quality of shared purpose, not the size of the collaboration.</p></details></div></div></section>
    </>
  );
}

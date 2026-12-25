'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import init from './legacy-script';

export default function ContactBody() {
  useEffect(() => init(), []);
  return (
    <>
      <section className="hero" aria-labelledby="heroHeading"><div className="wrap"><div className="hero-meta"><span className="mono">Home / Contact</span>{' '}
      <span className="mono" style={{ textAlign: "center" }}>Start a Conversation</span>{' '}
      <span className="mono">Response within 48 hours</span></div>
      <div className="hero-title-block"><h1 className="hero-headline hero-headline--page" id="heroHeading">Let's build{' '}
      <em>something together</em></h1>
      <div className="hero-below"><div className="hero-links"><a className="text-link" href="#ct-form">Send a message{' '}
      <span>↓</span></a>{' '}
      <a className="text-link" href="#ct-partnership">Partnership enquiries{' '}
      <span>↓</span></a></div>
      <p className="hero-lede">You may be exploring a partnership, looking for a research collaborator, or just curious about what Rankine does. Whichever it is, we would like to hear from you.</p></div></div></div>
      <div className="type-band" aria-label="Enquiry types"><div className="wrap"><div className="type-band-inner"><a href="#ct-form" onClick={(event: any) => { const w = window as any; w.setType('Partnership'); }}>Partnerships</a>{' '}
      <a href="#ct-form" onClick={(event: any) => { const w = window as any; w.setType('Programme Enquiry'); }}>Programmes</a>{' '}
      <a href="#ct-form" onClick={(event: any) => { const w = window as any; w.setType('Research Collaboration'); }}>Research</a>{' '}
      <a href="#ct-form" onClick={(event: any) => { const w = window as any; w.setType('Speaking Invitation'); }}>Speaking</a>{' '}
      <a href="#ct-form" onClick={(event: any) => { const w = window as any; w.setType('General Enquiry'); }}>General</a></div></div></div></section>
      <section className="sec sec-line" id="ct-options" aria-labelledby="optHeading"><div className="wrap"><div className="sec-head sec-head-split"><div><div className="sec-tag reveal"><span className="idx">(01)</span>{' '}
      <span className="name">How We Can Help</span></div>
      <h2 className="sec-title reveal reveal-delay-1" id="optHeading">Five ways to{' '}
      <em>engage with us</em></h2></div>
      <p className="sec-head-note reveal reveal-delay-2">We work with researchers, practitioners, institutions and organisations in different ways. Choose the option closest to what you have in mind.</p></div>
      <div className="index-list"><a className="index-row opt-row reveal" href="#ct-form" onClick={(event: any) => { const w = window as any; w.setType('Partnership'); }}><span className="lbl">Collaborate</span>
      <h3 className="row-title">Partnerships</h3>
      <p className="row-desc">Partnerships with institutions or organisations for training, embedded innovation or joint programmes.</p>
      <span className="row-arrow" aria-hidden="true">→</span></a>{' '}
      <a className="index-row opt-row reveal" href="#ct-form" onClick={(event: any) => { const w = window as any; w.setType('Programme Enquiry'); }}><span className="lbl">Learn</span>
      <h3 className="row-title">Programmes</h3>
      <p className="row-desc">Ask about our AI, sustainability, smart agriculture and custom training programmes for individuals or groups.</p>
      <span className="row-arrow" aria-hidden="true">→</span></a>{' '}
      <a className="index-row opt-row reveal" href="#ct-form" onClick={(event: any) => { const w = window as any; w.setType('Research Collaboration'); }}><span className="lbl">Discover</span>
      <h3 className="row-title">Research</h3>
      <p className="row-desc">Research collaboration, commissioned applied research or joint projects in our core areas.</p>
      <span className="row-arrow" aria-hidden="true">→</span></a>{' '}
      <a className="index-row opt-row reveal" href="#ct-form" onClick={(event: any) => { const w = window as any; w.setType('Speaking Invitation'); }}><span className="lbl">Invite</span>
      <h3 className="row-title">Speaking</h3>
      <p className="row-desc">Book a member of the team for a keynote, panel, workshop or event on AI, sustainability and innovation.</p>
      <span className="row-arrow" aria-hidden="true">→</span></a>{' '}
      <a className="index-row opt-row reveal" href="#ct-form" onClick={(event: any) => { const w = window as any; w.setType('General Enquiry'); }}><span className="lbl">Connect</span>
      <h3 className="row-title">General</h3>
      <p className="row-desc">Anything else, including press, community questions or getting to know the lab.</p>
      <span className="row-arrow" aria-hidden="true">→</span></a></div></div></section>
      <section className="sec sec-line" id="ct-form" aria-labelledby="formHeading"><div className="wrap"><div className="sec-tag reveal" style={{ marginBottom: "clamp(2rem,4vw,3rem)" }}><span className="idx">(02)</span>{' '}
      <span className="name">Write to Us</span></div>
      <div className="contact-grid"><div><div className="form-head reveal"><h2 id="formHeading">Write to{' '}
      <em>us directly.</em></h2>
      <p>Tell us what you have in mind and we will reply within 48 hours.</p></div>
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
      <option value="Programme Enquiry">Programme enquiry (learners or organisations)</option>
      <option value="Research Collaboration">Research Collaboration or Commission</option>
      <option value="Speaking Invitation">Speaking Invitation or Event</option>
      <option value="Fellowship or Advisory">Fellowship, Advisory or Contributor Role</option>
      <option value="Funding">Funding or Grant Partnership</option>
      <option value="Media">Media or Press Enquiry</option>
      <option value="General Enquiry">General Enquiry</option></select></div>
      <div className="field full"><label htmlFor="ctMessage">Your Message *</label>
      <textarea id="ctMessage" name="message" placeholder="Tell us what you have in mind. The more detail you give, the better we can reply." maxLength={1200} required onInput={(event: any) => { const w = window as any; w.updateCharCount(event.currentTarget); }} />
      <div className="char-count" id="charCount" aria-live="polite">0 / 1200 characters</div></div>
      <div className="full"><p className="form-privacy">This opens your own email app with your message filled in. We never share your details with third parties, we reply to every genuine enquiry personally, and we won't add you to a mailing list without your consent.</p>
      <button type="submit" className="btn-solid" id="ctSubmitBtn">Continue in Your Email App{' '}
      <span aria-hidden="true">→</span></button></div></form>
      <div className="form-success" id="ctSuccess" role="status" aria-live="polite"><h3>One more step:{' '}
      <em>press send.</em></h3>
      <p>Your email app should now be open with your message filled in. Press send there and it will reach our team. We reply within 48 hours.</p>
      <p style={{ marginTop: "0.75rem" }}>If nothing opened, copy your message and email it to{' '} <a href="mailto:admin@rankineinnovationlab.com">admin@rankineinnovationlab.com</a>.</p>
      <button type="button" className="btn-outline" id="ctCopyBtn" style={{ marginTop: "1.25rem" }} onClick={() => { const w = window as any; w.copyContactMessage(); }}>Copy my message</button></div></div>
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
      <div className="dv-sub">We work with people across time zones</div></div></div>
      <div className="direct-note"><span className="k">Our Commitment</span>
      <p>A person on our team reads each message and replies to every genuine enquiry. We never forward your details without permission.</p>
      <div className="time">Typically within 48 hours</div></div>
      <div className="direct-socials" aria-label="Social presence"><span className="k" style={{ marginBottom: "0.25rem" }}>Find us online</span>{' '}
      <a href="https://www.linkedin.com/company/rankine-innovation-lab" target="_blank" rel="noopener">LinkedIn: Rankine Innovation Lab <span aria-hidden="true">↗</span></a></div></aside></div></div></section>
      <section className="sec sec-dark" id="ct-partnership" aria-labelledby="partnerHeading"><div className="wrap"><div className="sec-tag reveal"><span className="idx">(03)</span>{' '}
      <span className="name">Build Something That Lasts</span></div>
      <div className="partner-grid"><div><blockquote className="partner-quote reveal reveal-delay-1" id="partnerHeading">"The partnerships that last are built on{' '} <em>shared conviction</em>{' '}about what matters."</blockquote>
      <p className="reveal reveal-delay-2">We are looking for institutions, organisations, research co-investigators and funders who care about applied, sustainable innovation. We would rather have a few deep partnerships than many shallow ones, in the places we care most about.</p>
      <p className="reveal reveal-delay-2">If your organisation is working on a hard problem that involves technology, sustainability and knowledge, and you think applied research and training are part of the answer, let's talk.</p>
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
      <p className="sec-head-note reveal reveal-delay-2">Answers to questions we are often asked, so you know what to expect before you write.</p></div>
      <div className="faq-list"><details className="faq-item reveal"><summary><span className="qm">Q.01</span>{' '}
      <span className="qt">Who does Rankine work with?</span>{' '}
      <span className="qa" aria-hidden="true">+</span></summary>
      <p className="ans">Researchers, educators, practitioners, institutions and organisations working on AI, sustainability and environmental systems. We aren't a mass-market training provider. We prefer to work closely with fewer people.</p></details>
      <details className="faq-item reveal"><summary><span className="qm">Q.02</span>{' '}
      <span className="qt">What kinds of partnerships does Rankine welcome?</span>{' '}
      <span className="qa" aria-hidden="true">+</span></summary>
      <p className="ans">Research partnerships, training for institutions, co-design, joint programmes and long-term embedded work. We turn down brand partnerships that have no shared purpose behind them.</p></details>
      <details className="faq-item reveal"><summary><span className="qm">Q.03</span>{' '}
      <span className="qt">How quickly will you respond to an enquiry?</span>{' '}
      <span className="qa" aria-hidden="true">+</span></summary>
      <p className="ans">We aim to reply personally to every genuine enquiry within 48 hours. For a complex partnership or research question, we may acknowledge it first and send a fuller answer once the right person has read it.</p></details>
      <details className="faq-item reveal"><summary><span className="qm">Q.04</span>{' '}
      <span className="qt">Are Rankine's programmes available globally?</span>{' '}
      <span className="qa" aria-hidden="true">+</span></summary>
      <p className="ans">Yes. Rankine is based in Africa and much of our work is designed for African settings, but our programmes run worldwide, both live and at your own pace. We work with institutions and groups across several continents and time zones.</p></details>
      <details className="faq-item reveal"><summary><span className="qm">Q.05</span>{' '}
      <span className="qt">Can Rankine design a custom programme for our organisation?</span>{' '}
      <span className="qa" aria-hidden="true">+</span></summary>
      <p className="ans">Yes, custom design is a large part of what we offer. We design, pilot and deliver training and innovation programmes around your organisation's problems, teams and setting. Tell us what you need and we'll suggest a way forward.</p></details>
      <details className="faq-item reveal"><summary><span className="qm">Q.06</span>{' '}
      <span className="qt">Is there a minimum scale for collaboration?</span>{' '}
      <span className="qa" aria-hidden="true">+</span></summary>
      <p className="ans">No. We work with individual researchers on small projects and with large institutions on programmes that run for years. We only ask that the work has a clear purpose.</p></details></div></div></section>
    </>
  );
}

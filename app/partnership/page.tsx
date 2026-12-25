import type { Metadata } from 'next';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import './page.css';

export const metadata: Metadata = {
  title: 'Partnerships | Rankine Innovation Lab',
  description:
    'Ways to partner with Rankine Innovation Lab: four levels of engagement and a five-phase process for universities, schools, NGOs, foundations, public-sector teams and companies.',
  alternates: { canonical: '/partnership' },
  openGraph: {
    title: 'Partnerships | Rankine Innovation Lab',
    description: 'Four levels of engagement and a five-phase process for universities, schools, NGOs, foundations, and public and private organisations.',
    url: '/partnership',
    images: ['https://rankineinnovationlab.com/Images/cards/partnership.jpg'],
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: 'Partnerships | Rankine Innovation Lab', images: ['https://rankineinnovationlab.com/Images/cards/partnership.jpg'] },
};

const WHY = [
  ['01', 'Interdisciplinary perspective', 'We combine education, organisational strategy, systems thinking and innovation practice, so you have better options to choose from.'],
  ['02', 'Practical delivery', 'We turn insight into implementation plans, team routines and decisions you can act on straight away.'],
  ['03', 'Research-informed', 'We use evidence and knowledge of your setting to design work that is rigorous and relevant.'],
  ['04', 'Sustainability-rooted', 'We design for resilience, responsibility and value that lasts.'],
  ['05', 'Future-facing learning', 'We help institutions keep learning, so their skills stay current as conditions change.'],
] as const;

const TIERS = [
  { n: 'Tier 01', name: 'Catalyst', kind: 'Single-engagement', desc: 'A short, focused piece of work to get things moving. It suits framing an opportunity or building a skill quickly.', points: ['2 to 6 weeks', 'Single-team focus', 'Clear deliverable'], best: 'Innovation sprints, audits, framing' },
  { n: 'Tier 02', name: 'Collaborator', kind: 'Programme-based', desc: 'A structured programme with agreed outcomes, for institutions investing in a specific change.', points: ['3 to 9 months', 'Multi-team coverage', 'Measurable outcomes'], best: 'Training programmes, applied research', flagship: true },
  { n: 'Tier 03', name: 'Strategic', kind: 'Multi-year partnership', desc: 'An ongoing relationship that connects leadership priorities with learning, research and delivery.', points: ['12 to 36 months', 'Cross-institution scope', 'Embedded advisory'], best: 'Universities, foundations, public sector' },
  { n: 'Tier 04', name: 'Transformative', kind: 'Systems-level alliance', desc: 'A deep partnership that builds innovation, research and skills across a whole sector.', points: ['3 to 5 years or more', 'Sector-wide reach', 'Joint IP & infrastructure'], best: 'Multilaterals, ecosystem builders' },
] as const;

const MODELS = [
  ['M.01', 'Institutional Training', 'Programmes for leadership teams, educators and operational units who need practical innovation skills.', '3 to 6 months'],
  ['M.02', 'Collaborative Research', 'Joint research that produces useful evidence and helps you make better strategy and implementation choices.', '6 to 24 months'],
  ['M.03', 'Innovation Sprints', 'Short, intensive cycles that go from mapping opportunities to rapid design and a prototype you can act on.', '2 to 6 weeks'],
  ['M.04', 'Strategic Learning Partnership', 'Ongoing work that connects leadership priorities with learning and delivery.', '12+ months'],
  ['M.05', 'Custom Programme Development', 'Programmes and curricula designed around your institution, with outcomes you can measure.', 'Custom scope'],
] as const;

const PHASES = [
  ['01', 'Discover.', 'Every partnership starts with listening. We talk with the people involved to understand the context, the ambition and the constraints, including what isn\'t being said.', ['Stakeholder discovery sessions', 'Context and constraint mapping', 'Ambition framing']],
  ['02', 'Scope.', 'We turn the ambition into something defined. Outcomes, responsibilities, milestones and measures of success are agreed in writing, so everyone knows what they are accountable for.', ['Outcome definition', 'Milestone architecture', 'Success metrics charter']],
  ['03', 'Design.', 'We design the work, the delivery plan and how people will learn from it. Each part has to be possible in your institution as it is today.', ['Intervention architecture', 'Delivery and facilitation plans', 'Learning system design']],
  ['04', 'Deliver.', 'We deliver with good facilitation, practical tools and support for your team. The work is documented so that the skills stay with you.', ['Facilitated programme delivery', 'Tools, templates, and toolkits', 'In-team coaching support']],
  ['05', 'Evolve.', 'We review, adapt and strengthen the work. The result that matters is what your institution can do for itself, and that takes attention after the formal engagement ends.', ['Outcome and capability review', 'Strategic adaptation cycles', 'Long-term capability anchoring']],
] as const;

const STATS = [
  ['94%', 'Partnerships renewed', 'Long-term retention rate across multi-year engagements'],
  ['5×', 'Capability uplift', 'Average measured improvement in partner teams\' innovation capability'],
  ['12+', 'Active institutions', 'Universities, NGOs, foundations, and public-sector partners'],
  ['5', 'Continents reached', 'Working across Africa, Europe, Americas, Asia, and Oceania'],
] as const;

const PARTNERS = [
  ['P-01', 'Universities', 'Institutions that want stronger links between research, teaching and society.'],
  ['P-02', 'Schools', 'Schools and networks developing new approaches to teaching, leadership and culture.'],
  ['P-03', 'NGOs', 'Mission-driven organisations improving how they design programmes, use evidence and deliver.'],
  ['P-04', 'Public Sector', 'Government teams working on the step from policy to delivery.'],
  ['P-05', 'Foundations', 'Funders shaping learning agendas across a whole field.'],
  ['P-06', 'Private Organisations', 'Companies that want better ways to innovate and learn.'],
] as const;

export default function PartnershipPage() {
  return (
    <SiteShell>
      <section className="hero" aria-labelledby="heroHeading">
        <div className="wrap">
          <div className="hero-meta">
            <span className="mono">Home / Partnerships</span>
            <span className="mono" style={{ textAlign: 'center' }}>Credible · Practical · Future-facing</span>
            <span className="mono">Solutions &amp; Partnerships</span>
          </div>
          <div className="hero-title-block">
            <h1 className="hero-headline hero-headline--page" id="heroHeading">
              Partnerships for innovation <em>that endures</em>
            </h1>
            <div className="hero-below">
              <div className="hero-links">
                <Link className="text-link" href="/contact">Begin a Partnership <span>→</span></Link>
                <a className="text-link" href="#models">View Engagement Models <span>↓</span></a>
              </div>
              <p className="hero-lede">
                We work with organisations and institutions to turn strategy into action, using practical systems that combine learning, innovation and research.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="stats" aria-label="Partnership ethos" style={{ borderTop: '1px solid var(--line)' }}>
        <div className="wrap">
          <div className="stats-grid">
            <div className="stat-cell reveal"><div className="stat-num">12+</div><div className="stat-label mono">Institutions</div></div>
            <div className="stat-cell reveal reveal-delay-1"><div className="stat-num">5</div><div className="stat-label mono">Continents</div></div>
            <div className="stat-cell reveal reveal-delay-2"><div className="stat-num">∞</div><div className="stat-label mono">Long-horizon</div></div>
            <div className="stat-cell reveal reveal-delay-3"><div className="stat-num" style={{ fontSize: 'clamp(1rem,2vw,1.4rem)', lineHeight: 1.3 }}>“Bridges between intent and outcome”</div><div className="stat-label mono">Partnership ethos</div></div>
          </div>
        </div>
      </section>

      <section className="sec sec-line" id="why" aria-labelledby="whyHeading">
        <div className="wrap">
          <div className="sec-head sec-head-split">
            <div>
              <div className="sec-tag reveal"><span className="idx">(01)</span><span className="name">Why Partner With Rankine</span></div>
              <h2 className="sec-title reveal reveal-delay-1" id="whyHeading">A partner built for <em>complex innovation work</em></h2>
            </div>
            <p className="sec-head-note reveal reveal-delay-2">
              We work across disciplines and at every level of an organisation to help leadership teams go from ambition to delivery. Our approach is informed by research and grounded in sustainability, for institutions that want results.
            </p>
          </div>
          <div className="prog-grid">
            {WHY.map(([n, h, p], i) => (
              <article className={`prog-cell reveal${i % 3 ? ` reveal-delay-${i % 3}` : ''}`} key={n}>
                <span className="num">{n}</span>
                <h3>{h}</h3>
                <p>{p}</p>
              </article>
            ))}
          </div>
          <p className="pt-note reveal">Works with universities, schools, NGOs, foundations, public-sector teams, private enterprise, research institutes, and multilaterals.</p>
        </div>
      </section>

      <section className="sec sec-line" id="tiers" aria-labelledby="tiersHeading">
        <div className="wrap">
          <div className="sec-head sec-head-split">
            <div>
              <div className="sec-tag reveal"><span className="idx">(02)</span><span className="name">Engagement Tiers</span></div>
              <h2 className="sec-title reveal reveal-delay-1" id="tiersHeading">Four ways <em>to work with us</em></h2>
            </div>
            <p className="sec-head-note reveal reveal-delay-2">
              Choose anything from one short, intensive engagement to a partnership of several years. Each tier matches a different depth, ambition and timeline.
            </p>
          </div>
          <div className="prog-grid pt-cards-2">
            {TIERS.map((t) => (
              <article className="prog-cell reveal" key={t.name}>
                <span className="num">
                  {t.n} · {t.kind}
                  {'flagship' in t && t.flagship ? <span className="pt-flag">Flagship</span> : null}
                </span>
                <h3>{t.name}</h3>
                <p>{t.desc}</p>
                <ul className="pt-list">
                  {t.points.map((x) => (<li key={x}>{x}</li>))}
                </ul>
                <p className="pt-best"><strong>Best for</strong>{t.best}</p>
              </article>
            ))}
          </div>
          <p className="pt-note reveal">
            You can adapt, combine or change tiers over time, because no two partnerships are alike.{' '} <Link className="text-link" href="/contact">Discuss your tier <span>→</span></Link>
          </p>
        </div>
      </section>

      <section className="sec sec-line" id="models" aria-labelledby="modelsHeading">
        <div className="wrap">
          <div className="sec-head sec-head-split">
            <div>
              <div className="sec-tag reveal"><span className="idx">(03)</span><span className="name">Engagement Models</span></div>
              <h2 className="sec-title reveal reveal-delay-1" id="modelsHeading">Five formats. <em>One purpose.</em></h2>
            </div>
            <p className="sec-head-note reveal reveal-delay-2">
              You may need focused training or long-term support through a change. We design the format around your goals, capacity and timeline.
            </p>
          </div>
          <div className="index-list">
            {MODELS.map(([n, h, p, t]) => (
              <div className="index-row fmt-row reveal" key={n}>
                <span className="num">{n}</span>
                <h3 className="row-title">{h}</h3>
                <p className="row-desc">{p}</p>
                <span className="fmt-badge">{t}</span>
              </div>
            ))}
          </div>
          <p className="pt-note reveal">
            Not sure which fits? Most engagements mix formats. Tell us about your situation and we'll suggest one.{' '} <Link className="text-link" href="/contact">Start a conversation <span>→</span></Link>
          </p>
        </div>
      </section>

      <section className="sec sec-line" id="process" aria-labelledby="processHeading">
        <div className="wrap">
          <div className="sec-head sec-head-split">
            <div>
              <div className="sec-tag reveal"><span className="idx">(04)</span><span className="name">Partnership Process</span></div>
              <h2 className="sec-title reveal reveal-delay-1" id="processHeading">From strategy <em>to sustained outcome</em></h2>
            </div>
            <p className="sec-head-note reveal reveal-delay-2">
              Five phases that keep the work clear, well delivered and improving.
            </p>
          </div>
          <div className="index-list">
            {PHASES.map(([n, h, p, pts]) => (
              <div className="index-row fmt-row reveal" key={n}>
                <span className="num">Phase {n}</span>
                <h3 className="row-title">{h}</h3>
                <div>
                  <p className="row-desc">{p}</p>
                  <ul className="pt-list">{pts.map((x) => (<li key={x}>{x}</li>))}</ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="stats" aria-label="Partnership outcomes" style={{ borderTop: '1px solid var(--line)' }}>
        <div className="wrap">
          <div className="stats-grid">
            {STATS.map(([v, l, d], i) => (
              <div className={`stat-cell reveal${i ? ` reveal-delay-${i}` : ''}`} key={l}>
                <div className="stat-num">{v}</div>
                <div className="stat-label mono">{l}</div>
                <p className="pt-note" style={{ marginTop: '0.6rem', fontSize: '0.85rem' }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-line" id="partners" aria-labelledby="partnersHeading">
        <div className="wrap">
          <div className="sec-head sec-head-split">
            <div>
              <div className="sec-tag reveal"><span className="idx">(05)</span><span className="name">Ideal Partners</span></div>
              <h2 className="sec-title reveal reveal-delay-1" id="partnersHeading">Who we partner with, <em>and why</em></h2>
            </div>
            <p className="sec-head-note reveal reveal-delay-2">
              We work with organisations that care about careful learning, credible implementation and change that lasts.
            </p>
          </div>
          <div className="prog-grid">
            {PARTNERS.map(([n, h, p], i) => (
              <article className={`prog-cell reveal${i % 3 ? ` reveal-delay-${i % 3}` : ''}`} key={n}>
                <span className="num">{n}</span>
                <h3>{h}</h3>
                <p>{p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-dark" aria-label="Partner perspective">
        <div className="wrap">
          <blockquote className="pt-quote reveal">
            “Rankine doesn’t deliver decks. They deliver capability that stays in the institution long after the engagement ends — and that distinction is everything.”
          </blockquote>
          <p className="pt-quote-by reveal">Research partner · Tier 03 Strategic</p>
        </div>
      </section>

      <section className="cta" id="contact" aria-labelledby="ctaHeading">
        <div className="wrap">
          <h2 className="cta-title reveal" id="ctaHeading" style={{ fontSize: 'clamp(2rem,4.5vw,3.8rem)' }}>
            Tell us what a strong partnership <em>could do for you</em>
          </h2>
          <p className="cta-sub reveal reveal-delay-1">
            If your organisation is looking for an innovation partner, training, research-based skills or help putting a strategy into practice, let's talk.
          </p>
          <div className="cta-actions reveal reveal-delay-2">
            <Link href="/contact" className="btn-solid">Start a conversation</Link>
            <Link href="/programmes" className="btn-outline">View programmes</Link>
          </div>
          <dl className="pt-facts reveal reveal-delay-3">
            <div><dt>Email</dt><dd><a href="mailto:admin@rankineinnovationlab.com">admin@rankineinnovationlab.com</a></dd></div>
            <div><dt>Response</dt><dd>Within 48 hours</dd></div>
            <div><dt>First meeting</dt><dd>Discovery call · 45 min</dd></div>
          </dl>
        </div>
      </section>
    </SiteShell>
  );
}

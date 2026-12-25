import type { Metadata } from 'next';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import './page.css';

export const metadata: Metadata = {
  title: 'Partnerships — Rankine Innovation Lab',
  description:
    'Partner with Rankine Innovation Lab: engagement tiers, delivery models, and a five-phase process for universities, schools, NGOs, foundations, public-sector teams, and private organisations.',
  alternates: { canonical: '/partnership' },
  openGraph: {
    title: 'Partnerships — Rankine Innovation Lab',
    description: 'Engagement tiers, delivery models, and a five-phase process for universities, schools, NGOs, foundations, and public and private organisations.',
    url: '/partnership',
    images: ['https://rankineinnovationlab.com/Images/cards/partnership.jpg'],
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: 'Partnerships — Rankine Innovation Lab', images: ['https://rankineinnovationlab.com/Images/cards/partnership.jpg'] },
};

const WHY = [
  ['01', 'Interdisciplinary perspective', 'We integrate education, organisational strategy, systems thinking, and innovation practice to frame better options.'],
  ['02', 'Practical delivery', 'Our work translates insight into implementation plans, team routines, and decisions that act immediately.'],
  ['03', 'Research-informed', 'We combine evidence and contextual intelligence to shape interventions that are rigorous and relevant.'],
  ['04', 'Sustainability-rooted', 'We embed resilience, responsible systems design, and long-horizon value into partnership outcomes.'],
  ['05', 'Future-facing learning', 'We help institutions build adaptive learning structures that keep capabilities current in changing conditions.'],
] as const;

const TIERS = [
  { n: 'Tier 01', name: 'Catalyst', kind: 'Single-engagement', desc: 'A short, focused intervention to unlock momentum — ideal for opportunity framing or rapid capability injection.', points: ['2–6 week engagement', 'Single-team focus', 'Clear deliverable'], best: 'Innovation sprints, audits, framing' },
  { n: 'Tier 02', name: 'Collaborator', kind: 'Programme-based', desc: 'A structured programme delivering capability and outcomes — for institutions investing in defined transformation.', points: ['3–9 month engagement', 'Multi-team coverage', 'Measurable outcomes'], best: 'Training programmes, applied research', flagship: true },
  { n: 'Tier 03', name: 'Strategic', kind: 'Multi-year partnership', desc: 'An ongoing alliance aligning leadership priorities with organisational learning, research, and delivery systems.', points: ['12–36 month horizon', 'Cross-institution scope', 'Embedded advisory'], best: 'Universities, foundations, public sector' },
  { n: 'Tier 04', name: 'Transformative', kind: 'Systems-level alliance', desc: 'A deep, systems-level partnership co-creating ecosystems of innovation, research, and capability at sector scale.', points: ['3–5+ year horizon', 'Sector-wide reach', 'Joint IP & infrastructure'], best: 'Multilaterals, ecosystem builders' },
] as const;

const MODELS = [
  ['M.01', 'Institutional Training', 'High-impact programmes for leadership teams, educators, and operational units focused on practical innovation capability.', '3–6 months'],
  ['M.02', 'Collaborative Research', 'Joint research initiatives that generate useful evidence, sharpen strategy, and strengthen implementation choices.', '6–24 months'],
  ['M.03', 'Innovation Sprints', 'Intensive, outcomes-oriented cycles for opportunity mapping, rapid design, and prototype-to-action pathways.', '2–6 weeks'],
  ['M.04', 'Strategic Learning Partnership', 'Ongoing collaboration that aligns leadership priorities with organisational learning and delivery systems.', '12+ months'],
  ['M.05', 'Custom Programme Development', 'Bespoke programme and curriculum design for institutions that need contextual relevance and measurable outcomes.', 'Custom scope'],
] as const;

const PHASES = [
  ['01', 'Discover.', 'We open every partnership by listening. Through structured conversations with key stakeholders, we map context, ambition, and constraints — surfacing what’s said, what’s unsaid, and what’s possible.', ['Stakeholder discovery sessions', 'Context and constraint mapping', 'Ambition framing']],
  ['02', 'Scope.', 'We translate ambition into definition. Outcomes, responsibilities, milestones, and success metrics are agreed in writing — so the work has shape, accountability, and a measurable horizon.', ['Outcome definition', 'Milestone architecture', 'Success metrics charter']],
  ['03', 'Design.', 'We craft intervention architecture, delivery plans, and learning systems. Every component is designed to be implementable in your real institution, not aspirational on paper.', ['Intervention architecture', 'Delivery and facilitation plans', 'Learning system design']],
  ['04', 'Deliver.', 'We execute with facilitation excellence, practical tools, and team support. Delivery is rigorous, well-documented, and built so capability transfers — not just outputs.', ['Facilitated programme delivery', 'Tools, templates, and toolkits', 'In-team coaching support']],
  ['05', 'Evolve.', 'We review, adapt, and strengthen. Long-term institutional capability is the real outcome — and it requires deliberate evolution beyond the formal engagement window.', ['Outcome and capability review', 'Strategic adaptation cycles', 'Long-term capability anchoring']],
] as const;

const STATS = [
  ['94%', 'Partnerships renewed', 'Long-term retention rate across multi-year engagements'],
  ['5×', 'Capability uplift', 'Average measured improvement in partner-team innovation capability'],
  ['12+', 'Active institutions', 'Universities, NGOs, foundations, and public-sector partners'],
  ['5', 'Continents reached', 'Working across Africa, Europe, Americas, Asia, and Oceania'],
] as const;

const PARTNERS = [
  ['P-01', 'Universities', 'Institutions building stronger links between research, learning innovation, and societal impact.'],
  ['P-02', 'Schools', 'School systems and networks developing future-ready models for teaching, leadership, and culture.'],
  ['P-03', 'NGOs', 'Mission-driven organisations strengthening programme design, evidence use, and execution quality.'],
  ['P-04', 'Public Sector', 'Government teams improving policy-to-delivery pathways through practical innovation capability.'],
  ['P-05', 'Foundations', 'Funders and ecosystem builders shaping learning agendas that improve systemic impact.'],
  ['P-06', 'Private Organisations', 'Companies and enterprises seeking stronger innovation systems and strategic learning capacity.'],
] as const;

export default function PartnershipPage() {
  return (
    <SiteShell>
      <section className="hero" aria-labelledby="heroHeading">
        <div className="wrap">
          <div className="hero-meta">
            <span className="mono">Home — Partnerships</span>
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
                We partner with organisations, institutions, and collaborators to turn strategy into execution — designing practical systems that combine learning, innovation, and research insight.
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
              We work across disciplines and organisational levels to help leadership teams move from strategic ambition to operational delivery — through a sustainability-rooted, research-informed approach designed for institutions that demand outcomes, not optics.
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
              From a single intensive engagement to a multi-year strategic partnership — every tier is calibrated to the depth, ambition, and timeline of the work ahead.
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
            All tiers can be adapted, blended, or evolved over time — no two partnerships are alike.{' '}
            <Link className="text-link" href="/contact">Discuss your tier <span>→</span></Link>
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
              Whether your need is focused capability-building or long-term transformation support, we design the partnership format around your goals, capacity, and timeline.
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
            Not sure which fits? Most engagements blend formats. Tell us your context and we’ll architect the partnership shape.{' '}
            <Link className="text-link" href="/contact">Start a conversation <span>→</span></Link>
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
              A disciplined five-phase pathway designed for clarity, delivery quality, and continuous improvement.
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
              <h2 className="sec-title reveal reveal-delay-1" id="partnersHeading">Who we partner with — <em>and why</em></h2>
            </div>
            <p className="sec-head-note reveal reveal-delay-2">
              We collaborate with organisations committed to meaningful innovation, rigorous learning, and credible implementation — partners who are serious about lasting change.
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
            Let’s explore what a strong partnership <em>could make possible</em>
          </h2>
          <p className="cta-sub reveal reveal-delay-1">
            If your organisation is seeking innovation partnerships, organisational training, research-informed capacity building, or strategy-to-implementation support — we are ready to begin the conversation.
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

import type { Metadata } from 'next';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import './page.css';

const title = 'MycoLoop | Rankine Innovation Lab';
const description =
  'MycoLoop uses mycelium to turn crop residue into edible mushrooms, biodegradable packaging and compost. It is being tested in the laboratory at Rankine Innovation Lab.';
const image = 'https://rankineinnovationlab.com/Images/cards/mycoloop.jpg';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/mycoloop' },
  openGraph: { title, description, url: '/mycoloop', images: [image], type: 'website' },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

const FACTS = [
  ['TRL 4', 'Validated in the laboratory'],
  ['3', 'Substrate mixes bench-tested'],
  ['35 to 45%', 'Biological efficiency on rice husk'],
  ['120+', 'Nigerian farmers surveyed'],
] as const;

const STEPS = [
  ['01', 'Collect', 'Farmers bring crop residue such as rice husk, corn stalks, or sugarcane bagasse instead of burning it.'],
  ['02', 'Inoculate', 'The residue is prepared and mixed with oyster mushroom mycelium (Pleurotus ostreatus).'],
  ['03', 'Grow', 'The mycelium binds and digests the residue over a cycle of about 14 to 21 days.'],
  ['04', 'Harvest', 'Each cycle yields mushrooms, material for packaging, and spent substrate for compost.'],
] as const;

const OUTPUTS = [
  ['O.01', 'Edible mushrooms', 'A protein-rich food crop for local and regional markets.'],
  ['O.02', 'Packaging blocks', 'Mycelium-bound blocks designed to replace single-use foam. At laboratory prototype stage.'],
  ['O.03', 'Organic compost', 'Spent substrate returned to farms as a soil input.'],
] as const;

const STAGES = [
  ['Done', 'Bench work', 'Three substrate mixes tested, with 35% to 45% biological efficiency on rice husk.'],
  ['Done', 'Farmer survey', 'More than 120 smallholder farmers surveyed in Nigeria. 87% expressed strong willingness to adopt it over burning.'],
  ['Next', 'Mobile unit', 'Build and test the first solar-powered Mobile Bioconversion Unit with a farmer cooperative.'],
  ['Planned', 'Carbon accounting', 'Measure avoided burning in each cycle, then assess whether it can qualify for carbon credits.'],
] as const;

export default function MycoLoopPage() {
  return (
    <SiteShell>
      <section className="hero" aria-labelledby="pageTitle">
        <div className="wrap">
          <div className="hero-meta">
            <span className="mono">Research / MycoLoop</span>
            <span className="mono" style={{ textAlign: 'center' }}>Sustainability &amp; Circularity</span>
            <span className="mono">Laboratory validation</span>
          </div>
          <div className="hero-title-block">
            <h1 className="hero-headline hero-headline--page" id="pageTitle">
              Crop waste, <em>grown into value</em>
            </h1>
            <div className="hero-below">
              <div className="hero-links">
                <a className="text-link" href="#how">How it works <span>↓</span></a>
                <a className="text-link" href="#progress">Where we are <span>↓</span></a>
              </div>
              <p className="hero-lede">
                MycoLoop uses mycelium, the root-like network of mushrooms, to turn crop residue into food, packaging and compost. Farmers can earn from what is often burned.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="stats" aria-label="MycoLoop at a glance" style={{ borderTop: '1px solid var(--line)' }}>
        <div className="wrap">
          <div className="stats-grid">
            {FACTS.map(([v, l], i) => (
              <div className={`stat-cell reveal${i ? ` reveal-delay-${i}` : ''}`} key={l}>
                <div className="stat-num ml-num">{v}</div>
                <div className="stat-label mono">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-line" id="unit" aria-labelledby="unitHeading">
        <div className="wrap">
          <div className="sec-head sec-head-split">
            <div>
              <div className="sec-tag reveal"><span className="idx">(01)</span> <span className="name">The Mobile Bioconversion Unit</span></div>
              <h2 className="sec-title reveal reveal-delay-1" id="unitHeading">Processing that <em>comes to the farm</em></h2>
            </div>
            <p className="sec-head-note reveal reveal-delay-2">
              The unit is designed as a solar-powered trailer that serves a cluster of farms, so bulky residue does not have to travel far. It is at design stage.
            </p>
          </div>
          <figure className="ml-figure reveal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/Images/mycoloop-mbu-concept.jpg" width={1190} height={614} alt="Concept image of a MycoLoop trailer with open shelves, parked beside a rice field and piles of straw" />
            <figcaption>Concept visualisation, made with AI tools. The unit has not been built yet.</figcaption>
          </figure>
        </div>
      </section>

      <section className="sec sec-line" id="how" aria-labelledby="howHeading">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-tag reveal"><span className="idx">(02)</span> <span className="name">How It Works</span></div>
            <h2 className="sec-title reveal reveal-delay-1" id="howHeading">From residue <em>to harvest</em></h2>
          </div>
          <figure className="film reveal">
            <video controls playsInline preload="none" poster="/Images/films/mycoloop.jpg" src="/Videos/mycoloop-how-it-works.mp4" aria-label="How MycoLoop works: crop residue is collected, mixed with oyster mushroom mycelium and left to grow, then becomes mushrooms, packaging and compost. Music and on-screen text, no speech." />
            <figcaption>Film, 48 seconds. Animated drawing of the process at laboratory stage.</figcaption>
          </figure>
          <div className="index-list">
            {STEPS.map(([n, h, p]) => (
              <div className="index-row ml-row reveal" key={n}>
                <span className="num">{n}</span>
                <h3 className="row-title">{h}</h3>
                <p className="row-desc">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-line" id="outputs" aria-labelledby="outputsHeading">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-tag reveal"><span className="idx">(03)</span> <span className="name">Outputs</span></div>
            <h2 className="sec-title reveal reveal-delay-1" id="outputsHeading">One input, <em>three products</em></h2>
          </div>
          <div className="prog-grid">
            {OUTPUTS.map(([n, h, p], i) => (
              <article className={`prog-cell reveal${i ? ` reveal-delay-${i}` : ''}`} key={n}>
                <span className="num">{n}</span>
                <h3>{h}</h3>
                <p>{p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-dark" id="progress" aria-labelledby="progressHeading">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-tag reveal"><span className="idx">(04)</span> <span className="name">Progress</span></div>
            <h2 className="sec-title reveal reveal-delay-1" id="progressHeading">Where we are, <em>and what comes next</em></h2>
          </div>
          <ul className="flagship-features">
            {STAGES.map(([s, h, p]) => (
              <li className="reveal" key={h}>
                <span><span className="ml-status">{s}</span><br /><strong style={{ color: 'var(--paper-on-dark)', fontWeight: 600 }}>{h}.</strong> {p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cta" aria-labelledby="ctaHeading">
        <div className="wrap">
          <div className="sec-tag reveal"><span className="idx">(05)</span> <span className="name">Work With Us</span></div>
          <h2 className="cta-title reveal reveal-delay-1" id="ctaHeading">Help build the <em>first unit</em></h2>
          <p className="cta-sub reveal reveal-delay-2">
            We are looking for farmer cooperatives, packaging buyers, and funders to join the first field pilot in Nigeria.
          </p>
          <div className="cta-actions reveal reveal-delay-2">
            <Link href="/contact" className="btn-solid">Partner With Us</Link>
            <Link href="/research" className="btn-outline">View All Research</Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

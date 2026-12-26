import Link from 'next/link';

// One list for the home page and the Research page, in alphabetical order.
const PROJECTS = [
  {
    name: 'AquaPulse', href: '/aquapulse',
    domain: 'Water networks and leak detection.',
    problem: 'Leaks in buried pipes are hard to find, and water is lost until they are.',
    approach: 'A clamp-on sensor that combines sound, soil moisture and onboard AI.',
    stage: 'Leak model tested on recordings. Hardware in development.',
  },
  {
    name: 'FloodSight', href: '/floodsight',
    domain: 'Flood risk and early warning.',
    problem: 'Communities face recurring flooding with limited early warning.',
    approach: 'A flood risk map of all 20 Lagos local government areas, combined with recent and forecast rain.',
    stage: 'Online pilot in Lagos.',
  },
  {
    name: 'MycoLoop', href: '/mycoloop',
    domain: 'Circular agriculture and bio-based materials.',
    problem: 'Crop residue is widely burned, wasting value and polluting the air.',
    approach: 'Mycelium units that turn residue into mushrooms, packaging, and compost.',
    stage: 'Laboratory validation (TRL 4).',
  },
] as const;

export default function ProjectList() {
  return (
    <div className="index-list">
      {PROJECTS.map((p, i) => (
        <Link className="index-row concept-row reveal" id={p.name.toLowerCase()} href={p.href} key={p.name}>
          <span className="num">{String(i + 1).padStart(2, '0')}</span>
          <h3 className="row-title">{p.name} →</h3>
          <div className="concept-detail">
            <span className="k">Domain</span> <span className="v">{p.domain}</span>
            <span className="k">Problem</span> <span className="v">{p.problem}</span>
            <span className="k">Approach</span> <span className="v">{p.approach}</span>
            <span className="k">Stage</span> <span className="v">{p.stage}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}

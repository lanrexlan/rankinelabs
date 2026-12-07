import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import TeamFooter from './footer';
import './page.css';
import TeamBody from './body';

export const metadata: Metadata = {
  "title": "Team — Rankine Innovation Lab",
  "description": "Meet the founders and multidisciplinary team guiding Rankine Innovation Lab across applied AI, sustainability, environmental systems, and knowledge translation.",
  "alternates": {
    "canonical": "/team"
  },
  "openGraph": {
    "title": "Team — Rankine Innovation Lab",
    "description": "Meet the founders and multidisciplinary team guiding Rankine Innovation Lab across applied AI, sustainability, environmental systems, and knowledge translation.",
    "url": "/team",
    "images": [
      "https://rankineinnovationlab.com/Images/team-hero-research-team.jpg"
    ],
    "type": "website"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Team — Rankine Innovation Lab",
    "description": "Meet the founders and multidisciplinary team guiding Rankine Innovation Lab across applied AI, sustainability, environmental systems, and knowledge translation.",
    "images": [
      "https://rankineinnovationlab.com/Images/team-hero-research-team.jpg"
    ]
  }
};

export default function Page() {
  return (
    <SiteShell footer={<TeamFooter />}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Organization\",\"name\":\"Rankine Innovation Lab\",\"url\":\"https://rankineinnovationlab.com\",\"logo\":\"https://rankineinnovationlab.com/Images/rankine_logo.svg\",\"email\":\"admin@rankineinnovationlab.com\"}" }} />
      <TeamBody />
    </SiteShell>
  );
}

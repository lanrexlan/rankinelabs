import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import TeamFooter from './footer';
import './page.css';
import TeamBody from './body';

export const metadata: Metadata = {
  "title": "Team | Rankine Innovation Lab",
  "description": "Meet the founders and team at Rankine Innovation Lab, working across applied AI, sustainability and environmental systems.",
  "alternates": {
    "canonical": "/team"
  },
  "openGraph": {
    "title": "Team | Rankine Innovation Lab",
    "description": "Meet the founders and team at Rankine Innovation Lab, working across applied AI, sustainability and environmental systems.",
    "url": "/team",
    "images": [
      "https://rankineinnovationlab.com/Images/cards/team.jpg"
    ],
    "type": "website"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Team | Rankine Innovation Lab",
    "description": "Meet the founders and team at Rankine Innovation Lab, working across applied AI, sustainability and environmental systems.",
    "images": [
      "https://rankineinnovationlab.com/Images/cards/team.jpg"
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

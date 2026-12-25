import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import ProgrammesFooter from './footer';
import './page.css';
import ProgrammesBody from './body';

export const metadata: Metadata = {
  "title": "Programmes | Rankine Innovation Lab",
  "description": "Practical, research-based programmes in AI and sustainability from Rankine Innovation Lab.",
  "alternates": {
    "canonical": "/programmes"
  },
  "openGraph": {
    "title": "Programmes | Rankine Innovation Lab",
    "description": "Practical, research-based programmes in AI and sustainability from Rankine Innovation Lab.",
    "url": "/programmes",
    "images": [
      "https://rankineinnovationlab.com/Images/cards/programmes.jpg"
    ],
    "type": "website"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Programmes | Rankine Innovation Lab",
    "description": "Practical, research-based programmes in AI and sustainability from Rankine Innovation Lab.",
    "images": [
      "https://rankineinnovationlab.com/Images/cards/programmes.jpg"
    ]
  }
};

export default function Page() {
  return (
    <SiteShell footer={<ProgrammesFooter />}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Organization\",\"name\":\"Rankine Innovation Lab\",\"url\":\"https://rankineinnovationlab.com\",\"logo\":\"https://rankineinnovationlab.com/Images/rankine_logo.svg\",\"email\":\"admin@rankineinnovationlab.com\"}" }} />
      <ProgrammesBody />
    </SiteShell>
  );
}

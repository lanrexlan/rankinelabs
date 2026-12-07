import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import './page.css';
import HomeBody from './body';

export const metadata: Metadata = {
  "title": "Rankine Innovation Lab — Intelligence for a Liveable Future",
  "description": "Rankine Innovation Lab advances AI, sustainability, and environmental systems through applied research, programmes, and knowledge resources for real-world impact.",
  "alternates": {
    "canonical": "/"
  },
  "openGraph": {
    "title": "Rankine Innovation Lab — Intelligence for a Liveable Future",
    "description": "Rankine Innovation Lab advances AI, sustainability, and environmental systems through applied research, programmes, and knowledge resources for real-world impact.",
    "url": "/",
    "images": [
      "https://rankineinnovationlab.com/Images/home-hero-climate-resilience.jpg"
    ],
    "type": "website"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Rankine Innovation Lab — Intelligence for a Liveable Future",
    "description": "Rankine Innovation Lab advances AI, sustainability, and environmental systems through applied research, programmes, and knowledge resources for real-world impact.",
    "images": [
      "https://rankineinnovationlab.com/Images/home-hero-climate-resilience.jpg"
    ]
  }
};

export default function Page() {
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Organization\",\"name\":\"Rankine Innovation Lab\",\"url\":\"https://rankineinnovationlab.com\",\"logo\":\"https://rankineinnovationlab.com/Images/rankine_logo.svg\",\"email\":\"admin@rankineinnovationlab.com\"}" }} />
      <HomeBody />
    </SiteShell>
  );
}

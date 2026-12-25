import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import './page.css';
import AboutBody from './body';

export const metadata: Metadata = {
  "title": "About | Rankine Innovation Lab",
  "description": "Why Rankine Innovation Lab exists, how it works, and the people building it.",
  "alternates": {
    "canonical": "/about"
  },
  "openGraph": {
    "title": "About | Rankine Innovation Lab",
    "description": "Why Rankine Innovation Lab exists, how it works, and the people building it.",
    "url": "/about",
    "images": [
      "https://rankineinnovationlab.com/Images/cards/about.jpg"
    ],
    "type": "website"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "About | Rankine Innovation Lab",
    "description": "Why Rankine Innovation Lab exists, how it works, and the people building it.",
    "images": [
      "https://rankineinnovationlab.com/Images/cards/about.jpg"
    ]
  }
};

export default function Page() {
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Organization\",\"name\":\"Rankine Innovation Lab\",\"url\":\"https://rankineinnovationlab.com\",\"logo\":\"https://rankineinnovationlab.com/Images/rankine_logo.svg\",\"email\":\"admin@rankineinnovationlab.com\"}" }} />
      <AboutBody />
    </SiteShell>
  );
}

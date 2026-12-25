import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import './page.css';
import HomeBody from './body';

export const metadata: Metadata = {
  "title": "Rankine Innovation Lab | Intelligence for a Liveable Future",
  "description": "An applied research lab working on AI, sustainability and environmental systems through research, training programmes and free knowledge resources.",
  "alternates": {
    "canonical": "/"
  },
  "openGraph": {
    "title": "Rankine Innovation Lab | Intelligence for a Liveable Future",
    "description": "An applied research lab working on AI, sustainability and environmental systems through research, training programmes and free knowledge resources.",
    "url": "/",
    "images": [
      "https://rankineinnovationlab.com/Images/cards/home.jpg?v=2"
    ],
    "type": "website"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Rankine Innovation Lab | Intelligence for a Liveable Future",
    "description": "An applied research lab working on AI, sustainability and environmental systems through research, training programmes and free knowledge resources.",
    "images": [
      "https://rankineinnovationlab.com/Images/cards/home.jpg?v=2"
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

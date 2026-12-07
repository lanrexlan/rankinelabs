import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import SiteNav from '@/components/SiteNav';
import HealthFooter from './footer';
import './page.css';
import HealthBody from './body';

export const metadata: Metadata = {
  "title": "FloodSight Health — Rankine Innovation Lab",
  "description": "FloodSight Health Intelligence: predicting malaria outbreaks from flood data and pre-positioning health workers across Lagos LGAs.",
  "alternates": {
    "canonical": "/health"
  },
  "openGraph": {
    "title": "FloodSight Health — Rankine Innovation Lab",
    "description": "FloodSight Health Intelligence: predicting malaria outbreaks from flood data and pre-positioning health workers across Lagos LGAs.",
    "url": "/health",
    "images": [
      "https://rankineinnovationlab.com/Images/about-hero-scientific-research.jpg"
    ],
    "type": "website"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "FloodSight Health — Rankine Innovation Lab",
    "description": "FloodSight Health Intelligence: predicting malaria outbreaks from flood data and pre-positioning health workers across Lagos LGAs.",
    "images": [
      "https://rankineinnovationlab.com/Images/about-hero-scientific-research.jpg"
    ]
  }
};

export default function Page() {
  return (
    <SiteShell
      nav={
        <SiteNav
          brandHref="/floodsight"
          links={[
            { href: '/floodsight', label: 'Flood Map' },
            { href: '#how-it-works', label: 'How It Works' },
            { href: '#trial', label: 'MEL Trial' },
            { href: '#evidence', label: 'Evidence' },
          ]}
          cta={{ href: 'https://floodsight-starter.onrender.com/dashboard/health/', label: 'Live Dashboard', external: true }}
        />
      }
      footer={<HealthFooter />}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Organization\",\"name\":\"Rankine Innovation Lab\",\"url\":\"https://rankineinnovationlab.com\",\"logo\":\"https://rankineinnovationlab.com/Images/rankine_logo.svg\",\"email\":\"admin@rankineinnovationlab.com\"}" }} />
      <HealthBody />
    </SiteShell>
  );
}

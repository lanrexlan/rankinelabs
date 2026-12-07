import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import SiteNav from '@/components/SiteNav';
import FloodsightFooter from './footer';
import './page.css';
import FloodsightBody from './body';

export const metadata: Metadata = {
  "title": "FloodSight Lagos — Rankine Innovation Lab",
  "description": "Real-time flood risk intelligence for Lagos. Know before the water rises.",
  "alternates": {
    "canonical": "/floodsight"
  },
  "openGraph": {
    "title": "FloodSight Lagos — Rankine Innovation Lab",
    "description": "Real-time flood risk intelligence for Lagos. Know before the water rises.",
    "url": "/floodsight",
    "images": [
      "https://rankineinnovationlab.com/Images/home-hero-climate-resilience.jpg"
    ],
    "type": "website"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "FloodSight Lagos — Rankine Innovation Lab",
    "description": "Real-time flood risk intelligence for Lagos. Know before the water rises.",
    "images": [
      "https://rankineinnovationlab.com/Images/home-hero-climate-resilience.jpg"
    ]
  }
};

export default function Page() {
  return (
    <SiteShell
      nav={
        <>
          <div className="alert-top-bar mono" id="alert-bar" />
          <SiteNav
            links={[
              { href: '/', label: 'Home' },
              { href: '/about', label: 'About' },
              { href: '/research', label: 'Research' },
              { href: '#how-it-works', label: 'How It Works' },
              { href: '#track-record', label: 'Track Record' },
            ]}
            cta={{ href: 'mailto:admin@rankineinnovationlab.com', label: 'Partner With Us' }}
            mobileLinks={[
              { href: '/', label: 'Home' },
              { href: '/about', label: 'About' },
              { href: '/research', label: 'Research' },
              { href: '#how-it-works', label: 'How It Works' },
              { href: '#track-record', label: 'Track Record' },
              { href: '#subscribe', label: 'Get Alerts' },
            ]}
          />
        </>
      }
      footer={<FloodsightFooter />}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Organization\",\"name\":\"Rankine Innovation Lab\",\"url\":\"https://rankineinnovationlab.com\",\"logo\":\"https://rankineinnovationlab.com/Images/rankine_logo.svg\",\"email\":\"admin@rankineinnovationlab.com\"}" }} />
      <FloodsightBody />
    </SiteShell>
  );
}

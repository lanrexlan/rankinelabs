import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import './page.css';
import AboutBody from './body';

export const metadata: Metadata = {
  "title": "About — Rankine Innovation Lab",
  "description": "Learn about Rankine Innovation Lab’s mission, values, and multidisciplinary team building practical intelligence for sustainable and resilient systems.",
  "alternates": {
    "canonical": "/about"
  },
  "openGraph": {
    "title": "About — Rankine Innovation Lab",
    "description": "Learn about Rankine Innovation Lab’s mission, values, and multidisciplinary team building practical intelligence for sustainable and resilient systems.",
    "url": "/about",
    "images": [
      "https://rankineinnovationlab.com/Images/about-hero-scientific-research.jpg"
    ],
    "type": "website"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "About — Rankine Innovation Lab",
    "description": "Learn about Rankine Innovation Lab’s mission, values, and multidisciplinary team building practical intelligence for sustainable and resilient systems.",
    "images": [
      "https://rankineinnovationlab.com/Images/about-hero-scientific-research.jpg"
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

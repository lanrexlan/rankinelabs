import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import './page.css';
import ResearchBody from './body';

export const metadata: Metadata = {
  "title": "Research & Projects — Rankine Innovation Lab",
  "description": "Explore Rankine Innovation Lab research projects and publications spanning AI, sustainable infrastructure, geotechnics, and environmental intelligence.",
  "alternates": {
    "canonical": "/research"
  },
  "openGraph": {
    "title": "Research & Projects — Rankine Innovation Lab",
    "description": "Explore Rankine Innovation Lab research projects and publications spanning AI, sustainable infrastructure, geotechnics, and environmental intelligence.",
    "url": "/research",
    "images": [
      "https://rankineinnovationlab.com/Images/research-hero-engineering-lab.jpg"
    ],
    "type": "website"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Research & Projects — Rankine Innovation Lab",
    "description": "Explore Rankine Innovation Lab research projects and publications spanning AI, sustainable infrastructure, geotechnics, and environmental intelligence.",
    "images": [
      "https://rankineinnovationlab.com/Images/research-hero-engineering-lab.jpg"
    ]
  }
};

export default function Page() {
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Organization\",\"name\":\"Rankine Innovation Lab\",\"url\":\"https://rankineinnovationlab.com\",\"logo\":\"https://rankineinnovationlab.com/Images/rankine_logo.svg\",\"email\":\"admin@rankineinnovationlab.com\"}" }} />
      <ResearchBody />
    </SiteShell>
  );
}

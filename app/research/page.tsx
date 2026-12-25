import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import './page.css';
import ResearchBody from './body';

export const metadata: Metadata = {
  "title": "Research & Projects | Rankine Innovation Lab",
  "description": "Research, publications and projects from Rankine Innovation Lab on AI, infrastructure, geotechnics and the environment.",
  "alternates": {
    "canonical": "/research"
  },
  "openGraph": {
    "title": "Research & Projects | Rankine Innovation Lab",
    "description": "Research, publications and projects from Rankine Innovation Lab on AI, infrastructure, geotechnics and the environment.",
    "url": "/research",
    "images": [
      "https://rankineinnovationlab.com/Images/cards/research.jpg?v=2"
    ],
    "type": "website"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Research & Projects | Rankine Innovation Lab",
    "description": "Research, publications and projects from Rankine Innovation Lab on AI, infrastructure, geotechnics and the environment.",
    "images": [
      "https://rankineinnovationlab.com/Images/cards/research.jpg?v=2"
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

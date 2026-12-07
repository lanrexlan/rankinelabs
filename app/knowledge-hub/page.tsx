import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import KnowledgeHubFooter from './footer';
import './page.css';
import KnowledgeHubBody from './body';

export const metadata: Metadata = {
  "title": "Knowledge Hub — Rankine Innovation Lab",
  "description": "Access explainers, frameworks, playbooks, and lab notes from Rankine Innovation Lab — practical knowledge for AI, sustainability, and smart agriculture.",
  "alternates": {
    "canonical": "/knowledge-hub"
  },
  "openGraph": {
    "title": "Knowledge Hub — Rankine Innovation Lab",
    "description": "Access explainers, frameworks, playbooks, and lab notes from Rankine Innovation Lab — practical knowledge for AI, sustainability, and smart agriculture.",
    "url": "/knowledge-hub",
    "images": [
      "https://rankineinnovationlab.com/Images/knowledge-hub-feature-ai-research.jpg"
    ],
    "type": "website"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Knowledge Hub — Rankine Innovation Lab",
    "description": "Access explainers, frameworks, playbooks, and lab notes from Rankine Innovation Lab — practical knowledge for AI, sustainability, and smart agriculture.",
    "images": [
      "https://rankineinnovationlab.com/Images/knowledge-hub-feature-ai-research.jpg"
    ]
  }
};

export default function Page() {
  return (
    <SiteShell footer={<KnowledgeHubFooter />}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Organization\",\"name\":\"Rankine Innovation Lab\",\"url\":\"https://rankineinnovationlab.com\",\"logo\":\"https://rankineinnovationlab.com/Images/rankine_logo.svg\",\"email\":\"admin@rankineinnovationlab.com\"}" }} />
      <KnowledgeHubBody />
    </SiteShell>
  );
}

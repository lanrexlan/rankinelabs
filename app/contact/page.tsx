import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import ContactFooter from './footer';
import './page.css';
import ContactBody from './body';

export const metadata: Metadata = {
  "title": "Contact — Rankine Innovation Lab",
  "description": "Contact Rankine Innovation Lab for partnerships, programmes, research collaboration, speaking invitations, and general enquiries.",
  "alternates": {
    "canonical": "/contact"
  },
  "openGraph": {
    "title": "Contact — Rankine Innovation Lab",
    "description": "Contact Rankine Innovation Lab for partnerships, programmes, research collaboration, speaking invitations, and general enquiries.",
    "url": "/contact",
    "images": [
      "https://rankineinnovationlab.com/Images/contact-hero-partnership-meeting.jpg"
    ],
    "type": "website"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Contact — Rankine Innovation Lab",
    "description": "Contact Rankine Innovation Lab for partnerships, programmes, research collaboration, speaking invitations, and general enquiries.",
    "images": [
      "https://rankineinnovationlab.com/Images/contact-hero-partnership-meeting.jpg"
    ]
  }
};

export default function Page() {
  return (
    <SiteShell footer={<ContactFooter />}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Organization\",\"name\":\"Rankine Innovation Lab\",\"url\":\"https://rankineinnovationlab.com\",\"logo\":\"https://rankineinnovationlab.com/Images/rankine_logo.svg\",\"email\":\"admin@rankineinnovationlab.com\"}" }} />
      <ContactBody />
    </SiteShell>
  );
}

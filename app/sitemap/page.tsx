import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = {
  title: "Sitemap — Rankine Innovation Lab",
  description: "Navigate all primary pages and resources across the Rankine Innovation Lab website using this structured sitemap overview.",
  alternates: { canonical: '/sitemap' },
};

export default function Page() {
  return (
    <LegalPage eyebrow="Legal" title="Sitemap" subtitle="A navigable overview of Rankine Innovation Lab pages, pathways, legal pages, and contact points.">
      <div className="doc-meta"><p>This page is provided for general information. If you have legal questions about your rights or obligations, please seek independent advice relevant to your jurisdiction.</p>
      <p><strong>Last updated:</strong>{' '}15 April 2026</p></div>
      <p>This page provides a simple overview of the main sections of the Rankine Innovation Lab website.</p>
      <p style={{ marginTop: ".65rem" }}>This HTML sitemap helps visitors navigate key sections of the website.</p>
      <section className="legal-section"><h2>1. Main pages</h2>
      <ul><li><Link href="/">Home</Link></li>
      <li><Link href="/about">About</Link></li>
      <li><Link href="/research">Research &amp; Project</Link></li>
      <li><Link href="/floodsight">FloodSight</Link></li>
      <li><Link href="/mycoloop">MycoLoop</Link></li>
      <li><Link href="/programmes">Programmes</Link></li>
      <li><Link href="/knowledge-hub">Knowledge Hub</Link></li>
      <li><Link href="/team">Team</Link></li>
      <li><Link href="/contact">Contact</Link></li></ul></section>
      <section className="legal-section"><h2>2. Legal</h2>
      <ul><li><Link href="/privacy">Privacy Notice</Link></li>
      <li><Link href="/terms">Terms of Use</Link></li>
      <li><Link href="/sitemap">Sitemap</Link></li></ul></section>
      <section className="legal-section"><h2>3. Featured navigation paths</h2>
      <ul><li><Link href="/research">AI for STEM Innovation</Link></li>
      <li><Link href="/research">Sustainability &amp; Circularity</Link></li>
      <li><Link href="/research">Smart Agriculture &amp; Food Security</Link></li>
      <li><Link href="/research">Cross-Disciplinary Innovation</Link></li>
      <li><Link href="/about">The Rankine Method</Link></li></ul></section>
      <section className="legal-section"><h2>4. Contact</h2>
      <ul><li>General enquiries:{' '}
      <a href="mailto:admin@rankineinnovationlab.com">admin@rankineinnovationlab.com</a></li>
      <li>Taiwo Ridwan:{' '}
      <a href="mailto:ridwan@rankineinnovationlab.com">ridwan@rankineinnovationlab.com</a></li>
      <li>Habeeb Adegoke:{' '}
      <a href="mailto:habeeb.adegoke@rankineinnovationlab.com">habeeb.adegoke@rankineinnovationlab.com</a></li></ul></section>
    </LegalPage>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = {
  title: "Terms of Use — Rankine Innovation Lab",
  description: "Review the Rankine Innovation Lab terms of use governing access to website content, intellectual property, and acceptable use conditions.",
  alternates: { canonical: '/terms' },
};

export default function Page() {
  return (
    <LegalPage eyebrow="Legal" title="Terms of Use" subtitle="The terms governing access to and use of Rankine Innovation Lab website content and services.">
      <div className="doc-meta"><p>This page is provided for general information. If you have legal questions about your rights or obligations, please seek independent advice relevant to your jurisdiction.</p>
      <p><strong>Last updated:</strong>{' '}15 April 2026</p></div>
      <p>These Terms of Use govern your access to and use of the Rankine Innovation Lab website.</p>
      <p style={{ marginTop: ".65rem" }}>By using this website, you agree to these Terms. If you do not agree, please do not use the site.</p>
      <section className="legal-section"><h2>1. About this website</h2>
      <p>Rankine Innovation Lab provides information about its work, programmes, research, partnerships, insights, and related activities.</p>
      <p>Unless expressly stated otherwise in a separate written agreement, the website is provided for general information and communication purposes only.</p></section>
      <section className="legal-section"><h2>2. Use of the site</h2>
      <p>You may use this website only for lawful purposes and in a way that does not infringe the rights of others, restrict their use of the site, or harm the website, its systems, or its content.</p>
      <p>You must not:</p>
      <ul><li>misuse the website</li>
      <li>attempt unauthorised access to the site, server, or connected systems</li>
      <li>copy, scrape, reproduce, republish, or distribute site content in a misleading or unauthorised way</li>
      <li>introduce malicious code or interfere with the site’s operation</li>
      <li>use the site in connection with unlawful, fraudulent, abusive, or harmful conduct</li></ul></section>
      <section className="legal-section"><h2>3. Intellectual property</h2>
      <p>Unless otherwise stated, the content on this website, including text, design, branding, graphics, logos, layouts, and original materials, belongs to Rankine Innovation Lab or is used with permission.</p>
      <p>You may view, download, or print limited portions of the website for personal, non-commercial, and informational use only, provided that you do not remove attribution, alter the material misleadingly, or claim it as your own.</p>
      <p>Any broader use requires prior written permission.</p></section>
      <section className="legal-section"><h2>4. Research, insights, and informational content</h2>
      <p>The content on this website is intended to share information about Rankine’s work, ideas, programmes, and areas of interest.</p>
      <p>It does not constitute legal, engineering, scientific, agricultural, investment, medical, or other professional advice, and should not be relied on as a substitute for obtaining advice tailored to your situation.</p>
      <p>Where the site discusses research, concepts, frameworks, or projects, that content is provided for general informational purposes unless a separate agreement says otherwise.</p></section>
      <section className="legal-section"><h2>5. Enquiries and communications</h2>
      <p>If you contact us through the website, you agree to provide information that is accurate and not misleading.</p>
      <p>We may retain and use your enquiry in line with our{' '}
      <Link href="/privacy">Privacy Notice</Link>.</p>
      <p>Submitting an enquiry does not create a partnership, advisory relationship, contractual engagement, or obligation on Rankine’s part unless and until a separate agreement is expressly made.</p></section>
      <section className="legal-section"><h2>6. Third-party links and external services</h2>
      <p>This website may contain links to third-party websites, platforms, or resources for convenience or reference.</p>
      <p>Rankine does not control and is not responsible for third-party websites, their content, availability, security, or privacy practices. Inclusion of a link does not necessarily imply endorsement.</p></section>
      <section className="legal-section"><h2>7. Availability and changes</h2>
      <p>We may update, change, suspend, or remove any part of the website at any time without notice.</p>
      <p>We do not guarantee that the website will always be available, uninterrupted, error-free, or compatible with every device, browser, or system.</p></section>
      <section className="legal-section"><h2>8. No warranties</h2>
      <p>To the fullest extent permitted by law, the website and its content are provided on an “as is” and “as available” basis.</p>
      <p>Rankine makes no warranty or representation that the site will always be accurate, complete, current, secure, or free from defects, viruses, or harmful components.</p></section>
      <section className="legal-section"><h2>9. Limitation of liability</h2>
      <p>To the fullest extent permitted by law, Rankine Innovation Lab will not be liable for any indirect, incidental, consequential, special, or punitive loss or damage arising from or connected with your use of, or inability to use, the website.</p>
      <p>Nothing in these Terms excludes liability that cannot lawfully be excluded.</p></section>
      <section className="legal-section"><h2>10. Privacy</h2>
      <p>Your use of the website is also subject to our{' '}
      <Link href="/privacy">Privacy Notice</Link>, which explains how we collect and use personal information.</p></section>
      <section className="legal-section"><h2>11. Changes to these Terms</h2>
      <p>We may update these Terms from time to time. The updated version will be posted on this page with a revised “Last updated” date. Continued use of the website after changes are posted will constitute acceptance of the updated Terms.</p></section>
      <section className="legal-section"><h2>12. Governing law</h2>
      <p>These Terms are governed by the laws of [insert governing law/jurisdiction before publishing], unless another mandatory law applies.</p>
      <p>Any disputes relating to these Terms or the website will be subject to the jurisdiction of the courts of [insert court/jurisdiction before publishing], unless applicable law requires otherwise.</p></section>
      <section className="legal-section"><h2>13. Contact</h2>
      <p>For questions about these Terms, contact:{' '}
      <a href="mailto:admin@rankineinnovationlab.com">admin@rankineinnovationlab.com</a>.</p></section>
    </LegalPage>
  );
}

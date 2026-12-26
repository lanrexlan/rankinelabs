import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = {
  title: "Privacy Policy | FloodSight Lagos",
  description: "How FloodSight Lagos collects, uses, and protects personal data for flood alert SMS messages, in line with the NDPR and NDPA.",
  alternates: { canonical: '/privacy' },
};

export default function Page() {
  return (
    <LegalPage eyebrow="Legal" title="Privacy Policy" subtitle="Effective date: 1 July 2026 · Last updated: 25 December 2026 · Applies to: FloodSight Lagos Flood Early Warning System" backHref="/floodsight" backLabel="Back to FloodSight">
      <div className="highlight-box">This policy explains how FloodSight collects, uses, and protects personal data in accordance with the{' '}
      <strong>Nigeria Data Protection Regulation 2019 (NDPR)</strong>{' '}and the Nigeria Data Protection Act 2023 (NDPA). We collect only what is necessary to deliver flood alert SMS messages and delete it after 12 months of inactivity.</div>
      <h2>1. Who We Are</h2>
      <p><strong>Data Controller:</strong>{' '}Rankine Innovation Lab, operating FloodSight Lagos, a flood early-warning system for Lagos State, Nigeria.</p>
      <p><strong>Contact:</strong>{' '}For all data privacy enquiries, write to{' '}
      <a href="mailto:admin@rankineinnovationlab.com">admin@rankineinnovationlab.com</a>{' '}with the subject line "FloodSight Data Privacy".</p>
      <h2>2. Data We Collect</h2>
      <p>When you subscribe to flood alerts, we collect and store the following:</p>
      <div className="legal-table"><table><thead><tr><th>Data item</th>
      <th>Required?</th>
      <th>Purpose</th></tr></thead>
      <tbody><tr><td>Phone number (E.164 format)</td>
      <td>Yes</td>
      <td>Deliver flood alert SMS messages to you</td></tr>
      <tr><td>Language</td>
      <td>No (optional)</td>
      <td>Send your alerts in English, Pidgin or Yoruba</td></tr>
      <tr><td>Name</td>
      <td>No (optional)</td>
      <td>Personalise alert messages</td></tr>
      <tr><td>Location (latitude / longitude)</td>
      <td>Yes</td>
      <td>Determine your local flood risk level and route alerts correctly</td></tr>
      <tr><td>Area name</td>
      <td>No (optional)</td>
      <td>Include a human-readable location in your alert messages</td></tr>
      <tr><td>Flood risk class</td>
      <td>Computed, not entered</td>
      <td>Determine when to send alerts for your specific location</td></tr>
      <tr><td>Consent timestamp</td>
      <td>Recorded automatically</td>
      <td>Demonstrate NDPR-compliant consent for processing</td></tr>
      <tr><td>Subscription date</td>
      <td>Recorded automatically</td>
      <td>Enforce 12-month retention policy</td></tr></tbody></table></div>
      <p>We do{' '}
      <strong>not</strong>{' '}collect: identity documents, financial information, device identifiers, IP addresses, or any special category data under the NDPR.</p>
      <h2>3. Legal Basis for Processing</h2>
      <p>We process your personal data on the basis of{' '} <strong>explicit consent</strong>{' '}(Section 2.2 of the NDPR). You provide this consent by ticking the consent checkbox on the subscription form. You may withdraw consent at any time (see Section 6, Your Rights).</p>
      <h2>4. How We Use Your Data</h2>
      <p>Your data is used exclusively to:</p>
      <ul><li>Send you SMS flood Watch or Warning alerts when your area is at elevated risk</li>
      <li>Determine the correct alert level for your specific location using our flood model</li>
      <li>Avoid sending you duplicate alerts on the same day</li></ul>
      <p>We do{' '}
      <strong>not</strong>{' '}use your data for marketing, profiling, research unrelated to flood alerting, or any automated decision-making that produces legal effects for you.</p>
      <h2>5. Data Processors (Third Parties)</h2>
      <p>We share your phone number with the following service providers solely to deliver SMS messages. They act as{' '}
      <strong>data processors</strong>{' '}on our behalf and are contractually required to protect your data:</p>
      <div className="legal-table"><table><thead><tr><th>Processor</th>
      <th>Role</th>
      <th>Data shared</th>
      <th>Location</th></tr></thead>
      <tbody><tr><td><a href="https://africastalking.com" target="_blank" rel="noopener">Africa's Talking</a></td>
      <td>SMS delivery</td>
      <td>Phone number, alert message text</td>
      <td>Kenya (regional offices in Nigeria)</td></tr>
      <tr><td><a href="https://supabase.com" target="_blank" rel="noopener">Supabase</a></td>
      <td>Database hosting</td>
      <td>All subscriber fields listed in Section 2</td>
      <td>EU West (Ireland), encrypted at rest and in transit</td></tr></tbody></table></div>
      <p>No other third parties receive your personal data. We never sell subscriber data.</p>
      <h2>6. Your Rights Under the NDPR</h2>
      <p>You have the following rights regarding your personal data:</p>
      <ul><li><strong>Right to unsubscribe / withdraw consent:</strong>{' '}Reply{' '} <strong>STOP</strong>{' '}to any alert SMS at any time. This immediately deactivates your subscription and stops all future messages.</li>
      <li><strong>Right of access:</strong>{' '}Request a copy of the data we hold about you by emailing{' '} <a href="mailto:admin@rankineinnovationlab.com">admin@rankineinnovationlab.com</a>.</li>
      <li><strong>Right to rectification:</strong>{' '}Re-subscribe with corrected information (your phone number is the unique key; resubscribing updates your record).</li>
      <li><strong>Right to erasure:</strong>{' '}Email us to request full deletion of your subscriber record. We will delete it within 7 days.</li>
      <li><strong>Right to lodge a complaint:</strong>{' '}You may complain to the{' '} <a href="https://ndpc.gov.ng" target="_blank" rel="noopener">Nigeria Data Protection Commission (NDPC)</a>{' '}if you believe we have not handled your data lawfully.</li></ul>
      <h2>7. Data Retention</h2>
      <p>We retain your subscriber record for as long as your subscription is active. If your subscription has been inactive (no alerts sent) for{' '}
      <strong>12 consecutive months</strong>, your record is automatically deactivated and marked for deletion. Full deletion occurs within 30 days of deactivation.</p>
      <p>Alert log records (which track that a message was sent, without repeating your personal data) are retained for 24 months to support system audit and validation.</p>
      <h2>8. Security</h2>
      <p>All subscriber data is stored in an encrypted PostgreSQL database (Supabase, hosted in EU West / Ireland). Access is restricted to the FloodSight API using a service-role key with row-level security enabled. Your phone number and location are never exposed via any public API endpoint.</p>
      <p>The only time your phone number leaves our database is when we instruct Africa's Talking to deliver an alert SMS. Only the phone number and message text are transmitted.</p>
      <h2>9. Children</h2>
      <p>This service is not directed at persons under 13 years of age. If you believe a child's data has been submitted without parental consent, please contact us for immediate deletion.</p>
      <h2>10. Changes to This Policy</h2>
      <p>If we change how we collect or use personal data, we will update this page and revise the "Last updated" date above. Existing subscribers will be notified by SMS of any material changes.</p>
      <h2>11. Contact</h2>
      <p>For any data protection question, access request, or erasure request, contact:<br /> <strong>Rankine Innovation Lab, FloodSight Data Privacy</strong> <br />Email:{' '} <a href="mailto:admin@rankineinnovationlab.com">admin@rankineinnovationlab.com</a> <br />We aim to respond within 5 business days.</p>
    </LegalPage>
  );
}

import Link from 'next/link';
import type { ReactNode } from 'react';
import SiteShell from './SiteShell';

export default function LegalPage({
  eyebrow,
  title,
  subtitle,
  backHref,
  backLabel,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  backHref?: string;
  backLabel?: string;
  children: ReactNode;
}) {
  return (
    <SiteShell>
      <section className="sec legal-sec" aria-labelledby="legalTitle">
        <div className="wrap legal-wrap">
          {backHref && (
            <Link href={backHref} className="text-link legal-back">
              <span aria-hidden="true">&larr;</span> {backLabel ?? 'Back'}
            </Link>
          )}
          <div className="sec-tag">
            <span className="idx">(Legal)</span>
            <span className="name">{eyebrow}</span>
          </div>
          <h1 className="legal-title" id="legalTitle">{title}</h1>
          {subtitle && <p className="legal-sub">{subtitle}</p>}
          <div className="legal-doc">{children}</div>
        </div>
      </section>
    </SiteShell>
  );
}

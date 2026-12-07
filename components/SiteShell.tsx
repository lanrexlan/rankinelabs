import type { ReactNode } from 'react';
import SiteNav from './SiteNav';
import SiteFooter from './SiteFooter';

export default function SiteShell({
  children,
  nav,
  footer,
  mainClassName,
}: {
  children: ReactNode;
  nav?: ReactNode;
  footer?: ReactNode;
  mainClassName?: string;
}) {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      {nav ?? <SiteNav />}
      <main id="main" className={mainClassName}>{children}</main>
      {footer ?? <SiteFooter />}
    </>
  );
}

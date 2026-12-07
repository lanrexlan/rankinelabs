'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { CONTACT_LINK, NAV_LINKS } from '@/lib/nav';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export type NavItem = { href: string; label: string; external?: boolean };

function isActive(pathname: string, href: string) {
  if (href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:')) return false;
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(href + '/');
}

export default function SiteNav({
  links = [...NAV_LINKS],
  cta = CONTACT_LINK,
  mobileLinks,
  brandHref = '/',
}: {
  links?: NavItem[];
  cta?: NavItem;
  mobileLinks?: NavItem[];
  brandHref?: string;
}) {
  const mobile = mobileLinks ?? [...links, cta];
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      lastFocused.current = document.activeElement as HTMLElement;
      const first = menuRef.current?.querySelector<HTMLElement>(FOCUSABLE);
      (first ?? menuRef.current)?.focus();
    } else if (lastFocused.current) {
      lastFocused.current.focus();
      lastFocused.current = null;
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== 'Tab' || !menuRef.current) return;
      const items = [
        ...menuRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
        buttonRef.current!,
      ].filter((el) => el.offsetParent !== null);
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, close]);

  return (
    <>
      <nav className="nav" id="mainNav" aria-label="Main navigation">
        <div className="wrap">
          <div className="nav-inner">
            <Link href={brandHref} className="nav-logo" aria-label="Rankine Innovation Lab">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/Images/rankine_logo.svg" className="nav-logo-icon" alt="" />
              <span className="nav-logo-text">
                Rankine<span>&reg;</span> Innovation Lab
              </span>
            </Link>
            <ul className="nav-links" role="list">
              {links.map((l) => (
                <li key={l.href + l.label}>
                  <NavAnchor item={l} pathname={pathname} />
                </li>
              ))}
              <li>
                <NavAnchor item={cta} pathname={pathname} className="nav-cta" />
              </li>
            </ul>
            <button
              ref={buttonRef}
              type="button"
              className={`hamburger${open ? ' open' : ''}`}
              id="hamburgerBtn"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobileMenu"
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>

      <div
        ref={menuRef}
        className={`mobile-menu${open ? ' open' : ''}`}
        id="mobileMenu"
        role="dialog"
        aria-label="Mobile navigation"
        aria-modal={open || undefined}
        tabIndex={-1}
      >
        {mobile.map((l) => (
          <NavAnchor key={l.href + l.label} item={l} pathname={pathname} onClick={close} tabIndex={open ? 0 : -1} />
        ))}
      </div>
    </>
  );
}

function NavAnchor({
  item,
  pathname,
  className,
  onClick,
  tabIndex,
}: {
  item: NavItem;
  pathname: string;
  className?: string;
  onClick?: () => void;
  tabIndex?: number;
}) {
  const active = isActive(pathname, item.href);
  const cls = [className, active && !className ? 'active-page' : ''].filter(Boolean).join(' ') || undefined;
  const common = { className: cls, onClick, tabIndex, 'aria-current': active ? ('page' as const) : undefined };
  if (item.external) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" {...common}>
        {item.label}
      </a>
    );
  }
  if (item.href.startsWith('/')) {
    return (
      <Link href={item.href} {...common}>
        {item.label}
      </Link>
    );
  }
  return (
    <a href={item.href} {...common}>
      {item.label}
    </a>
  );
}

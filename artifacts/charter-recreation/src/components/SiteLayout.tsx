import { useState, type ReactNode } from 'react';
import { Link, useLocation } from 'wouter';
import { ArrowRight, Menu, X } from 'lucide-react';

const navItems = [
  { href: '/services', label: 'Services' },
  { href: '/products', label: 'Products' },
  { href: '/industries', label: 'Industries' },
  { href: '/about', label: 'About' },
] as const;

export function BrandLogo({ className = '' }: { className?: string }) {
  return (
    <img
      className={`brand-logo ${className}`.trim()}
      src="/dfth-logo.png"
      alt="data factory TECH HUB"
      width={190}
      height={55}
      decoding="async"
    />
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner container">
        <Link href="/" className="brand" aria-label="Data Factory Tech Hub home" onClick={closeMenu}>
          <BrandLogo />
        </Link>
        <nav className={`main-nav${open ? ' is-open' : ''}`} aria-label="Main navigation">
          {navItems.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={location === href ? 'is-active' : undefined}
              onClick={closeMenu}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link className="header-cta" href="/#get-started" onClick={closeMenu}>
          Talk to us <ArrowRight size={14} />
        </Link>
        <button
          className="menu-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const columns = [
    {
      title: 'Services',
      links: [
        ['Software development', '/services'],
        ['Business systems', '/services'],
        ['Cybersecurity', '/services'],
        ['Networking & IT', '/services'],
      ],
    },
    {
      title: 'Products',
      links: [
        ['Music distribution', '/products/music-distribution'],
        ['Payment integration', '/products/payment-integration'],
        ['Clinic systems', '/products/clinic-systems'],
        ['School systems', '/products/school-systems'],
      ],
    },
    {
      title: 'Company',
      links: [
        ['Our story', '/about'],
        ['Industries', '/industries'],
        ['Careers', '/about'],
        ['Contact', '/#get-started'],
      ],
    },
    {
      title: 'Resources',
      links: [
        ['Case studies', '/industries'],
        ['Security', '/services'],
        ['Partners', '/about'],
        ['Help center', '/#get-started'],
      ],
    },
  ] as const;

  return (
    <footer className="footer footer-compact">
      <div className="footer-main container">
        <div className="footer-about">
          <Link href="/" className="brand" aria-label="Data Factory Tech Hub home">
            <BrandLogo className="brand-logo-footer" />
          </Link>
          <p>A technology hub for African business — software, systems, security and sound.</p>
          <div className="socials" aria-label="Social media">
            <span aria-label="Instagram">ig</span>
            <span aria-label="LinkedIn">in</span>
            <span aria-label="X">x</span>
          </div>
        </div>
        {columns.map(({ title, links }) => (
          <div className="footer-column" key={title}>
            <b>{title}</b>
            {links.map(([label, target]) => (
              <Link href={target} key={label}>{label}</Link>
            ))}
          </div>
        ))}
      </div>
      <div className="footer-legal container">
        <span>© 2026 Data Factory Tech Hub. All rights reserved.</span>
        <span>Built in Africa. Ready for the world.</span>
        <Link href="/">Back to top ↑</Link>
      </div>
      <div className="footer-word" aria-hidden="true">Data Factory</div>
    </footer>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  cta,
}: {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  cta?: { href: string; label: string };
}) {
  return (
    <section className="page-hero">
      <div className="page-hero-inner container">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="display">{title}</h1>
        <p>{lead}</p>
        {cta && (
          <Link className="btn-dark" href={cta.href}>
            {cta.label} <ArrowRight size={14} />
          </Link>
        )}
      </div>
    </section>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <main>
      <SiteHeader />
      {children}
      <SiteFooter />
    </main>
  );
}

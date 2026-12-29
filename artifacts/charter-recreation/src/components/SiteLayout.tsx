import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'wouter';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Boxes,
  Braces,
  ChevronDown,
  Code2,
  CreditCard,
  Globe2,
  GraduationCap,
  HeartPulse,
  Instagram,
  KeyRound,
  LockKeyhole,
  Mail,
  Menu,
  MessageCircle,
  Music,
  Network,
  ShieldCheck,
  Store,
  Terminal,
  Wallet,
  Webhook,
  X,
  type LucideIcon,
} from 'lucide-react';
import { projectPath, projects, type Project } from '@/data/projects';
import {
  AnimatePresence,
  MotionCard,
  PageTransition,
  Reveal,
  Stagger,
  StaggerItem,
  easeOut,
  fadeUp,
  heroStagger,
  motion,
  scaleIn,
} from '@/lib/motion';

/** Primary contact CTA — opens the Contact page. */
export function ContactLink({
  className,
  children,
  onNavigate,
}: {
  className?: string;
  children: ReactNode;
  onNavigate?: () => void;
}) {
  const [, navigate] = useLocation();

  return (
    <a
      className={className}
      href="/contact"
      role="link"
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        onNavigate?.();
        navigate('/contact');
      }}
    >
      {children}
    </a>
  );
}

type NavLinkItem = {
  title: string;
  desc: string;
  href: string;
  icon: LucideIcon;
};

type NavMenu = {
  id: 'services' | 'projects' | 'industries' | 'developers';
  label: string;
  href: string;
  items: NavLinkItem[];
};

const serviceNavItems: NavLinkItem[] = [
  { title: 'Quick jobs', desc: 'Websites, WhatsApp, networks and staff training.', href: '/quick-jobs', icon: Globe2 },
  { title: 'Software development', desc: 'Web, mobile and internal tools, end to end.', href: '/services', icon: Code2 },
  { title: 'Business systems', desc: 'Health, education and retail operations.', href: '/services', icon: Wallet },
  { title: 'Cybersecurity', desc: 'Encryption, access control and monitoring.', href: '/services', icon: ShieldCheck },
  { title: 'Networking & IT', desc: 'Reliable infrastructure and ongoing support.', href: '/services', icon: Network },
  { title: 'Payment integration', desc: 'PayChangu, cards and bank transfers.', href: '/services/payment-integration', icon: CreditCard },
  { title: 'Managed operations', desc: 'Run, monitor and improve after launch.', href: '/services', icon: LockKeyhole },
];

const projectIcons: Record<string, LucideIcon> = { shopfactorium: Store, formtally: GraduationCap, wardtally: HeartPulse, 'find-mabuku': BookOpen, sauti: Music };
const projectNavItems: NavLinkItem[] = projects.map((project) => ({
  title: project.name,
  desc: project.copy,
  href: projectPath(project.slug),
  icon: projectIcons[project.slug] ?? Boxes,
}));

const industryNavItems: NavLinkItem[] = [
  { title: 'Healthcare', desc: 'Clinics and hospitals — records in one system.', href: '/services/clinic-systems', icon: HeartPulse },
  { title: 'Education', desc: 'Fees, results and campus portals.', href: '/services/school-systems', icon: GraduationCap },
  { title: 'Payments & retail', desc: 'PayChangu and till systems, built in.', href: '/services/payment-integration', icon: CreditCard },
  { title: 'Music & media', desc: 'Distribution to every major store.', href: '/services/music-distribution', icon: Music },
  { title: 'Security-first orgs', desc: 'Protection locked down by design.', href: '/services/security-suite', icon: ShieldCheck },
  { title: 'Growing businesses', desc: 'One view of finance, people and delivery.', href: '/services/operations-hub', icon: BarChart3 },
];

const developerNavItems: NavLinkItem[] = [
  { title: 'APIs', desc: 'Versioned endpoints for payments, systems and media.', href: '/developers', icon: Braces },
  { title: 'Developer tools', desc: 'Consoles, keys and helpers for faster integration.', href: '/developers', icon: Terminal },
  { title: 'SDKs & libraries', desc: 'Client libraries for JS, Python and mobile.', href: '/developers', icon: Boxes },
  { title: 'Webhooks', desc: 'Signed events pushed into your stack in real time.', href: '/developers', icon: Webhook },
  { title: 'Sandbox & testing', desc: 'Test keys and sample payloads before go-live.', href: '/developers', icon: KeyRound },
  { title: 'Docs & guides', desc: 'OpenAPI reference, quickstarts and recipes.', href: '/developers', icon: BookOpen },
];

const navMenus: NavMenu[] = [
  { id: 'services', label: 'Services', href: '/services', items: serviceNavItems },
  { id: 'projects', label: 'Projects', href: '/projects', items: projectNavItems },
  { id: 'industries', label: 'Industries', href: '/industries', items: industryNavItems },
  { id: 'developers', label: 'Developers', href: '/developers', items: developerNavItems },
];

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
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<NavMenu['id'] | null>(null);
  const [mobileSection, setMobileSection] = useState<NavMenu['id'] | null>(null);
  const [location] = useLocation();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openMenu = (id: NavMenu['id']) => {
    clearCloseTimer();
    setActiveMenu(id);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => setActiveMenu(null), 140);
  };

  const closeAll = () => {
    clearCloseTimer();
    setActiveMenu(null);
    setMobileOpen(false);
    setMobileSection(null);
  };

  useEffect(() => {
    closeAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };
    const onPointer = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setActiveMenu(null);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onPointer);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onPointer);
      clearCloseTimer();
    };
  }, []);

  const active = navMenus.find((menu) => menu.id === activeMenu) ?? null;

  return (
    <motion.header
      ref={headerRef}
      className={`site-header${activeMenu ? ' has-dropdown' : ''}${mobileOpen ? ' is-mobile-open' : ''}`}
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: easeOut }}
      onMouseLeave={scheduleClose}
    >
      <div className="header-inner container" onMouseEnter={clearCloseTimer}>
        <Link href="/" className="brand" aria-label="Data Factory Tech Hub home" onClick={closeAll}>
          <BrandLogo />
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          <div className="nav-pill">
            {navMenus.map((menu) => {
              const isOpen = activeMenu === menu.id;
              const isActive = location === menu.href || location.startsWith(`${menu.href}/`);
              return (
                <div
                  key={menu.id}
                  className={`nav-item${isOpen ? ' is-open' : ''}${isActive ? ' is-active' : ''}`}
                  onMouseEnter={() => openMenu(menu.id)}
                  onFocus={() => openMenu(menu.id)}
                >
                  <button
                    type="button"
                    className="nav-trigger"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() => setActiveMenu(isOpen ? null : menu.id)}
                  >
                    <span>{menu.label}</span>
                    <ChevronDown size={14} className="nav-chevron" aria-hidden="true" />
                  </button>
                </div>
              );
            })}
            <Link
              href="/about"
              className={`nav-link${location === '/about' ? ' is-active' : ''}`}
              onClick={closeAll}
            >
              About
            </Link>
            <Link
              href="/about#team"
              className="nav-link"
              onClick={closeAll}
            >
              Team
            </Link>
            <Link
              href="/contact"
              className={`nav-link${location === '/contact' ? ' is-active' : ''}`}
              onClick={closeAll}
            >
              Contact
            </Link>
          </div>
        </nav>

        <ContactLink className="header-cta" onNavigate={closeAll}>
          Talk to us <ArrowRight size={14} />
        </ContactLink>

        <button
          className="menu-toggle"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((value) => !value)}
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="nav-dropdown"
            key={active.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.28, ease: easeOut }}
            onMouseEnter={clearCloseTimer}
            onMouseLeave={scheduleClose}
          >
            <div className="nav-dropdown-inner container">
              <div className="nav-dropdown-head">
                <div>
                  <span className="eyebrow">{active.label}</span>
                  <p>Choose what you need — or browse the full {active.label.toLowerCase()} page.</p>
                </div>
                <Link className="nav-dropdown-all" href={active.href} onClick={closeAll}>
                  View all {active.label.toLowerCase()} <ArrowRight size={14} />
                </Link>
              </div>
              <div className={`nav-dropdown-grid nav-dropdown-grid-${active.id}`}>
                {active.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link key={item.title} href={item.href} className="nav-dropdown-card" onClick={closeAll}>
                      <span className="nav-dropdown-icon"><Icon size={18} /></span>
                      <span className="nav-dropdown-copy">
                        <strong>{item.title}</strong>
                        <small>{item.desc}</small>
                      </span>
                      <ArrowRight size={14} className="nav-dropdown-arrow" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: easeOut }}
          >
            {navMenus.map((menu) => {
              const expanded = mobileSection === menu.id;
              return (
                <div key={menu.id} className={`mobile-nav-section${expanded ? ' is-open' : ''}`}>
                  <button
                    type="button"
                    className="mobile-nav-trigger"
                    aria-expanded={expanded}
                    onClick={() => setMobileSection(expanded ? null : menu.id)}
                  >
                    <span>{menu.label}</span>
                    <ChevronDown size={16} />
                  </button>
                  <AnimatePresence initial={false}>
                    {expanded && (
                      <motion.div
                        className="mobile-nav-panel"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: easeOut }}
                      >
                        {menu.items.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link key={item.title} href={item.href} className="mobile-nav-link" onClick={closeAll}>
                              <span className="nav-dropdown-icon"><Icon size={16} /></span>
                              <span>
                                <strong>{item.title}</strong>
                                <small>{item.desc}</small>
                              </span>
                            </Link>
                          );
                        })}
                        <Link className="mobile-nav-all" href={menu.href} onClick={closeAll}>
                          View all {menu.label.toLowerCase()} <ArrowRight size={14} />
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
            <Link href="/about" className="mobile-nav-simple" onClick={closeAll}>About</Link>
            <Link href="/about#team" className="mobile-nav-simple" onClick={closeAll}>Team</Link>
            <Link href="/contact" className="mobile-nav-simple" onClick={closeAll}>Contact</Link>
            <ContactLink className="btn-dark mobile-nav-cta" onNavigate={closeAll}>
              Talk to us <ArrowRight size={14} />
            </ContactLink>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

const contactChannels = [
  {
    label: 'WhatsApp',
    value: '0991 688 602',
    href: 'https://wa.me/265991688602',
    detail: 'Chat with us anytime',
    icon: MessageCircle,
  },
  {
    label: 'Email',
    value: 'calyxchisiza@gmail.com',
    href: 'mailto:calyxchisiza@gmail.com',
    detail: 'Send a project brief',
    icon: Mail,
  },
  {
    label: 'Instagram',
    value: '@data_factory_tech_hub',
    href: 'https://instagram.com/data_factory_tech_hub',
    detail: 'Follow our work',
    icon: Instagram,
  },
] as const;

export function TalkToUs({ id = 'get-started' }: { id?: string }) {
  return (
    <section className="talk-to-us section-pad" id={id}>
      <div className="container talk-to-us-inner">
        <Reveal className="talk-to-us-copy">
          <span className="eyebrow">Talk to us</span>
          <h2 className="display">Ready when<br />you are.</h2>
          <p>
            Share the problem, the project, or the idea. Reach us on WhatsApp, email, or Instagram —
            or open the contact page to send a full brief.
          </p>
          <ContactLink className="btn-dark talk-to-us-cta">
            Go to contact <ArrowRight size={14} />
          </ContactLink>
        </Reveal>
        <Stagger className="talk-to-us-grid" fast>
          {contactChannels.map((channel) => {
            const Icon = channel.icon;
            return (
              <StaggerItem key={channel.label}>
                <a
                  className="talk-card"
                  href={channel.href}
                  target={channel.href.startsWith('http') ? '_blank' : undefined}
                  rel={channel.href.startsWith('http') ? 'noreferrer noopener' : undefined}
                >
                  <span className="talk-card-icon"><Icon size={20} /></span>
                  <span className="talk-card-copy">
                    <small>{channel.label}</small>
                    <strong>{channel.value}</strong>
                    <span>{channel.detail}</span>
                  </span>
                  <ArrowRight size={15} className="talk-card-arrow" />
                </a>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

/** The newest projects, then the full list. */
export const projectFooterLinks: [string, string][] = [
  ...projects.slice(0, 4).map((project): [string, string] => [project.name, projectPath(project.slug)]),
  ['All projects', '/projects'],
];

export function ProjectStatus({ status }: { status: Project['status'] }) {
  return <span className={`project-status${status === 'Live' ? ' is-live' : ''}`}>{status}</span>;
}

export function SiteFooter({ showContact = true }: { showContact?: boolean }) {
  const columns = [
    {
      title: 'Services',
      links: [
        ['Quick jobs', '/quick-jobs'],
        ['Software development', '/services'],
        ['Business systems', '/services'],
        ['Cybersecurity', '/services'],
        ['Networking & IT', '/services'],
      ],
    },
    {
      title: 'Projects',
      links: projectFooterLinks,
    },
    {
      title: 'Company',
      links: [
        ['Our story', '/about'],
        ['Team', '/about#team'],
        ['Industries', '/industries'],
        ['Careers', '/about'],
        ['Contact', '/contact'],
      ],
    },
    {
      title: 'Developers',
      links: [
        ['APIs', '/developers'],
        ['Tools & SDKs', '/developers'],
        ['Webhooks', '/developers'],
        ['Docs', '/developers'],
      ],
    },
  ] as const;

  return (
    <>
      {showContact ? <TalkToUs /> : null}
      <footer className="footer footer-compact">
        <div className="footer-main container">
          <div className="footer-about">
            <Link href="/" className="brand" aria-label="Data Factory Tech Hub home">
              <BrandLogo className="brand-logo-footer" />
            </Link>
            <p>A technology hub for African business — software, systems, security and sound.</p>
            <div className="socials" aria-label="Social media">
              <a href="https://instagram.com/data_factory_tech_hub" target="_blank" rel="noreferrer noopener" aria-label="Instagram">ig</a>
              <a href="mailto:calyxchisiza@gmail.com" aria-label="Email">em</a>
              <a href="https://wa.me/265991688602" target="_blank" rel="noreferrer noopener" aria-label="WhatsApp">wa</a>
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
    </>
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
      <div className="motion-orb motion-orb-a" aria-hidden="true" />
      <div className="motion-orb motion-orb-b" aria-hidden="true" />
      <div className="page-hero-inner container">
        <Stagger variants={heroStagger}>
          <StaggerItem><span className="eyebrow">{eyebrow}</span></StaggerItem>
          <StaggerItem><h1 className="display">{title}</h1></StaggerItem>
          <StaggerItem><p>{lead}</p></StaggerItem>
          {cta && (
            <StaggerItem>
              {cta.href === '/contact' || cta.href.includes('get-started') ? (
                <ContactLink className="btn-dark">
                  {cta.label} <ArrowRight size={14} />
                </ContactLink>
              ) : (
                <Link className="btn-dark" href={cta.href}>
                  {cta.label} <ArrowRight size={14} />
                </Link>
              )}
            </StaggerItem>
          )}
        </Stagger>
      </div>
    </section>
  );
}

export function PageShell({
  children,
  showContact = true,
}: {
  children: ReactNode;
  showContact?: boolean;
}) {
  return (
    <PageTransition>
      <main>
        <SiteHeader />
        {children}
        <SiteFooter showContact={showContact} />
      </main>
    </PageTransition>
  );
}

export function AnimatedGrid({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Stagger className={className} amount={0.12}>
      {children}
    </Stagger>
  );
}

export function AnimatedCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <MotionCard className={className}>
      {children}
    </MotionCard>
  );
}

export function AnimatedSection({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <Reveal className={className} delay={delay} variants={fadeUp}>
      {children}
    </Reveal>
  );
}

export function AnimatedMedia({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={className} variants={scaleIn} amount={0.3}>
      {children}
    </Reveal>
  );
}

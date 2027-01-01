import { useState } from 'react';
import { Link } from 'wouter';
import {
  Activity, ArrowDownLeft, ArrowRight, ArrowUpRight, BarChart3, Check,
  CircleHelp, Code2, FileText, Fingerprint, Globe2, Home,
  LockKeyhole, MoreHorizontal, Music, ShieldCheck, Smartphone,
  Sparkles, UserRound, Users, Wallet,
} from 'lucide-react';
import { BrandLogo, SiteHeader, TalkToUs, projectFooterLinks, serviceFooterLinks } from '@/components/SiteLayout';
import { projects } from '@/data/projects';
import { servicePath, services } from '@/data/services';
import { TeamSection } from '@/components/TeamSection';
import {
  AliveTilt, CountUp, PageTransition, ProgressFill, Reveal, SoftFloat, Stagger,
  StaggerItem, cardEnter, cardHover, cardTap, easeOut, fadeUp, heroStagger,
  motion, scaleIn, slideInLeft, slideInRight,
} from '@/lib/motion';

type PhoneVariant = 'dashboard' | 'release' | 'catalog' | 'finance' | 'projects' | 'security';
type PhoneProps = { variant?: PhoneVariant; className?: string };

function Mark({ dark = false }: { dark?: boolean }) {
  return <span className={`brand-mark${dark ? ' brand-mark-light' : ''}`} aria-hidden="true"><i /><i /><i /></span>;
}

function Hero({ footer = false }: { footer?: boolean }) {
  return (
    <section className={`hero${footer ? ' hero-footer' : ''}`} id={footer ? undefined : 'top'}>
      <motion.div
        className="motion-orb motion-orb-hero-a"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: easeOut }}
      />
      <motion.div
        className="motion-orb motion-orb-hero-b"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.1, ease: easeOut }}
      />
      <div className="hero-inner container">
        <div className="hero-copy">
          <motion.div
            className="hero-symbols"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.6, ease: easeOut }}
          >
            <SoftFloat className="coin coin-code hero-code" amplitude={5} durationMs={7200} aria-hidden="true">
              <b>&lt;/&gt;</b>
            </SoftFloat>
            <SoftFloat className="coin coin-brand hero-brand" amplitude={4} durationMs={8000} delay={0.5} aria-hidden="true">
              <Mark />
            </SoftFloat>
          </motion.div>
          <Stagger variants={heroStagger}>
            <StaggerItem variants={fadeUp}>
              <h1 className="display">Make<br /><span className="hero-line">technology</span><br />move<span className="hero-dot">.</span></h1>
            </StaggerItem>
            <StaggerItem variants={fadeUp}>
              <div className="hero-bottom">
                <p>Software, websites, systems, networks, security and training. One partner for wherever your business goes.</p>
                <Link className="btn-dark" href="/services">Explore Data Factory <ArrowRight size={14} /></Link>
              </div>
            </StaggerItem>
          </Stagger>
        </div>
        {footer ? (
          <Reveal variants={scaleIn} className="final-phone" delay={0.35}><Phone variant="dashboard" /></Reveal>
        ) : (
          <Reveal variants={scaleIn} className="hero-art" delay={0.28} aria-label="Data Factory platform card illustration">
            <SoftFloat className="coin coin-sound hero-sound" amplitude={4} durationMs={7600} delay={0.3} aria-hidden="true">
              ♪
            </SoftFloat>
            <SoftFloat amplitude={3} durationMs={9000}>
              <AliveTilt max={10} gloss>
                <div className="hero-card">
                  <div className="hero-card-top"><Mark dark /><span>Data Factory</span></div>
                  <span className="card-chip" />
                  <div className="hero-card-bottom"><span>DFT</span><small>•••• 2048</small></div>
                </div>
              </AliveTilt>
            </SoftFloat>
            <SoftFloat className="hero-orb" amplitude={3} durationMs={10000} delay={0.4}>
              <span>◎</span>
            </SoftFloat>
            <motion.div
              className="hero-art-note"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5, ease: easeOut }}
            >
              <span className="online-dot pulse-dot" /> Systems, in motion
            </motion.div>
          </Reveal>
        )}
      </div>
      {!footer && (
        <Reveal className="hero-foot container" delay={0.55}>
          <span>BUILD · RUN · SCALE</span><span>01 to 04</span>
        </Reveal>
      )}
    </section>
  );
}

function Phone({ variant = 'dashboard', className = '' }: PhoneProps) {
  const titles: Record<PhoneVariant, string> = {
    dashboard: 'Good morning',
    release: 'New release',
    catalog: 'Your catalog',
    finance: 'Revenue',
    projects: 'Projects',
    security: 'Security',
  };
  const isMusic = variant === 'release' || variant === 'catalog';
  return (
  <AliveTilt className="alive-phone" max={8} gloss>
  <div className={`phone ${className}`} aria-label={`${titles[variant]} app screen`}>
    <div className="phone-screen">
      <div className="phone-status"><span>9:41</span><span>●●● ◖</span></div>
      <div className="phone-nav"><span className="phone-logo"><Mark /></span><MoreHorizontal size={18} /></div>
      <div className="phone-title">{titles[variant]}</div>
      {variant === 'dashboard' && <>
        <div className="balance-card"><small>SAMPLE CLINIC</small><strong>128</strong><div className="balance-line"><span>Patient visits today</span><span>Live</span></div></div>
        <div className="quick-actions"><span><i><Users /></i>Patients</span><span><i><FileText /></i>Billing</span><span><i><BarChart3 /></i>Reports</span></div>
        <div className="phone-small-label">RECENT ACTIVITY <span>See all</span></div>
        <div className="transaction"><b className="merchant-icon">A</b><span>Amina W.<small>Check-in · 10:42 AM</small></span><strong className="incoming">Paid</strong></div>
        <div className="transaction"><b className="merchant-icon pale">L</b><span>Lab request<small>Yesterday</small></span><strong>Sent</strong></div>
      </>}
      {variant === 'release' && <>
        <div className="release-cover"><span>NEW EP</span><b>Neon City</b><small>Kito &amp; The Wave</small></div>
        <div className="phone-small-label">DISTRIBUTE TO <span>All stores</span></div>
        <div className="platform-list">{([['S', 'Spotify'], ['A', 'Apple Music'], ['B', 'Boomplay'], ['Am', 'Audiomack']] as const).map(([logo, name]) => <div className="platform" key={name}><b className="platform-logo">{logo}</b><span>{name}<small>Ready to deliver</small></span><Check size={12} /></div>)}</div>
        <button className="phone-action">Release everywhere <ArrowRight size={14} /></button>
      </>}
      {variant === 'catalog' && <>
        <div className="balance-card"><small>SAMPLE ARTIST · THIS MONTH</small><strong>1.2M</strong><div className="balance-line"><span>Plays</span><span>+24%</span></div></div>
        <div className="phone-small-label">TOP TRACKS <span>See all</span></div>
        <div className="transaction"><b className="merchant-icon">N</b><span>Neon City<small>Spotify · 420k streams</small></span><strong className="incoming">+$640</strong></div>
        <div className="transaction"><b className="merchant-icon pale">K</b><span>Kilimanjaro<small>Boomplay · 310k streams</small></span><strong className="incoming">+$480</strong></div>
        <div className="transaction"><b className="merchant-icon">S</b><span>Sunrise FM<small>Apple Music · 96k streams</small></span><strong className="incoming">+$120</strong></div>
      </>}
      {variant === 'finance' && <>
        <div className="balance-card"><small>SAMPLE SCHOOL · THIS MONTH</small><strong>K8.4<span>M</span></strong><div className="balance-line"><span>Fees collected</span><span>+18%</span></div></div>
        <div className="quick-actions"><span><i><ArrowDownLeft /></i>Income</span><span><i><ArrowUpRight /></i>Expenses</span><span><i><FileText /></i>Reports</span></div>
        <div className="phone-small-label">RECENT ACTIVITY <span>See all</span></div>
        <div className="transaction"><b className="merchant-icon">T</b><span>Term 2 fees<small>Today, 9:18 AM</small></span><strong className="incoming">+K240,000</strong></div>
        <div className="transaction"><b className="merchant-icon pale">S</b><span>Supplier invoice<small>Yesterday</small></span><strong>−K86,000</strong></div>
      </>}
      {variant === 'projects' && <>
        <div className="balance-card"><small>OUR PROJECTS</small><strong>{projects.length}<span> projects</span></strong><div className="balance-line"><span>Open each one</span><span>Online</span></div></div>
        <div className="phone-small-label">ACTIVE WORK <span>See all</span></div>
        {projects.slice(0, 3).map((project) => (
          <div className="project-row" key={project.slug}>
            <span><b>{project.name}</b><small>{project.status}</small></span>
          </div>
        ))}
      </>}
      {variant === 'security' && <>
        <div className="balance-card"><small>SAMPLE SECURITY SCREEN</small><strong>All clear</strong><div className="balance-line"><span>Last scan · 2 min ago</span><span>Protected</span></div></div>
        <div className="quick-actions"><span><i><Fingerprint /></i>2FA</span><span><i><Smartphone /></i>Devices</span><span><i><FileText /></i>Logs</span></div>
        <div className="phone-small-label">RECENT ACTIVITY <span>See all</span></div>
        <div className="transaction"><b className="merchant-icon pale">!</b><span>Sign-in blocked<small>Lagos · 03:12 AM</small></span><strong>Blocked</strong></div>
        <div className="transaction"><b className="merchant-icon">B</b><span>Backup complete<small>Yesterday</small></span><strong className="incoming">Secure</strong></div>
      </>}
      <div className="phone-tab"><span className="selected"><Home />Home</span><span>{isMusic ? <Music /> : <Activity />}{isMusic ? 'Library' : 'Systems'}</span><span><UserRound />You</span></div>
    </div>
  </div>
  </AliveTilt>
  );
}

function HubIntro() {
  return (
    <section className="intro section-pad container" id="wallet">
      <Reveal variants={slideInLeft} className="intro-copy">
        <span className="eyebrow">Technology, delivered</span>
        <h2 className="display">One place for<br />everything.</h2>
        <p className="intro-statement">The one technology partner your business will ever need.</p>
        <p className="body-copy">From the software your team uses every day to the payments behind it, we design, build and run the systems that keep your business moving.</p>
        <Link className="text-link" href="/services">Explore our services <ArrowRight size={15} /></Link>
      </Reveal>
      <Reveal variants={slideInRight} className="intro-device">
        <SoftFloat className="soft-disc" amplitude={4} durationMs={9000} />
        <Phone variant="dashboard" className="intro-phone" />
        <motion.div
          className="phone-float-label"
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.55, ease: easeOut }}
        >
          <span className="label-icon"><Check size={13} /></span>
          <span><b>You&rsquo;re all set</b><small>Your systems are live</small></span>
        </motion.div>
      </Reveal>
    </section>
  );
}

function WhatWeDo() {
  return (
    <section className="section-pad container what-we-do" aria-labelledby="what-we-do-title">
      <Reveal className="page-section-head">
        <span className="eyebrow">Services</span>
        <h2 className="display" id="what-we-do-title">What we do.</h2>
      </Reveal>
      <Stagger className="svc-tiles" amount={0.12} fast>
        {services.map((service) => (
          <motion.div key={service.slug} variants={fadeUp}>
            <Link href={servicePath(service.slug)}>
              <service.icon size={22} aria-hidden="true" />
              <strong>{service.title}</strong>
              <small>{service.items.slice(0, 3).map((item) => item.name).join(', ')}</small>
            </Link>
          </motion.div>
        ))}
      </Stagger>
    </section>
  );
}

const partnerLogos = [
  { name: 'Spotify', src: '/logos/spotify.svg', className: 'partner-logo-spotify' },
  { name: 'Apple Music', src: '/logos/apple-music.svg', className: 'partner-logo-apple' },
  { name: 'YouTube Music', src: '/logos/youtube-music.svg', className: 'partner-logo-youtube' },
  { name: 'Audiomack', src: '/logos/audiomack.svg', className: 'partner-logo-audiomack' },
  { name: 'Boomplay', src: '/logos/boomplay.svg', className: 'partner-logo-boomplay' },
  { name: 'PayChangu', src: '/logos/paychangu.png', className: 'partner-logo-paychangu' },
] as const;

function Logos() {
  return (
    <section className="logo-strip container" aria-label="Distribution and payment platforms">
      <Reveal><span className="eyebrow">PayChangu for payments. Music stores are planned.</span></Reveal>
      <Stagger className="logo-row" fast>
        {partnerLogos.map((logo) => (
          <StaggerItem key={logo.name}>
            <motion.span
              className={`partner-logo ${logo.className}`}
              title={logo.name}
              whileHover={cardHover}
            >
              <img src={logo.src} alt={logo.name} loading="lazy" decoding="async" />
              {logo.name !== 'Boomplay' && logo.name !== 'PayChangu' ? (
                <span className="partner-logo-name">{logo.name}</span>
              ) : null}
            </motion.span>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

function Distribution() {
  return (
    <section className="transfer section-pad" id="transfer">
      <Reveal className="transfer-top container">
        <div><span className="eyebrow">Music releases</span><h2 className="display">Your sound,<br />ready to go.</h2></div>
        <p className="body-copy">Prepare a release in one place: the songs, the credits and the artwork. Delivery to music stores is planned. <Link className="text-link" href="/services/music-distribution" style={{ display: 'inline-flex', marginTop: 12 }}>Discover more <ArrowRight size={15} /></Link></p>
      </Reveal>
      <Reveal className="transfer-stage" variants={scaleIn}>
        <motion.span
          className="transfer-word"
          animate={{ opacity: [0.08, 0.14, 0.08], x: [0, 8, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        >
          RELEASE
        </motion.span>
        <div className="transfer-phone transfer-phone-back"><Phone variant="catalog" /></div>
        <div className="transfer-phone transfer-phone-front"><Phone variant="release" /></div>
        <SoftFloat className="transfer-bubble" amplitude={4} durationMs={6500}>
          <Music size={20} /><span>Release details</span><b>In one place</b>
        </SoftFloat>
      </Reveal>
      <Stagger className="feature-points container">
        {([['01', 'Prepare your release', 'Put the songs, credits and artwork together before release day.', <Globe2 />], ['02', 'Keep your rights', 'Your masters and splits stay yours, documented and transparent.', <ShieldCheck />], ['03', 'Stores come next', 'Sending music to stores and following streams is planned.', <BarChart3 />]] as const).map(([n, title, copy, icon]) => (
          <StaggerItem as="article" className="point" key={title} variants={cardEnter}>
            <span className="point-icon">{icon}</span><small>{n}</small><h3>{title}</h3><p>{copy}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

const scenarios = [
  {
    name: 'A clinic goes paperless',
    tab: 'Healthcare',
    category: 'HEALTHCARE',
    headline: 'Records, billing and care in one system.',
    cls: 'scenario-trip',
    img: '/dfth-health-systems.jpg',
    href: '/services/clinic-systems',
    cta: 'Explore Clinics',
  },
  {
    name: 'A campus connects',
    tab: 'Education',
    category: 'EDUCATION',
    headline: 'Fees, results and parents in one portal.',
    cls: 'scenario-dinner',
    img: '/dfth-education-systems.jpg',
    href: '/services/school-systems',
    cta: 'Explore Schools',
  },
  {
    name: 'Payments at the till',
    tab: 'Payments',
    category: 'PAYMENTS',
    headline: 'PayChangu, cards and payouts, built in.',
    cls: 'scenario-daily',
    img: '/dfth-payment-integration.jpg',
    href: '/services/payment-integration',
    cta: 'Explore Payments',
  },
  {
    name: 'Your sound, worldwide',
    tab: 'Music',
    category: 'MUSIC',
    headline: 'Songs, credits and artwork, ready for release.',
    cls: 'scenario-market',
    img: '/dfth-music-artist.jpg',
    href: '/services/music-distribution',
    cta: 'Explore Music',
  },
  {
    name: 'Your data, protected',
    tab: 'Security',
    category: 'SECURITY',
    headline: 'Encryption and access, locked down by design.',
    cls: 'scenario-together',
    img: '/dfth-cybersecurity.jpg',
    href: '/services/security-suite',
    cta: 'Explore Security',
  },
] as const;

function IndustryGallery() {
  const [active, setActive] = useState(0);

  const select = (index: number) => {
    setActive(index);
    const panel = document.getElementById(`scenario-panel-${index}`);
    panel?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };

  return (
    <section className="scenarios section-pad" id="rewards">
      <Reveal className="container scenario-heading">
        <div>
          <span className="eyebrow">Built for Africa</span>
          <h2 className="display">Built for every industry.</h2>
          <p className="scenario-lead">
            Find the system that fits your industry, with the right tools for clinics, campuses, payments, music and security.
          </p>
        </div>
        <div className="scenario-tabs" role="tablist" aria-label="Industries">
          {scenarios.map((item, i) => (
            <button
              key={item.tab}
              type="button"
              role="tab"
              aria-selected={active === i}
              className={`scenario-tab${active === i ? ' is-active' : ''}`}
              onClick={() => select(i)}
            >
              {item.tab}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="scenario-rail container" id="scenario-cards">
        {scenarios.map((item, i) => {
          const isActive = active === i;
          return (
            <motion.article
              key={item.name}
              id={`scenario-panel-${i}`}
              className={`scenario-panel ${item.cls}${isActive ? ' is-active' : ''}`}
              role="tabpanel"
              aria-hidden={!isActive}
              initial={false}
              animate={{ flexGrow: isActive ? 4.2 : 0.85 }}
              transition={{ duration: 0.48, ease: easeOut }}
              onClick={() => select(i)}
              onMouseEnter={() => setActive(i)}
            >
              <img className="scenario-panel-img" src={item.img} alt="" />
              <div className="scenario-panel-shade" />
              <span className="scenario-panel-label">{item.category}</span>
              <div className="scenario-panel-content">
                <small>{item.category}</small>
                <h3>{item.headline}</h3>
                <Link
                  className="scenario-panel-cta"
                  href={item.href}
                  onClick={(e) => e.stopPropagation()}
                >
                  {item.cta} <ArrowRight size={15} />
                </Link>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

function ServiceStories() {
  const stories = [
    { title: 'Your idea, built end to end.', copy: 'Web, mobile and internal tools, designed, engineered and shipped by a team that stays long after launch.', meta: 'Web · Mobile · Internal tools', value: projects.length, suffix: '', decimals: 0, sub: 'projects you can open today', img: '/dfth-tech-team.jpg', tag: 'BUILD' },
    { title: 'Your business, finally in sync.', copy: 'Health, education or retail: one system for records, billing, staff and decisions, built around how your team actually works.', meta: 'Health · Education · Retail', value: 360, suffix: '°', decimals: 0, sub: 'one view of operations', img: '/dfth-operations-team.jpg', tag: 'RUN' },
    { title: 'Payments, wired into your systems.', copy: 'PayChangu, cards and bank transfers, integrated into the software you already run, with reconciliation handled.', meta: 'PayChangu · Cards · Bank', value: 2, suffix: '', decimals: 0, sub: 'mobile money networks, Airtel Money and TNM Mpamba', img: '/dfth-payment-integration.jpg', tag: 'GET PAID' },
  ];
  return (
    <section className="stories-wrap container" id="business">
      {stories.map((story, i) => (
        <article className={`story story-${i + 1}`} key={story.title}>
          <Reveal variants={i % 2 ? slideInRight : slideInLeft} className="story-copy">
            <span className="eyebrow">{story.tag}</span>
            <h2 className="display">{story.title}</h2>
            <p>{story.copy}</p>
            <Link className="text-link" href="/services">Discover more <ArrowRight size={15} /></Link>
          </Reveal>
          <Reveal variants={scaleIn} className="story-image" delay={0.12}>
            <img src={story.img} alt={`Data Factory Tech ${story.tag.toLowerCase()} services`} />
            <div className="story-image-shade" />
            <span className="story-meta">{story.meta}</span>
            <div className="story-stat">
              <strong>
                <CountUp value={story.value} suffix={story.suffix} decimals={story.decimals} />
              </strong>
              <span>{story.sub}</span>
            </div>
            {i === 2 && <div className="qr-tile"><div className="qr-grid" aria-hidden="true" /><span>SCAN TO PAY</span></div>}
            {i === 0 && <div className="currency-chip"><Code2 size={13} /> IDEA&nbsp; → &nbsp;SHIP</div>}
          </Reveal>
        </article>
      ))}
    </section>
  );
}

function DarkShowcase() {
  return (
    <section className="dark-showcase" id="about">
      <Reveal className="dark-top container">
        <span className="eyebrow">More than an agency</span>
        <h2 className="display">And that is not all.</h2>
        <p>Software is only the start. We run the systems, the networks and the security behind your business.</p>
      </Reveal>
      <div className="dark-product container">
        <Reveal variants={slideInLeft} className="vault-copy">
          <span className="eyebrow">Your operations, organized</span>
          <h3 className="display">Every system.<br />One place.</h3>
          <p>Finance, patients, students and stock, brought into one system your team actually enjoys using.</p>
          <Link href="/projects" className="dark-link">See our projects <ArrowRight size={14} /></Link>
          <AliveTilt max={5} className="vault-mini-alive">
            <div className="vault-mini">
              <div className="vault-mini-icon"><Wallet size={17} /></div>
              <span><b>Sample clinic</b><small>Patients seen today</small></span>
              <strong><CountUp value={18} /></strong>
              <div className="progress"><ProgressFill width="56%" /></div>
            </div>
          </AliveTilt>
        </Reveal>
        <Reveal variants={slideInRight} className="product-phones" delay={0.12}>
          <div className="product-phone-main"><Phone variant="finance" /></div>
          <div className="product-phone-front"><Phone variant="projects" /></div>
          <div className="product-caption"><Sparkles size={14} /> Make operations feel simple</div>
        </Reveal>
      </div>
      <Stagger className="dark-cards container">
        <motion.article className="dark-card" variants={cardEnter} whileHover={cardHover} whileTap={cardTap}>
          <div className="dark-card-copy">
            <span className="eyebrow">Music releases</span>
            <h3>Your sound,<br />well prepared.</h3>
            <p>Get songs, credits and artwork ready for release, and keep a clear record of who owns what.</p>
            <Link className="dark-link" href="/services/music-distribution">Discover more <ArrowRight size={14} /></Link>
          </div>
          <div className="vault-visual"><div className="mini-vault"><span>NEW RELEASE</span><b>Neon City</b><div className="mini-progress"><ProgressFill width="100%" /></div><small>Sample release · ready</small></div><span className="avatar-stack"><i>Sp</i><i>Am</i><i>Bp</i></span></div>
        </motion.article>
        <motion.article className="dark-card" variants={cardEnter} whileHover={cardHover} whileTap={cardTap}>
          <div className="dark-card-copy">
            <span className="eyebrow">Payment integration</span>
            <h3>Payments that<br />settle themselves.</h3>
            <p>PayChangu, cards and bank transfers, wired into the systems you already run.</p>
            <Link className="dark-link" href="/services/payment-integration">Discover more <ArrowRight size={14} /></Link>
          </div>
          <div className="schedule-visual"><span className="schedule-date">MON<br /><b>24</b></span><div className="schedule-line"><i /><span><b>Payroll</b><small>Monthly · reconciled</small></span><strong>−$1,240</strong></div><div className="schedule-line"><i /><span><b>Store payouts</b><small>Weekly · automated</small></span><strong>+$860</strong></div></div>
        </motion.article>
      </Stagger>
      <div className="safety-section container" id="safety">
        <Reveal variants={slideInLeft} className="safety-copy">
          <span className="eyebrow">Security by default</span>
          <h2 className="display">Your data<br />stays<br />yours.</h2>
          <p className="safety-intro">From the first line of code, our systems are built to keep your data where it belongs.</p>
          <div className="safety-list">
            <div><span><ShieldCheck /></span><p><b>Built with protection in mind</b><small>Each person has their own access, and records are backed up.</small></p></div>
            <div><span><LockKeyhole /></span><p><b>Private by design</b><small>Your data stays yours. We never sell it.</small></p></div>
            <div><span><CircleHelp /></span><p><b>Here if you need us</b><small>You talk to the people who built your system.</small></p></div>
          </div>
        </Reveal>
        <Reveal variants={slideInRight} className="safety-devices" delay={0.12}>
          <SoftFloat className="security-badge" amplitude={4} durationMs={7200}>
            <ShieldCheck size={16} /><span>Protected<br /><b>by design</b></span>
          </SoftFloat>
          <div className="safety-phone-back"><Phone variant="dashboard" /></div>
          <div className="safety-phone-front"><Phone variant="security" /></div>
        </Reveal>
      </div>
      <Reveal className="dark-endnote container">
        <span>YOUR DATA. YOUR RULES.</span>
        <span>Data Factory Tech · Built in Africa</span>
      </Reveal>
    </section>
  );
}

function Footer() {
  const columns = [
    { title: 'Services', links: serviceFooterLinks },
    { title: 'Projects', links: projectFooterLinks },
    { title: 'Company', links: [['Our story', '/about'], ['Team', '/about#team'], ['Industries', '/industries'], ['Careers', '/about'], ['Contact', '/contact']] },
    { title: 'Quick jobs', links: [['Websites', '/quick-jobs'], ['WhatsApp', '/quick-jobs'], ['Networks and WiFi', '/quick-jobs'], ['Staff training', '/quick-jobs']] },
  ] as const;
  return (
    <>
      <TalkToUs />
      <footer className="footer">
        <Hero footer />
        <div className="footer-main container">
          <div className="footer-about">
            <Link href="/" className="brand" aria-label="Data Factory Tech home">
              <BrandLogo className="brand-logo-footer" />
            </Link>
            <p>Technology solutions for business in Malawi: software, websites, systems, networks, security and training.</p>
            <div className="socials" aria-label="Social media">
              <a href="https://instagram.com/data_factory_tech_hub" target="_blank" rel="noreferrer noopener" aria-label="Instagram">ig</a>
              <a href="mailto:calyxchisiza@gmail.com" aria-label="Email">em</a>
              <a href="https://wa.me/265991688602" target="_blank" rel="noreferrer noopener" aria-label="WhatsApp">wa</a>
            </div>
          </div>
          {columns.map(({ title, links }) => (
            <div className="footer-column" key={title}>
              <b>{title}</b>
              {links.map(([link, target]) => <Link href={target} key={link}>{link}</Link>)}
            </div>
          ))}
        </div>
        <div className="footer-legal container">
          <span>© 2027 Data Factory Tech, Lilongwe, Malawi. Registration number BRN-BQSJMBNJ.</span>
          <span>Built in Africa. Ready for the world.</span>
          <a href="#top">Back to top ↑</a>
        </div>
        <div className="footer-word" aria-hidden="true">Data Factory</div>
      </footer>
    </>
  );
}

export default function DataFactoryPage() {
  return (
    <PageTransition>
      <main>
        <SiteHeader />
        <Hero />
        <HubIntro />
        <WhatWeDo />
        <Logos />
        <Distribution />
        <IndustryGallery />
        <ServiceStories />
        <TeamSection />
        <DarkShowcase />
        <Footer />
      </main>
    </PageTransition>
  );
}
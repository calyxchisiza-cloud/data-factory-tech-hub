import { Link } from 'wouter';
import {
  Activity, ArrowDownLeft, ArrowRight, ArrowUpRight, BarChart3, Check,
  CircleHelp, Code2, FileText, Fingerprint, Globe2, Home,
  LockKeyhole, MoreHorizontal, Music, ShieldCheck, Smartphone,
  Sparkles, UserRound, Users, Wallet,
} from 'lucide-react';
import { BrandLogo, SiteHeader } from '@/components/SiteLayout';

type PhoneVariant = 'dashboard' | 'release' | 'catalog' | 'finance' | 'projects' | 'security';
type PhoneProps = { variant?: PhoneVariant; className?: string };

function Mark({ dark = false }: { dark?: boolean }) {
  return <span className={`brand-mark${dark ? ' brand-mark-light' : ''}`} aria-hidden="true"><i /><i /><i /></span>;
}

function Coin({ type, className = '' }: { type: 'code' | 'sound' | 'brand'; className?: string }) {
  return <span className={`coin coin-${type} ${className}`} aria-hidden="true">{type === 'code' ? <b>&lt;/&gt;</b> : type === 'sound' ? '♪' : <Mark />}</span>;
}

function Hero({ footer = false }: { footer?: boolean }) {
  return <section className={`hero${footer ? ' hero-footer' : ''}`} id={footer ? 'get-started' : 'top'}>
    <div className="hero-inner container">
      <div className="hero-copy reveal">
        <div className="hero-symbols"><Coin type="code" className="hero-code floaty" /><Coin type="brand" className="hero-brand floaty" /></div>
        <h1 className="display">Make<br /><span className="hero-line">technology</span><br />move<span className="hero-dot">.</span></h1>
        <div className="hero-bottom">
          <p>Software, systems, security and sound — one hub for wherever your business goes.</p>
          <Link className="btn-dark" href="/services">Explore Data Factory <ArrowRight size={14} /></Link>
        </div>
      </div>
      {footer ? <div className="final-phone"><Phone variant="dashboard" /></div> : <div className="hero-art" aria-label="Data Factory platform card illustration">
        <Coin type="sound" className="hero-sound floaty" />
        <div className="hero-card"><div className="hero-card-top"><Mark dark /><span>Data Factory</span></div><span className="card-chip" /><div className="hero-card-bottom"><span>DFTH</span><small>•••• 2048</small></div></div>
        <div className="hero-orb"><span>◎</span></div>
        <div className="hero-art-note"><span className="online-dot" /> Systems, in motion</div>
      </div>}
    </div>
    {!footer && <div className="hero-foot container"><span>BUILD · RUN · SCALE</span><span>01 — 04</span></div>}
  </section>;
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
  return <div className={`phone ${className}`} aria-label={`${titles[variant]} app screen`}>
    <div className="phone-screen">
      <div className="phone-status"><span>9:41</span><span>●●● ◖</span></div>
      <div className="phone-nav"><span className="phone-logo"><Mark /></span><MoreHorizontal size={18} /></div>
      <div className="phone-title">{titles[variant]}</div>
      {variant === 'dashboard' && <>
        <div className="balance-card"><small>ST. MARY&rsquo;S · NAIROBI</small><strong>128</strong><div className="balance-line"><span>Patient visits today</span><span>Live</span></div></div>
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
        <div className="balance-card"><small>STREAMS THIS MONTH</small><strong>1.2M</strong><div className="balance-line"><span>Plays across 12 stores</span><span>+24%</span></div></div>
        <div className="phone-small-label">TOP TRACKS <span>See all</span></div>
        <div className="transaction"><b className="merchant-icon">N</b><span>Neon City<small>Spotify · 420k streams</small></span><strong className="incoming">+$640</strong></div>
        <div className="transaction"><b className="merchant-icon pale">K</b><span>Kilimanjaro<small>Boomplay · 310k streams</small></span><strong className="incoming">+$480</strong></div>
        <div className="transaction"><b className="merchant-icon">S</b><span>Sunrise FM<small>Apple Music · 96k streams</small></span><strong className="incoming">+$120</strong></div>
      </>}
      {variant === 'finance' && <>
        <div className="balance-card"><small>THIS MONTH</small><strong>$12,480<span>.00</span></strong><div className="balance-line"><span>Fees collected</span><span>+18%</span></div></div>
        <div className="quick-actions"><span><i><ArrowDownLeft /></i>Income</span><span><i><ArrowUpRight /></i>Expenses</span><span><i><FileText /></i>Reports</span></div>
        <div className="phone-small-label">RECENT ACTIVITY <span>See all</span></div>
        <div className="transaction"><b className="merchant-icon">T</b><span>Term 2 fees<small>Today, 9:18 AM</small></span><strong className="incoming">+$2,400</strong></div>
        <div className="transaction"><b className="merchant-icon pale">S</b><span>Supplier invoice<small>Yesterday</small></span><strong>−$860</strong></div>
      </>}
      {variant === 'projects' && <>
        <div className="balance-card"><small>IN PROGRESS</small><strong>6<span> projects</span></strong><div className="balance-line"><span>Across 4 teams</span><span>On track</span></div></div>
        <div className="phone-small-label">ACTIVE WORK <span>See all</span></div>
        {([['Clinic system', 'Rollout · 4 sites', '92'], ['School portal', 'Build · 2 terms', '64'], ['Payments API', 'Integration · 1 bank', '38']] as const).map(([name, meta, pct]) => <div className="project-row" key={name}><span><b>{name}</b><small>{meta}</small></span><em>{pct}%</em><div className="project-bar"><i style={{ width: `${pct}%` }} /></div></div>)}
      </>}
      {variant === 'security' && <>
        <div className="balance-card"><small>SECURITY CENTER</small><strong>All clear</strong><div className="balance-line"><span>Last scan · 2 min ago</span><span>Protected</span></div></div>
        <div className="quick-actions"><span><i><Fingerprint /></i>2FA</span><span><i><Smartphone /></i>Devices</span><span><i><FileText /></i>Logs</span></div>
        <div className="phone-small-label">RECENT ACTIVITY <span>See all</span></div>
        <div className="transaction"><b className="merchant-icon pale">!</b><span>Sign-in blocked<small>Lagos · 03:12 AM</small></span><strong>Blocked</strong></div>
        <div className="transaction"><b className="merchant-icon">B</b><span>Backup complete<small>Yesterday</small></span><strong className="incoming">Secure</strong></div>
      </>}
      <div className="phone-tab"><span className="selected"><Home />Home</span><span>{isMusic ? <Music /> : <Activity />}{isMusic ? 'Library' : 'Systems'}</span><span><UserRound />You</span></div>
    </div>
  </div>;
}

function HubIntro() {
  return <section className="intro section-pad container" id="wallet">
    <div className="intro-copy"><span className="eyebrow">Technology, delivered</span>
      <h2 className="display">One hub for<br />everything.</h2>
      <p className="intro-statement">The one technology partner your business will ever need.</p>
      <p className="body-copy">From the software your team uses every day to the payments behind it, we design, build and run the systems that keep your business moving.</p>
      <Link className="text-link" href="/services">Explore our services <ArrowRight size={15} /></Link>
    </div>
    <div className="intro-device"><div className="soft-disc" /><Phone variant="dashboard" className="intro-phone" /><div className="phone-float-label"><span className="label-icon"><Check size={13} /></span><span><b>You&rsquo;re all set</b><small>Your systems are live</small></span></div></div>
  </section>;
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
      <span className="eyebrow">Every platform. Every payment.</span>
      <div className="logo-row">
        {partnerLogos.map((logo) => (
          <span className={`partner-logo ${logo.className}`} key={logo.name} title={logo.name}>
            <img src={logo.src} alt={logo.name} loading="lazy" decoding="async" />
            {logo.name !== 'Boomplay' && logo.name !== 'PayChangu' ? (
              <span className="partner-logo-name">{logo.name}</span>
            ) : null}
          </span>
        ))}
      </div>
    </section>
  );
}

function Distribution() {
  return <section className="transfer section-pad" id="transfer">
    <div className="transfer-top container"><div><span className="eyebrow">Music distribution</span><h2 className="display">Your sound,<br />everywhere.</h2></div><p className="body-copy">Send your music to every major store from one dashboard — and watch the royalties land. <Link className="text-link" href="/products/music-distribution" style={{ display: 'inline-flex', marginTop: 12 }}>Discover more <ArrowRight size={15} /></Link></p></div>
    <div className="transfer-stage"><span className="transfer-word">RELEASE</span><div className="transfer-phone transfer-phone-back"><Phone variant="catalog" /></div><div className="transfer-phone transfer-phone-front"><Phone variant="release" /></div><div className="transfer-bubble"><Music size={20} /><span>Delivered everywhere</span><b>12 stores</b></div></div>
    <div className="feature-points container">
      {[['01', 'Release everywhere', 'One upload sends your music to every platform your fans use.', <Globe2 />], ['02', 'Keep your rights', 'Your masters and splits stay yours — documented and transparent.', <ShieldCheck />], ['03', 'See every stream', 'Streams, stores and royalties in one clear, real-time view.', <BarChart3 />]].map(([n, title, copy, icon]) => <article className="point" key={String(title)}><span className="point-icon">{icon}</span><small>{n}</small><h3>{title}</h3><p>{copy}</p></article>)}
    </div>
  </section>;
}

const scenarios = [
  { name: 'A clinic goes paperless', category: 'HEALTHCARE', stat: 'Records, in one system', cls: 'scenario-trip', img: '/dfth-health-systems.jpg' },
  { name: 'A campus connects', category: 'EDUCATION', stat: 'Fees, results, one portal', cls: 'scenario-dinner', img: '/dfth-education-systems.jpg' },
  { name: 'Payments at the till', category: 'PAYMENTS', stat: 'PayChangu, built in', cls: 'scenario-daily', img: '/dfth-payment-integration.jpg' },
  { name: 'Your sound, worldwide', category: 'MUSIC', stat: 'On every major store', cls: 'scenario-market', img: '/dfth-music-artist.jpg' },
  { name: 'Your data, protected', category: 'SECURITY', stat: 'Locked down by design', cls: 'scenario-together', img: '/dfth-cybersecurity.jpg' },
];

function IndustryGallery() {
  return <section className="scenarios section-pad" id="rewards"><div className="container scenario-heading"><div><span className="eyebrow">Built for Africa</span><h2 className="display">Built for every industry.</h2></div><div className="gallery-arrows"><span>01 / 05</span><Link href="/industries" aria-label="Browse industry case studies">Explore industries <ArrowRight size={15} /></Link></div></div>
    <div className="scenario-scroll" id="scenario-cards">{scenarios.map((item, i) => <article className={`scenario-card ${item.cls}`} key={item.name} style={{ backgroundImage: `linear-gradient(180deg, transparent 34%, rgba(11,15,17,.68)), url(${item.img})` }}><span className="scenario-index">0{i + 1}</span><div className="scenario-content"><small>{item.category}</small><h3>{item.name}</h3><span>{item.stat}</span></div></article>)}</div>
  </section>;
}

function ServiceStories() {
  const stories = [
    { title: 'Your idea, built end to end.', copy: 'Web, mobile and internal tools — designed, engineered and shipped by a team that stays long after launch.', meta: 'Web · Mobile · Internal tools', stat: '20+', sub: 'products shipped', img: '/dfth-tech-team.jpg', tag: 'BUILD' },
    { title: 'Your business, finally in sync.', copy: 'Health, education or retail — one system for records, billing, staff and decisions, built around how your team actually works.', meta: 'Health · Education · Retail', stat: '360°', sub: 'one view of operations', img: '/dfth-operations-team.jpg', tag: 'RUN' },
    { title: 'Payments, wired into your systems.', copy: 'PayChangu, cards and bank transfers, integrated into the software you already run — with reconciliation handled.', meta: 'PayChangu · Cards · Bank', stat: '99.9%', sub: 'uptime on payment rails', img: '/dfth-payment-integration.jpg', tag: 'GET PAID' },
  ];
  return <section className="stories-wrap container" id="business">
    {stories.map((story, i) => <article className={`story story-${i + 1}`} key={story.title}>
      <div className="story-copy"><span className="eyebrow">{story.tag}</span><h2 className="display">{story.title}</h2><p>{story.copy}</p><Link className="text-link" href="/services">Discover more <ArrowRight size={15} /></Link></div>
      <div className="story-image"><img src={story.img} alt={`Data Factory Tech Hub — ${story.tag.toLowerCase()} services`} /><div className="story-image-shade" /><span className="story-meta">{story.meta}</span><div className="story-stat"><strong>{story.stat}</strong><span>{story.sub}</span></div>{i === 2 && <div className="qr-tile"><div className="qr-grid" aria-hidden="true" /><span>SCAN TO PAY</span></div>}{i === 0 && <div className="currency-chip"><Code2 size={13} /> IDEA&nbsp; → &nbsp;SHIP</div>}</div>
    </article>)}
  </section>;
}

function DarkShowcase() {
  return <section className="dark-showcase" id="about">
    <div className="dark-top container"><span className="eyebrow">More than an agency</span><h2 className="display">And that is not all.</h2><p>Software is only the start. We run the systems, the sound and the security behind your business.</p></div>
    <div className="dark-product container">
      <div className="vault-copy"><span className="eyebrow">Your operations, organized</span><h3 className="display">Every system.<br />One place.</h3><p>Finance, patients, students, stock — bring every part of your operation into one system your team actually enjoys using.</p><Link href="/products" className="dark-link">See our systems <ArrowRight size={14} /></Link>
        <div className="vault-mini"><div className="vault-mini-icon"><Wallet size={17} /></div><span><b>Clinic rollout</b><small>4 sites · 18 staff</small></span><strong>92%</strong><div className="progress"><i /></div></div>
      </div>
      <div className="product-phones"><div className="product-phone-main"><Phone variant="finance" /></div><div className="product-phone-front"><Phone variant="projects" /></div><div className="product-caption"><Sparkles size={14} /> Make operations feel simple</div></div>
    </div>
    <div className="dark-cards container"><article className="dark-card"><div className="dark-card-copy"><span className="eyebrow">Music distribution</span><h3>Your sound,<br />on every stage.</h3><p>Release to every major platform and keep your masters, splits and royalties in one place.</p><Link className="dark-link" href="/products/music-distribution">Discover more <ArrowRight size={14} /></Link></div><div className="vault-visual"><div className="mini-vault"><span>NEW RELEASE</span><b>Neon City</b><div className="mini-progress"><i style={{ width: '100%' }} /></div><small>Live on 12 platforms</small></div><span className="avatar-stack"><i>Sp</i><i>Am</i><i>Bp</i></span></div></article>
      <article className="dark-card"><div className="dark-card-copy"><span className="eyebrow">Payment integration</span><h3>Payments that<br />settle themselves.</h3><p>PayChangu, cards and bank transfers, wired into the systems you already run.</p><Link className="dark-link" href="/products/payment-integration">Discover more <ArrowRight size={14} /></Link></div><div className="schedule-visual"><span className="schedule-date">MON<br /><b>24</b></span><div className="schedule-line"><i /><span><b>Payroll</b><small>Monthly · reconciled</small></span><strong>−$1,240</strong></div><div className="schedule-line"><i /><span><b>Store payouts</b><small>Weekly · automated</small></span><strong>+$860</strong></div></div></article>
    </div>
    <div className="safety-section container" id="safety"><div className="safety-copy"><span className="eyebrow">Security by default</span><h2 className="display">Your data<br />stays<br />yours.</h2><p className="safety-intro">From the first line of code, our systems are built to keep your data where it belongs.</p>
      <div className="safety-list"><div><span><ShieldCheck /></span><p><b>Built with protection in mind</b><small>Encryption, access control and monitoring come standard.</small></p></div><div><span><LockKeyhole /></span><p><b>Private by design</b><small>Your data stays yours. We never sell it.</small></p></div><div><span><CircleHelp /></span><p><b>Here if you need us</b><small>A real team on call, day and night.</small></p></div></div>
    </div><div className="safety-devices"><div className="security-badge"><ShieldCheck size={16} /><span>Protected<br /><b>by design</b></span></div><div className="safety-phone-back"><Phone variant="dashboard" /></div><div className="safety-phone-front"><Phone variant="security" /></div></div></div>
    <div className="dark-endnote container"><span>YOUR DATA. YOUR RULES.</span><span>Data Factory Tech Hub · Built in Africa</span></div>
  </section>;
}

function Footer() {
  const columns = [
    { title: 'Services', links: [['Software development', '/services'], ['Business systems', '/services'], ['Cybersecurity', '/services'], ['Networking & IT', '/services']] },
    { title: 'Products', links: [['Music distribution', '/products/music-distribution'], ['Payment integration', '/products/payment-integration'], ['Clinic systems', '/products/clinic-systems'], ['School systems', '/products/school-systems']] },
    { title: 'Company', links: [['Our story', '/about'], ['Industries', '/industries'], ['Careers', '/about'], ['Contact', '#get-started']] },
    { title: 'Resources', links: [['Case studies', '/industries'], ['Security', '/services'], ['Partners', '/about'], ['Help center', '#get-started']] },
  ] as const;
  return <footer className="footer">
    <Hero footer />
    <div className="footer-main container"><div className="footer-about"><Link href="/" className="brand" aria-label="Data Factory Tech Hub home"><BrandLogo className="brand-logo-footer" /></Link><p>A technology hub for African business — software, systems, security and sound.</p><div className="socials" aria-label="Social media"><span aria-label="Instagram">ig</span><span aria-label="LinkedIn">in</span><span aria-label="X">x</span></div></div>
      {columns.map(({ title, links }) => <div className="footer-column" key={title}><b>{title}</b>{links.map(([link, target]) => <Link href={target} key={link}>{link}</Link>)}</div>)}
    </div>
    <div className="footer-legal container"><span>© 2026 Data Factory Tech Hub. All rights reserved.</span><span>Built in Africa. Ready for the world.</span><a href="#top">Back to top ↑</a></div>
    <div className="footer-word" aria-hidden="true">Data Factory</div>
  </footer>;
}

export default function DataFactoryPage() {
  return <main><SiteHeader /><Hero /><HubIntro /><Logos /><Distribution /><IndustryGallery /><ServiceStories /><DarkShowcase /><Footer /></main>;
}
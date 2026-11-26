import { useState } from 'react';
import {
  ArrowDownLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, CircleHelp,
  CreditCard, Globe2, LockKeyhole, Menu, MoreHorizontal, ShieldCheck, Sparkles,
  Wallet, X, Zap,
} from 'lucide-react';

type PhoneProps = { variant?: 'home' | 'send' | 'balance' | 'card' | 'vault'; className?: string };

function Mark({ dark = false }: { dark?: boolean }) {
  return <span className={`brand-mark${dark ? ' brand-mark-light' : ''}`} aria-hidden="true"><i /><i /><i /></span>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);
  return <header className="site-header">
    <div className="header-inner container">
      <a href="#top" className="brand" aria-label="Charter home" onClick={closeMenu}><Mark /><span>Charter</span></a>
      <nav className={`main-nav${open ? ' is-open' : ''}`} aria-label="Main navigation">
        <a href="#wallet" onClick={closeMenu}>Personal</a><a href="#business" onClick={closeMenu}>Business</a>
        <a href="#rewards" onClick={closeMenu}>Rewards</a><a href="#about" onClick={closeMenu}>About</a>
      </nav>
      <a className="header-cta" href="#get-started">Get started <ArrowRight size={14} /></a>
      <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
  </header>;
}

function Coin({ type, className = '' }: { type: 'dollar' | 'euro' | 'charter'; className?: string }) {
  return <span className={`coin coin-${type} ${className}`} aria-hidden="true">{type === 'dollar' ? '$' : type === 'euro' ? '€' : <Mark />}</span>;
}

function Hero({ footer = false }: { footer?: boolean }) {
  return <section className={`hero${footer ? ' hero-footer' : ''}`} id={footer ? 'get-started' : 'top'}>
    <div className="hero-inner container">
      <div className="hero-copy reveal">
        <div className="hero-symbols"><Coin type="dollar" className="hero-dollar floaty" /><Coin type="charter" className="hero-charter floaty" /></div>
        <h1 className="display">Make<br /><span className="hero-line">your money</span><br />move<span className="hero-dot">.</span></h1>
        <div className="hero-bottom">
          <p>One wallet for the way you live, send and spend — wherever life takes you.</p>
          <a className="btn-dark" href="#wallet">Explore Charter <ArrowRight size={14} /></a>
        </div>
      </div>
      {footer ? <div className="final-phone"><Phone variant="home" /></div> : <div className="hero-art" aria-label="Charter wallet card illustration">
        <Coin type="euro" className="hero-euro floaty" />
        <div className="hero-card"><div className="hero-card-top"><Mark dark /><span>Charter</span></div><span className="card-chip" /><div className="hero-card-bottom"><span>VISA</span><small>•••• 2048</small></div></div>
        <div className="hero-orb"><span>◎</span></div>
        <div className="hero-art-note"><span className="online-dot" /> Money, in motion</div>
      </div>}
    </div>
    {!footer && <div className="hero-foot container"><span>MOVE AT YOUR OWN PACE</span><span>01 — 04</span></div>}
  </section>;
}

function Phone({ variant = 'home', className = '' }: PhoneProps) {
  const title = variant === 'send' ? 'Send money' : variant === 'balance' ? 'Your wallet' : variant === 'vault' ? 'Shared vault' : variant === 'card' ? 'Your card' : 'Good morning';
  return <div className={`phone ${className}`} aria-label={`${title} app screen`}>
    <div className="phone-screen">
      <div className="phone-status"><span>9:41</span><span>●●● ◖</span></div>
      <div className="phone-nav"><span className="phone-logo"><Mark /></span><MoreHorizontal size={18} /></div>
      <div className="phone-title">{title}</div>
      {variant === 'send' ? <>
        <div className="phone-small-label">RECENT</div>
        <div className="contact-list">{[['AM','Alex Morgan'],['JD','Jamie Davis'],['SK','Sam Kim']].map(([initials,name], i) => <div className="contact" key={name}><span className={`contact-avatar tone-${i}`}>{initials}</span><span>{name}</span><ArrowRight size={13} /></div>)}</div>
        <div className="phone-send-card"><small>AMOUNT</small><strong>$125<span>.00</span></strong><div className="send-to">To Alex Morgan <ChevronDown size={13} /></div></div>
        <button className="phone-action">Continue <ArrowRight size={14} /></button>
      </> : <>
        <div className="balance-card"><small>AVAILABLE BALANCE</small><strong>{variant === 'vault' ? '$1,840' : '$4,582'}<span>.60</span></strong><div className="balance-line"><span>USD account</span><span>•••• 2048</span></div></div>
        {variant === 'card' && <div className="mini-bank-card"><Mark dark /><b>CHARTER</b><span>•••• 2048</span></div>}
        <div className="quick-actions"><span><i><ArrowUpRight /></i>Send</span><span><i><ArrowDownLeft /></i>Receive</span><span><i><CreditCard /></i>Cards</span></div>
        <div className="phone-small-label">RECENT ACTIVITY <span>See all</span></div>
        <div className="transaction"><b className="merchant-icon">M</b><span>Market House<small>Today, 10:42 AM</small></span><strong>−$18.40</strong></div>
        <div className="transaction"><b className="merchant-icon pale">J</b><span>Jamie Davis<small>Yesterday</small></span><strong className="incoming">+$75.00</strong></div>
      </>}
      <div className="phone-tab"><span className="selected"><Wallet />Home</span><span><Globe2 />Activity</span><span><CircleHelp />You</span></div>
    </div>
  </div>;
}

function WalletIntro() {
  return <section className="intro section-pad container" id="wallet">
    <div className="intro-copy"><span className="eyebrow">A better way to move</span>
      <h2 className="display">A wallet that<br />can do more.</h2>
      <p className="intro-statement">Built to be your new and only payments app ever.</p>
      <p className="body-copy">Your money, all in one place. Pay, send, and keep track of what matters with a wallet that feels as connected as you are.</p>
      <a className="text-link" href="#transfer">Meet your new wallet <ArrowRight size={15} /></a>
    </div>
    <div className="intro-device"><div className="soft-disc" /><Phone variant="home" className="intro-phone" /><div className="phone-float-label"><span className="label-icon"><Check size={13} /></span><span><b>You're all set</b><small>Your money is ready to move</small></span></div></div>
  </section>;
}

function Logos() {
  return <section className="logo-strip container" aria-label="Ways to pay"><span className="eyebrow">Fits right into your life</span><div className="logo-row">
    <span className="logo-visa">VISA</span><span className="logo-apple"><span className="apple-mark">●</span> Pay</span>
    <span className="logo-google"><b>G</b> Pay</span><span className="logo-contactless">)))</span>
    <span className="logo-usdc"><b>◉</b> USDC</span><span className="logo-master"><i /><i /></span>
  </div></section>;
}

function Transfer() {
  return <section className="transfer section-pad" id="transfer">
    <div className="transfer-top container"><div><span className="eyebrow">Near or far</span><h2 className="display">A little closer,<br />wherever you are.</h2></div><p className="body-copy">Send money to the people in your life with a few taps. No fuss, no borders between you.</p></div>
    <div className="transfer-stage"><span className="transfer-word">TRANSFER</span><div className="transfer-phone transfer-phone-back"><Phone variant="home" /></div><div className="transfer-phone transfer-phone-front"><Phone variant="send" /></div><div className="transfer-bubble"><ArrowUpRight size={20} /><span>On its way</span><b>$125.00</b></div></div>
    <div className="feature-points container">
      {[['01','Send in seconds','Move money to friends and family with just a name or number.',<Zap />],['02','Made for real life','Keep your people close with easy, everyday payments.',<Globe2 />],['03','Know where it went','See each transfer clearly, from sent to safely received.',<Check />]].map(([n,title,copy,icon]) => <article className="point" key={String(title)}><span className="point-icon">{icon}</span><small>{n}</small><h3>{title}</h3><p>{copy}</p></article>)}
    </div>
  </section>;
}

const scenarios = [
  { name:'A weekend away', category:'TRAVEL', stat:'Miles, made lighter', cls:'scenario-trip', img:'/global-bridge.jpg' },
  { name:'Dinner is on you', category:'DINING', stat:'Split the good stuff', cls:'scenario-dinner', img:'/family.jpg' },
  { name:'Your daily ritual', category:'EVERYDAY', stat:'Tap. And you’re off.', cls:'scenario-daily', img:'/local-shop.jpg' },
  { name:'For the little things', category:'SHOPPING', stat:'Pay your own way', cls:'scenario-market', img:'/scenario-strip.jpg' },
  { name:'Send a little love', category:'TOGETHER', stat:'Right on time', cls:'scenario-together', img:'/family.jpg' },
];

function ScenarioGallery() {
  return <section className="scenarios section-pad" id="rewards"><div className="container scenario-heading"><div><span className="eyebrow">Life doesn't stand still</span><h2 className="display">Suited for every scenario.</h2></div><div className="gallery-arrows"><span>01 / 05</span><a href="#scenario-cards" aria-label="Browse spending scenarios">Scroll to explore <ArrowRight size={15} /></a></div></div>
    <div className="scenario-scroll" id="scenario-cards">{scenarios.map((item,i) => <article className={`scenario-card ${item.cls}`} key={item.name} style={{backgroundImage:`linear-gradient(180deg, transparent 34%, rgba(11,15,17,.68)), url(${item.img})`}}><span className="scenario-index">0{i+1}</span><div className="scenario-content"><small>{item.category}</small><h3>{item.name}</h3><span>{item.stat}</span></div></article>)}</div>
  </section>;
}

function FeatureStories() {
  const stories = [
    { title:'Your transfers just got global.',copy:'Send money across borders and bring the world a little closer. Wherever it needs to go, Charter is ready.',meta:'Send across 60+ countries',stat:'60+',sub:'countries to explore',img:'/global-bridge.jpg',tag:'GO FURTHER' },
    { title:'Send money to loved ones in an instant.',copy:'Life moves quickly. Make sure the important things get there without waiting around.',meta:'Fast transfers, made simple',stat:'5s',sub:'to send a little love',img:'/family.jpg',tag:'STAY CLOSE' },
    { title:'Spend USDC or Fiat at your local shop.',copy:'Digital dollars or the dollars you know. Pay at the places you already love.',meta:'A familiar way to pay',stat:'1%',sub:'simple, transparent fee',img:'/local-shop.jpg',tag:'LIVE LOCAL' },
  ];
  return <section className="stories-wrap container" id="business">
    {stories.map((story,i) => <article className={`story story-${i+1}`} key={story.title}>
      <div className="story-copy"><span className="eyebrow">{story.tag}</span><h2 className="display">{story.title}</h2><p>{story.copy}</p><a className="text-link" href="#get-started">Discover more <ArrowRight size={15} /></a></div>
      <div className="story-image"><img src={story.img} alt="" /><div className="story-image-shade" /><span className="story-meta">{story.meta}</span><div className="story-stat"><strong>{story.stat}</strong><span>{story.sub}</span></div>{i===2 && <div className="qr-tile"><div className="qr-grid" aria-hidden="true" /><span>SCAN TO PAY</span></div>}{i===0 && <div className="currency-chip"><Globe2 size={13} /> USD&nbsp; → &nbsp;EUR</div>}</div>
    </article>)}
  </section>;
}

function DarkShowcase() {
  return <section className="dark-showcase" id="about">
    <div className="dark-top container"><span className="eyebrow">More than a wallet</span><h2 className="display">And that is not all.</h2><p>Everything you need to feel good about where your money is, and where it's going.</p></div>
    <div className="dark-product container">
      <div className="vault-copy"><span className="eyebrow">Your money, organized</span><h3 className="display">Give every<br />dollar a place.</h3><p>Make room for the plans you're making. Build a vault for the things you're saving for, or share one with your people.</p><a href="#safety" className="dark-link">Make a little space <ArrowRight size={14} /></a>
        <div className="vault-mini"><div className="vault-mini-icon"><Wallet size={17} /></div><span><b>Weekend away</b><small>Shared vault · 3 people</small></span><strong>$840</strong><div className="progress"><i /></div></div>
      </div>
      <div className="product-phones"><div className="product-phone-main"><Phone variant="balance" /></div><div className="product-phone-front"><Phone variant="vault" /></div><div className="product-caption"><Sparkles size={14} /> Make plans feel possible</div></div>
    </div>
    <div className="dark-cards container"><article className="dark-card"><div className="dark-card-copy"><span className="eyebrow">A little structure</span><h3>Cash vaults &<br />shared wallets.</h3><p>Save together for the things that bring you together.</p></div><div className="vault-visual"><div className="mini-vault"><span>TRIP FUND</span><b>$2,460</b><div className="mini-progress"><i /></div><small>3 people saving</small></div><span className="avatar-stack"><i>AM</i><i>JD</i><i>SK</i></span></div></article>
      <article className="dark-card"><div className="dark-card-copy"><span className="eyebrow">On your schedule</span><h3>Payments that<br />take care of themselves.</h3><p>Keep recurring payments on track, without keeping them on your mind.</p></div><div className="schedule-visual"><span className="schedule-date">MON<br /><b>24</b></span><div className="schedule-line"><i /><span><b>Rent</b><small>Monthly · Jun 1</small></span><strong>−$1,240</strong></div><div className="schedule-line"><i /><span><b>Music plan</b><small>Monthly · Jun 8</small></span><strong>−$10.99</strong></div></div></article>
    </div>
    <div className="safety-section container" id="safety"><div className="safety-copy"><span className="eyebrow">Yours means yours</span><h2 className="display">Your wallet<br />means your<br />funds.</h2><p className="safety-intro">Your money should always feel like yours. Charter is built to help keep it that way.</p>
      <div className="safety-list"><div><span><ShieldCheck /></span><p><b>Built with protection in mind</b><small>Security designed into how your wallet works.</small></p></div><div><span><LockKeyhole /></span><p><b>Private by design</b><small>Your account stays yours. You stay in control.</small></p></div><div><span><CircleHelp /></span><p><b>Here if you need us</b><small>Clear support for the moments that matter.</small></p></div></div>
    </div><div className="safety-devices"><div className="security-badge"><ShieldCheck size={16} /><span>Protected<br /><b>by design</b></span></div><div className="safety-phone-back"><Phone variant="card" /></div><div className="safety-phone-front"><Phone variant="home" /></div></div></div>
    <div className="dark-endnote container"><span>YOUR MONEY. YOUR CALL.</span><span>Charter wallet · Everyday, connected</span></div>
  </section>;
}

function Footer() {
  const columns = [
    { title:'Personal', links:[['Wallet','#wallet'],['Send money','#transfer'],['Cards','#wallet'],['Rewards','#rewards']] },
    { title:'Business', links:[['Payments','#business'],['Payouts','#business'],['For teams','#business'],['Learn more','#business']] },
    { title:'Resources', links:[['Help center',null],['FAQs',null],['Security','#safety'],['Contact',null]] },
    { title:'About us', links:[['Our story','#about'],['Careers',null],['Newsroom',null],['Legal',null]] },
  ] as const;
  return <footer className="footer">
    <Hero footer />
    <div className="footer-main container"><div className="footer-about"><a href="#top" className="brand"><Mark /><span>Charter</span></a><p>A more connected way to move your money.</p><div className="socials" aria-label="Social media"><span aria-label="Instagram">ig</span><span aria-label="LinkedIn">in</span><span aria-label="X">x</span></div></div>
      {columns.map(({title,links}) => <div className="footer-column" key={title}><b>{title}</b>{links.map(([link,target])=>target?<a href={target} key={link}>{link}</a>:<span key={link}>{link}</span>)}</div>)}
    </div>
    <div className="footer-legal container"><span>© 2025 Charter. All rights reserved.</span><span>Built for money in motion.</span><a href="#top">Back to top ↑</a></div>
    <div className="footer-word" aria-hidden="true">Charter</div>
  </footer>;
}

export default function CharterPage() {
  return <main><Header /><Hero /><WalletIntro /><Logos /><Transfer /><ScenarioGallery /><FeatureStories /><DarkShowcase /><Footer /></main>;
}

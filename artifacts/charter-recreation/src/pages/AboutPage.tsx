import { Link } from 'wouter';
import { ArrowRight, Globe2, HeartHandshake, Sparkles, Users } from 'lucide-react';
import { PageHero, PageShell } from '@/components/SiteLayout';

const pillars = [
  {
    icon: <Sparkles size={20} />,
    title: 'More than an agency',
    copy: 'We design, build and stay — running the systems, the sound and the security behind your business.',
  },
  {
    icon: <Globe2 size={20} />,
    title: 'Built in Africa',
    copy: 'Shaped for African payment rails, connectivity realities and the pace of growing teams — ready for the world.',
  },
  {
    icon: <Users size={20} />,
    title: 'One team, end to end',
    copy: 'Product, engineering, security and support work as one hub so you are never handed between vendors.',
  },
  {
    icon: <HeartHandshake size={20} />,
    title: 'Your data, your rules',
    copy: 'Privacy and protection are defaults, not add-ons. We never sell your data.',
  },
];

const timeline = [
  { year: '01', title: 'Listen', copy: 'We learn how your teams work before we touch a wireframe.' },
  { year: '02', title: 'Build', copy: 'Ship working software in clear phases — visible progress, no black boxes.' },
  { year: '03', title: 'Launch', copy: 'Train your people, wire payments and go live with support in the room.' },
  { year: '04', title: 'Run', copy: 'Monitor, harden and improve so the system keeps earning its place.' },
];

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About"
        title={<>A technology hub<br />for African business.</>}
        lead="Data Factory Tech Hub builds software, systems, security and sound — one partner for wherever your business goes."
        cta={{ href: '/#get-started', label: 'Work with us' }}
      />

      <section className="page-section container about-intro">
        <div className="about-intro-copy">
          <span className="eyebrow">Our story</span>
          <h2 className="display">Software is only<br />the start.</h2>
          <p>
            We started as builders who were tired of fragmented tools, fragile integrations and projects that ended at launch.
            Data Factory Tech Hub exists to be the one place African businesses can trust for the technology that keeps them moving.
          </p>
          <p>
            Today we ship products, run operations platforms and protect the data behind clinics, campuses, merchants and artists —
            with a team that stays accountable long after the demo.
          </p>
        </div>
        <div className="about-intro-media">
          <img src="/dfth-tech-team.jpg" alt="Data Factory Tech Hub team at work" />
        </div>
      </section>

      <section className="page-section container">
        <div className="page-section-head">
          <span className="eyebrow">What we stand for</span>
          <h2 className="display">How we show up.</h2>
        </div>
        <div className="page-grid about-pillars">
          {pillars.map((pillar) => (
            <article className="page-card" key={pillar.title}>
              <span className="page-card-icon">{pillar.icon}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section container">
        <div className="page-section-head">
          <span className="eyebrow">How we work</span>
          <h2 className="display">Listen. Build. Launch. Run.</h2>
        </div>
        <div className="about-timeline">
          {timeline.map((step) => (
            <article key={step.year}>
              <small>{step.year}</small>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-cta container">
        <div>
          <span className="eyebrow">Next chapter</span>
          <h2 className="display">Build with Data Factory.</h2>
          <p>Whether you need a product, a platform or a partner — we are ready when you are.</p>
        </div>
        <div className="page-cta-actions">
          <Link className="btn-dark" href="/#get-started">
            Talk to us <ArrowRight size={14} />
          </Link>
          <Link className="text-link" href="/services">
            Browse services <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </PageShell>
  );
}

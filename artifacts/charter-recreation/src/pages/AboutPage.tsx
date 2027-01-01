import { Link } from 'wouter';
import { ArrowRight, Globe2, HeartHandshake, Sparkles, Users } from 'lucide-react';
import { AnimatedSection, ContactLink, PageHero, PageShell } from '@/components/SiteLayout';
import { TeamSection } from '@/components/TeamSection';
import { Reveal, Stagger, cardEnter, cardHover, cardTap, fadeUp, motion, scaleIn, slideInLeft } from '@/lib/motion';

const pillars = [
  {
    icon: <Sparkles size={20} />,
    title: 'More than an agency',
    copy: 'We design, build and stay, running the systems, the networks and the security behind your business.',
  },
  {
    icon: <Globe2 size={20} />,
    title: 'Built in Africa',
    copy: 'Shaped for African payment rails, connectivity realities and the pace of growing teams, and ready for the world.',
  },
  {
    icon: <Users size={20} />,
    title: 'One team, end to end',
    copy: 'Product, engineering, administration, security and support work as one hub so you are never handed between vendors.',
  },
  {
    icon: <HeartHandshake size={20} />,
    title: 'Your data, your rules',
    copy: 'Privacy and protection are defaults, not add-ons. We never sell your data.',
  },
];

const timeline = [
  { year: '01', title: 'Listen', copy: 'We learn how your teams work before we touch a wireframe.' },
  { year: '02', title: 'Build', copy: 'Ship working software in clear phases, with visible progress and no black boxes.' },
  { year: '03', title: 'Launch', copy: 'Train your people, wire payments and go live with support in the room.' },
  { year: '04', title: 'Run', copy: 'Support, fix and improve so the system keeps earning its place.' },
];

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About"
        title={<>A technology hub<br />for African business.</>}
        lead="Data Factory Tech is a technology solutions business. Software, websites, systems, networks, security and training, from one partner."
        cta={{ href: '/contact', label: 'Work with us' }}
      />

      <section className="page-section container about-intro">
        <Reveal variants={slideInLeft} className="about-intro-copy">
          <span className="eyebrow">Our story</span>
          <h2 className="display">Software is only<br />the start.</h2>
          <p>
            We started as builders who were tired of fragmented tools, fragile integrations and projects that ended at launch.
            Data Factory Tech exists to be the one place African businesses can trust for the technology that keeps them moving.
          </p>
          <p>
            Today we are building systems for shops, schools, clinics and artists. Each one is on our Projects page,
            so you can open it and try it before you talk to us.
          </p>
          <p>
            Data Factory Tech is a registered business in Malawi, based in Lilongwe. Our registration number is BRN-BQSJMBNJ.
            Ask us for the certificate and we will send it to you.
          </p>
        </Reveal>
        <Reveal variants={scaleIn} className="about-intro-media">
          <motion.img
            src="/dfth-tech-team.jpg"
            alt="Data Factory Tech team at work"
            whileHover={{ scale: 1.015 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          />
        </Reveal>
      </section>

      <TeamSection compact />

      <section className="page-section container">
        <Reveal className="page-section-head">
          <span className="eyebrow">What we stand for</span>
          <h2 className="display">How we show up.</h2>
        </Reveal>
        <Stagger className="page-grid about-pillars">
          {pillars.map((pillar) => (
            <motion.article
              className="page-card"
              key={pillar.title}
              variants={cardEnter}
              whileHover={cardHover}
              whileTap={cardTap}
            >
              <motion.span
                className="page-card-icon"
                whileHover={{ rotate: -4, scale: 1.04 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                {pillar.icon}
              </motion.span>
              <h3>{pillar.title}</h3>
              <p>{pillar.copy}</p>
            </motion.article>
          ))}
        </Stagger>
      </section>

      <section className="page-section container">
        <Reveal className="page-section-head">
          <span className="eyebrow">How we work</span>
          <h2 className="display">Listen. Build. Launch. Run.</h2>
        </Reveal>
        <Stagger className="about-timeline">
          {timeline.map((step) => (
            <motion.article
              key={step.year}
              variants={fadeUp}
              whileHover={{ x: 2 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <small>{step.year}</small>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </motion.article>
          ))}
        </Stagger>
      </section>

      <AnimatedSection className="page-cta container">
        <div>
          <span className="eyebrow">Next chapter</span>
          <h2 className="display">Build with Data Factory.</h2>
          <p>Whether you need a product, a platform or a partner, we are ready when you are.</p>
        </div>
        <div className="page-cta-actions">
          <ContactLink className="btn-dark">
            Talk to us <ArrowRight size={14} />
          </ContactLink>
          <Link className="text-link" href="/services">
            Browse services <ArrowRight size={15} />
          </Link>
        </div>
      </AnimatedSection>
    </PageShell>
  );
}

import { Link } from 'wouter';
import {
  ArrowRight, Code2, Globe2, LockKeyhole, Network, ShieldCheck, Wallet,
} from 'lucide-react';
import { AnimatedSection, ContactLink, PageHero, PageShell } from '@/components/SiteLayout';
import { systemPath, systems } from '@/data/systems';
import { Reveal, Stagger, cardEnter, cardHover, cardTap, motion } from '@/lib/motion';

const services = [
  {
    icon: <Code2 size={22} />,
    tag: '01',
    title: 'Software development',
    copy: 'Web, mobile and internal tools — designed, engineered and shipped by a team that stays long after launch.',
    points: ['Product discovery & UX', 'Web & mobile apps', 'APIs and integrations'],
  },
  {
    icon: <Wallet size={22} />,
    tag: '02',
    title: 'Business systems',
    copy: 'Health, education or retail — one system for records, billing, staff and decisions, built around how your team works.',
    points: ['Clinic & hospital systems', 'School management portals', 'Operations dashboards'],
  },
  {
    icon: <ShieldCheck size={22} />,
    tag: '03',
    title: 'Cybersecurity',
    copy: 'From the first line of code, our systems are built to keep your data where it belongs — with monitoring that never sleeps.',
    points: ['Access control & 2FA', 'Encryption by default', 'Threat monitoring'],
  },
  {
    icon: <Network size={22} />,
    tag: '04',
    title: 'Networking & IT',
    copy: 'Reliable infrastructure for teams that cannot afford downtime — setup, support and continuous improvement.',
    points: ['Network design', 'Device & identity management', 'Ongoing IT support'],
  },
  {
    icon: <Globe2 size={22} />,
    tag: '05',
    title: 'Payment integration',
    copy: 'PayChangu, cards and bank transfers, wired into the software you already run — with reconciliation handled.',
    points: ['PayChangu payments', 'Card rails', 'Automated reconciliation'],
  },
  {
    icon: <LockKeyhole size={22} />,
    tag: '06',
    title: 'Managed operations',
    copy: 'We do not just ship and leave. We run, monitor and improve the systems behind your business.',
    points: ['Hosting & reliability', 'Incident response', 'Product iteration'],
  },
];

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Services"
        title={<>Technology that<br />keeps you moving.</>}
        lead="Software, systems, security and infrastructure — one partner for the work that powers your business."
        cta={{ href: '/contact', label: 'Talk to us' }}
      />

      <section className="page-section container">
        <Stagger className="page-grid" amount={0.12}>
          {services.map((service) => (
            <motion.article
              className="page-card"
              key={service.title}
              variants={cardEnter}
              whileHover={cardHover}
              whileTap={cardTap}
            >
              <div className="page-card-top">
                <motion.span
                  className="page-card-icon"
                  whileHover={{ rotate: -4, scale: 1.04 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  {service.icon}
                </motion.span>
                <small>{service.tag}</small>
              </div>
              <h2>{service.title}</h2>
              <p>{service.copy}</p>
              <ul>
                {service.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </Stagger>
      </section>

      <section className="page-section container" id="systems">
        <Reveal className="page-section-head">
          <span className="eyebrow">Systems we build</span>
          <h2 className="display">Made around your work.</h2>
        </Reveal>
        <Stagger className="related-products" amount={0.12}>
          {systems.map((item) => (
            <motion.div key={item.slug} variants={cardEnter} whileHover={cardHover}>
              <Link className="related-product" href={systemPath(item.slug)}>
                <img src={item.img} alt="" loading="lazy" decoding="async" />
                <span className="eyebrow">{item.tag}</span>
                <strong>{item.title}</strong>
                <span className="text-link">
                  Read more <ArrowRight size={14} />
                </span>
              </Link>
            </motion.div>
          ))}
        </Stagger>
      </section>

      <AnimatedSection className="page-cta container">
        <div>
          <span className="eyebrow">Ready when you are</span>
          <h2 className="display">Tell us what you need built.</h2>
          <p>Share the problem. We will map the system, the timeline and the team.</p>
        </div>
        <ContactLink className="btn-dark">
          Start a project <ArrowRight size={14} />
        </ContactLink>
      </AnimatedSection>
    </PageShell>
  );
}

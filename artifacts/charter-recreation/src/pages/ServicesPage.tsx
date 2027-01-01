import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import { AnimatedSection, ContactLink, PageHero, PageShell } from '@/components/SiteLayout';
import { servicePath, services } from '@/data/services';
import { systemPath, systems } from '@/data/systems';
import { Reveal, Stagger, cardEnter, cardHover, fadeUp, motion } from '@/lib/motion';

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Services"
        title={<>Technology that<br />keeps you moving.</>}
        lead="Ten areas of work, from software and websites to networks, security and training. One partner for all of it."
        cta={{ href: '/contact', label: 'Talk to us' }}
      />

      <nav className="svc-index container" aria-label="Kinds of services">
        {services.map((service) => (
          <Link key={service.slug} href={servicePath(service.slug)}>
            <service.icon size={17} aria-hidden="true" />
            <span>{service.title}</span>
          </Link>
        ))}
      </nav>

      <div className="svc-list container">
        {services.map((service) => (
          <section className="svc" id={service.slug} key={service.slug} aria-labelledby={`${service.slug}-title`}>
            <Reveal className="svc-head">
              <span className="page-card-icon"><service.icon size={22} aria-hidden="true" /></span>
              <h2 id={`${service.slug}-title`}>{service.title}</h2>
              <p>{service.copy}</p>
              <Link className="text-link" href={`/contact?about=${encodeURIComponent(service.title)}`}>
                Ask about this <ArrowRight size={14} />
              </Link>
            </Reveal>
            <Stagger className="svc-items" amount={0.08} fast>
              {service.items.map((item) => (
                <motion.div key={item.name} variants={fadeUp}>
                  <h3>{item.name}</h3>
                  <p>{item.copy}</p>
                  {item.project && <Link href={item.project.href}>{item.project.name}</Link>}
                </motion.div>
              ))}
            </Stagger>
          </section>
        ))}
      </div>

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

import { Link, useParams } from 'wouter';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AnimatedSection, ContactLink, PageShell } from '@/components/SiteLayout';
import { getSystem, systemPath, systems } from '@/data/systems';
import { Reveal, Stagger, StaggerItem, cardEnter, cardHover, cardTap, fadeUp, heroStagger, motion, scaleIn, slideInLeft } from '@/lib/motion';
import NotFound from '@/pages/not-found';

export default function SystemDetailPage() {
  const params = useParams<{ slug: string }>();
  const system = getSystem(params.slug);

  if (!system) return <NotFound />;

  const related = systems.filter((item) => item.slug !== system.slug).slice(0, 3);

  return (
    <PageShell>
      <section className="page-hero product-detail-hero">
        <div className="motion-orb motion-orb-a" aria-hidden="true" />
        <div className="motion-orb motion-orb-b" aria-hidden="true" />
        <div className="page-hero-inner container">
          <Stagger variants={heroStagger}>
            <StaggerItem>
              <Link className="back-link" href="/services">
                <ArrowLeft size={14} /> All services
              </Link>
            </StaggerItem>
            <StaggerItem><span className="eyebrow">{system.tag}</span></StaggerItem>
            <StaggerItem><h1 className="display">{system.title}</h1></StaggerItem>
            <StaggerItem><p>{system.copy}</p></StaggerItem>
            <StaggerItem>
              <div className="page-cta-actions">
                <ContactLink className="btn-dark">
                  Talk about {system.title.toLowerCase()} <ArrowRight size={14} />
                </ContactLink>
                <Link className="text-link" href="/services">
                  Browse services <ArrowRight size={15} />
                </Link>
              </div>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      <section className="page-section container product-detail-layout">
        <Reveal variants={slideInLeft} className="product-detail-copy">
          <span className="eyebrow">Overview</span>
          <h2 className="display">Built for how you actually work.</h2>
          <p>{system.overview}</p>
          <ul className="product-outcome-list">
            {system.outcomes.map((outcome) => (
              <li key={outcome}>{outcome}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal variants={scaleIn} className="product-detail-media">
          <motion.img
            src={system.img}
            alt={`${system.title} — Data Factory Tech Hub`}
            whileHover={{ scale: 1.015 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          />
        </Reveal>
      </section>

      <section className="page-section container">
        <Reveal className="page-section-head">
          <span className="eyebrow">What you get</span>
          <h2 className="display">Inside {system.title.toLowerCase()}.</h2>
        </Reveal>
        <Stagger className="page-grid">
          {system.highlights.map((item) => (
            <motion.article
              className="page-card"
              key={item.title}
              variants={cardEnter}
              whileHover={cardHover}
              whileTap={cardTap}
            >
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </motion.article>
          ))}
        </Stagger>
        <Stagger className="product-feature-strip" fast>
          {system.features.map((feature) => (
            <motion.span key={feature} variants={fadeUp} className="product-feature-chip">{feature}</motion.span>
          ))}
        </Stagger>
      </section>

      <section className="page-section container">
        <Reveal className="page-section-head">
          <span className="eyebrow">More systems</span>
          <h2 className="display">Keep exploring.</h2>
        </Reveal>
        <Stagger className="related-products">
          {related.map((item) => (
            <motion.div key={item.slug} variants={cardEnter} whileHover={cardHover}>
              <Link className="related-product" href={systemPath(item.slug)}>
                <motion.img src={item.img} alt="" whileHover={{ scale: 1.02 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} />
                <span className="eyebrow">{item.tag}</span>
                <strong>{item.title}</strong>
                <span className="text-link">
                  Discover more <ArrowRight size={14} />
                </span>
              </Link>
            </motion.div>
          ))}
        </Stagger>
      </section>

      <AnimatedSection className="page-cta container">
        <div>
          <span className="eyebrow">Next step</span>
          <h2 className="display">Ready to put {system.title.toLowerCase()} to work?</h2>
          <p>Tell us how your team operates — we will map rollout, integrations and support.</p>
        </div>
        <ContactLink className="btn-dark">
          Get started <ArrowRight size={14} />
        </ContactLink>
      </AnimatedSection>
    </PageShell>
  );
}

import { type ReactNode } from 'react';
import { Link } from 'wouter';
import { ArrowRight, BarChart3, CreditCard, GraduationCap, HeartPulse, Music, ShieldCheck } from 'lucide-react';
import { AnimatedSection, ContactLink, PageHero, PageShell } from '@/components/SiteLayout';
import { products, productPath } from '@/data/products';
import { Reveal, motion, scaleIn, slideInLeft, slideInRight } from '@/lib/motion';

const icons: Record<string, ReactNode> = {
  'music-distribution': <Music size={22} />,
  'payment-integration': <CreditCard size={22} />,
  'clinic-systems': <HeartPulse size={22} />,
  'school-systems': <GraduationCap size={22} />,
  'security-suite': <ShieldCheck size={22} />,
  'operations-hub': <BarChart3 size={22} />,
};

export default function ProductsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Products"
        title={<>Products that<br />ship and scale.</>}
        lead="From music distribution to clinic systems — finished products and platforms ready for real operations."
        cta={{ href: '/contact', label: 'See a demo' }}
      />

      <section className="page-section container">
        <div className="product-list">
          {products.map((item, index) => (
            <article className={`product-row${index % 2 ? ' is-reverse' : ''}`} key={item.slug} id={item.slug}>
              <Reveal variants={index % 2 ? slideInRight : slideInLeft} className="product-copy">
                <span className="eyebrow">{item.tag}</span>
                <motion.div
                  className="page-card-icon"
                  whileHover={{ rotate: -4, scale: 1.04 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  {icons[item.slug]}
                </motion.div>
                <h2 className="display">
                  <Link href={productPath(item.slug)}>{item.title}</Link>
                </h2>
                <p>{item.copy}</p>
                <ul>
                  {item.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <Link className="btn-dark product-open-link" href={productPath(item.slug)}>
                  Open {item.title.toLowerCase()} <ArrowRight size={14} />
                </Link>
              </Reveal>
              <Reveal variants={scaleIn}>
                <Link className="product-media" href={productPath(item.slug)}>
                  <motion.img
                    src={item.img}
                    alt={`${item.title} — Data Factory Tech Hub`}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  />
                </Link>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      <AnimatedSection className="page-cta container">
        <div>
          <span className="eyebrow">Built to run</span>
          <h2 className="display">Pick a product. Make it yours.</h2>
          <p>We configure, launch and support every product around your team and your market.</p>
        </div>
        <ContactLink className="btn-dark">
          Talk to product <ArrowRight size={14} />
        </ContactLink>
      </AnimatedSection>
    </PageShell>
  );
}

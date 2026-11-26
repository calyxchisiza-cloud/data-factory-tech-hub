import { type ReactNode } from 'react';
import { Link } from 'wouter';
import { ArrowRight, BarChart3, CreditCard, GraduationCap, HeartPulse, Music, ShieldCheck } from 'lucide-react';
import { PageHero, PageShell } from '@/components/SiteLayout';
import { products, productPath } from '@/data/products';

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
        cta={{ href: '/#get-started', label: 'See a demo' }}
      />

      <section className="page-section container">
        <div className="product-list">
          {products.map((item, index) => (
            <article className={`product-row${index % 2 ? ' is-reverse' : ''}`} key={item.slug} id={item.slug}>
              <div className="product-copy">
                <span className="eyebrow">{item.tag}</span>
                <div className="page-card-icon">{icons[item.slug]}</div>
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
              </div>
              <Link className="product-media" href={productPath(item.slug)}>
                <img src={item.img} alt={`${item.title} — Data Factory Tech Hub`} />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="page-cta container">
        <div>
          <span className="eyebrow">Built to run</span>
          <h2 className="display">Pick a product. Make it yours.</h2>
          <p>We configure, launch and support every product around your team and your market.</p>
        </div>
        <Link className="btn-dark" href="/#get-started">
          Talk to product <ArrowRight size={14} />
        </Link>
      </section>
    </PageShell>
  );
}

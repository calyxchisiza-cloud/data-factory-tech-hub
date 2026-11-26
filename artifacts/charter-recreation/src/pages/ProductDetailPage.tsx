import { Link, useParams } from 'wouter';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PageShell } from '@/components/SiteLayout';
import { getProduct, productPath, products } from '@/data/products';
import NotFound from '@/pages/not-found';

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const product = getProduct(params.slug);

  if (!product) return <NotFound />;

  const related = products.filter((item) => item.slug !== product.slug).slice(0, 3);

  return (
    <PageShell>
      <section className="page-hero product-detail-hero">
        <div className="page-hero-inner container">
          <Link className="back-link" href="/products">
            <ArrowLeft size={14} /> All products
          </Link>
          <span className="eyebrow">{product.tag}</span>
          <h1 className="display">{product.title}</h1>
          <p>{product.copy}</p>
          <div className="page-cta-actions">
            <Link className="btn-dark" href="/#get-started">
              Talk about {product.title.toLowerCase()} <ArrowRight size={14} />
            </Link>
            <Link className="text-link" href="/products">
              Browse products <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="page-section container product-detail-layout">
        <div className="product-detail-copy">
          <span className="eyebrow">Overview</span>
          <h2 className="display">Built for how you actually work.</h2>
          <p>{product.overview}</p>
          <ul className="product-outcome-list">
            {product.outcomes.map((outcome) => (
              <li key={outcome}>{outcome}</li>
            ))}
          </ul>
        </div>
        <div className="product-detail-media">
          <img src={product.img} alt={`${product.title} — Data Factory Tech Hub`} />
        </div>
      </section>

      <section className="page-section container">
        <div className="page-section-head">
          <span className="eyebrow">What you get</span>
          <h2 className="display">Inside {product.title.toLowerCase()}.</h2>
        </div>
        <div className="page-grid">
          {product.highlights.map((item) => (
            <article className="page-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
        <ul className="product-feature-strip">
          {product.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </section>

      <section className="page-section container">
        <div className="page-section-head">
          <span className="eyebrow">More products</span>
          <h2 className="display">Keep exploring.</h2>
        </div>
        <div className="related-products">
          {related.map((item) => (
            <Link className="related-product" href={productPath(item.slug)} key={item.slug}>
              <img src={item.img} alt="" />
              <span className="eyebrow">{item.tag}</span>
              <strong>{item.title}</strong>
              <span className="text-link">
                Discover more <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="page-cta container">
        <div>
          <span className="eyebrow">Next step</span>
          <h2 className="display">Ready to put {product.title.toLowerCase()} to work?</h2>
          <p>Tell us how your team operates — we will map rollout, integrations and support.</p>
        </div>
        <Link className="btn-dark" href="/#get-started">
          Get started <ArrowRight size={14} />
        </Link>
      </section>
    </PageShell>
  );
}

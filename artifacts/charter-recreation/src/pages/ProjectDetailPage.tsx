import { Link, useParams } from 'wouter';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { AnimatedSection, ContactLink, PageShell, ProjectStatus } from '@/components/SiteLayout';
import { getProject, projectPath, projects } from '@/data/projects';
import { Reveal, Stagger, StaggerItem, cardEnter, cardHover, cardTap, heroStagger, motion, scaleIn, slideInLeft } from '@/lib/motion';
import NotFound from '@/pages/not-found';

export default function ProjectDetailPage() {
  const params = useParams<{ slug: string }>();
  const project = getProject(params.slug);

  if (!project) return <NotFound />;

  const others = projects.filter((item) => item.slug !== project.slug).slice(0, 3);

  return (
    <PageShell>
      <section className="page-hero product-detail-hero">
        <div className="motion-orb motion-orb-a" aria-hidden="true" />
        <div className="motion-orb motion-orb-b" aria-hidden="true" />
        <div className="page-hero-inner container">
          <Stagger variants={heroStagger}>
            <StaggerItem>
              <Link className="back-link" href="/projects">
                <ArrowLeft size={14} /> All projects
              </Link>
            </StaggerItem>
            <StaggerItem>
              <div className="project-meta">
                <span className="eyebrow">{project.tag}</span>
                <ProjectStatus status={project.status} />
              </div>
            </StaggerItem>
            <StaggerItem><h1 className="display">{project.name}</h1></StaggerItem>
            <StaggerItem><p>{project.copy}</p></StaggerItem>
            <StaggerItem>
              <div className="page-cta-actions">
                {project.url && (
                  <a className="btn-dark" href={project.url} target="_blank" rel="noreferrer noopener">
                    Open {project.name} <ArrowUpRight size={14} />
                  </a>
                )}
                <ContactLink className="text-link">
                  Ask about it <ArrowRight size={15} />
                </ContactLink>
              </div>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      <section className="page-section container product-detail-layout">
        <Reveal variants={slideInLeft} className="product-detail-copy">
          <span className="eyebrow">Overview</span>
          <h2 className="display">What it does.</h2>
          <p>{project.overview}</p>
          <ul className="product-outcome-list">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal variants={scaleIn} className="product-detail-media project-media">
          <img src={project.img} alt={`${project.name} on screen`} width={1280} height={800} />
        </Reveal>
      </section>

      <section className="page-section container">
        <Reveal className="page-section-head">
          <span className="eyebrow">Inside</span>
          <h2 className="display">How it helps.</h2>
        </Reveal>
        <Stagger className="page-grid">
          {project.highlights.map((item) => (
            <motion.article className="page-card" key={item.title} variants={cardEnter} whileHover={cardHover} whileTap={cardTap}>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </motion.article>
          ))}
        </Stagger>
      </section>

      <section className="page-section container">
        <Reveal className="page-section-head">
          <span className="eyebrow">More projects</span>
          <h2 className="display">Keep exploring.</h2>
        </Reveal>
        <Stagger className="related-products">
          {others.map((item) => (
            <motion.div key={item.slug} variants={cardEnter} whileHover={cardHover}>
              <Link className="related-product" href={projectPath(item.slug)}>
                <img src={item.img} alt="" loading="lazy" decoding="async" />
                <span className="eyebrow">{item.tag}</span>
                <strong>{item.name}</strong>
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
          <span className="eyebrow">Next step</span>
          <h2 className="display">Need something like {project.name}?</h2>
          <p>Tell us how your business works and we will build around it.</p>
        </div>
        <ContactLink className="btn-dark">
          Talk to us <ArrowRight size={14} />
        </ContactLink>
      </AnimatedSection>
    </PageShell>
  );
}

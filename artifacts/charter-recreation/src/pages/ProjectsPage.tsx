import { Link } from 'wouter';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AnimatedSection, ContactLink, PageHero, PageShell, ProjectStatus } from '@/components/SiteLayout';
import { projects, projectPath } from '@/data/projects';
import { Reveal, motion, scaleIn, slideInLeft, slideInRight } from '@/lib/motion';

export default function ProjectsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Projects"
        title={<>Projects we<br />have built.</>}
        lead="Systems made by Data Factory Tech Hub for shops, schools, learners and artists. Try the ones that are online. More are on the way."
        cta={{ href: '/contact', label: 'Start a project' }}
      />

      <section className="page-section container">
        <div className="product-list">
          {projects.map((item, index) => (
            <article className={`product-row${index % 2 ? ' is-reverse' : ''}`} key={item.slug} id={item.slug}>
              <Reveal variants={index % 2 ? slideInRight : slideInLeft} className="product-copy">
                <div className="project-meta">
                  <span className="eyebrow">{item.tag}</span>
                  <ProjectStatus status={item.status} />
                </div>
                <h2 className="display">
                  <Link href={projectPath(item.slug)}>{item.name}</Link>
                </h2>
                <p>{item.copy}</p>
                <ul>
                  {item.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <div className="page-cta-actions">
                  {item.url && (
                    <a className="btn-dark product-open-link" href={item.url} target="_blank" rel="noreferrer noopener">
                      Open {item.name} <ArrowUpRight size={14} />
                    </a>
                  )}
                  <Link className="text-link project-more" href={projectPath(item.slug)}>
                    Read more <ArrowRight size={14} />
                  </Link>
                </div>
              </Reveal>
              <Reveal variants={scaleIn} className="project-media-slot">
                <Link className="product-media project-media" href={projectPath(item.slug)} aria-label={`More about ${item.name}`}>
                  <motion.img
                    src={item.img}
                    alt={`${item.name} on screen`}
                    width={1280}
                    height={800}
                    loading={index ? 'lazy' : 'eager'}
                    decoding="async"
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
          <span className="eyebrow">Yours could be next</span>
          <h2 className="display">Need a system like these?</h2>
          <p>Tell us how your business works and we will build around it.</p>
        </div>
        <ContactLink className="btn-dark">
          Talk to us <ArrowRight size={14} />
        </ContactLink>
      </AnimatedSection>
    </PageShell>
  );
}

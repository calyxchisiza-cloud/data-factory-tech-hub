import { ArrowRight, BookOpen, Boxes, Braces, KeyRound, Terminal, Webhook } from 'lucide-react';
import { AnimatedSection, ContactLink, PageHero, PageShell } from '@/components/SiteLayout';
import { Stagger, cardEnter, cardHover, cardTap, motion } from '@/lib/motion';

const developerServices = [
  {
    icon: <Braces size={22} />,
    tag: '01',
    title: 'APIs',
    copy: 'REST and event-driven endpoints for payments, systems and media — documented, versioned and ready to ship against.',
    points: ['Auth & rate limits', 'Versioned endpoints', 'Clear error contracts'],
  },
  {
    icon: <Terminal size={22} />,
    tag: '02',
    title: 'Developer tools',
    copy: 'CLI helpers, dashboards and utilities that shorten the path from key to first successful call.',
    points: ['API keys & consoles', 'Request inspectors', 'Local helpers'],
  },
  {
    icon: <Boxes size={22} />,
    tag: '03',
    title: 'SDKs & libraries',
    copy: 'Lightweight client libraries so your stack talks to ours without reinventing auth, retries or payloads.',
    points: ['JavaScript / TypeScript', 'Python', 'Mobile-ready clients'],
  },
  {
    icon: <Webhook size={22} />,
    tag: '04',
    title: 'Webhooks',
    copy: 'Push status, payouts and system events into your stack the moment they happen — with signed payloads you can trust.',
    points: ['Signed deliveries', 'Retry policies', 'Event catalogs'],
  },
  {
    icon: <KeyRound size={22} />,
    tag: '05',
    title: 'Sandbox & testing',
    copy: 'A safe environment to build and break things before going live — sample data, test keys and predictable responses.',
    points: ['Test credentials', 'Sample payloads', 'Staging mirrors'],
  },
  {
    icon: <BookOpen size={22} />,
    tag: '06',
    title: 'Docs & guides',
    copy: 'Reference docs, quickstarts and recipes so your team can integrate without waiting on a call.',
    points: ['OpenAPI reference', 'Quickstarts', 'Integration recipes'],
  },
];

export default function DevelopersPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Developers"
        title={<>Build on Data Factory.<br />Ship faster.</>}
        lead="APIs, tools, SDKs and docs for teams who want to plug into our systems — payments, platforms and operations included."
        cta={{ href: '/contact', label: 'Request API access' }}
      />

      <section className="page-section container">
        <Stagger className="page-grid" amount={0.12}>
          {developerServices.map((item) => (
            <motion.article
              className="page-card"
              key={item.title}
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
                  {item.icon}
                </motion.span>
                <small>{item.tag}</small>
              </div>
              <h2>{item.title}</h2>
              <p>{item.copy}</p>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </Stagger>
      </section>

      <AnimatedSection className="page-cta container">
        <div>
          <span className="eyebrow">Coming online</span>
          <h2 className="display">Need early access?</h2>
          <p>We are opening APIs and developer tools in stages. Tell us what you are building and we will prioritize your stack.</p>
        </div>
        <ContactLink className="btn-dark">
          Talk to engineering <ArrowRight size={14} />
        </ContactLink>
      </AnimatedSection>
    </PageShell>
  );
}

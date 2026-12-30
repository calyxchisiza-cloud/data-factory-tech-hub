import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import { AnimatedSection, ContactLink, PageHero, PageShell } from '@/components/SiteLayout';
import { Stagger, cardEnter, cardHover, cardTap, motion } from '@/lib/motion';

const industries = [
  {
    name: 'Healthcare',
    category: 'CLINICS & HOSPITALS',
    stat: 'Records, billing and care in one system',
    copy: 'Paperless clinics with live patient flow, billing that reconciles, and staff tools that stay simple under pressure.',
    img: '/dfth-health-systems.jpg',
    productHref: '/services/clinic-systems',
    productLabel: 'Open clinic systems',
  },
  {
    name: 'Education',
    category: 'SCHOOLS & CAMPUSES',
    stat: 'Fees, results, one portal',
    copy: 'Connect admissions, fees, results and parent communication so campuses stop juggling disconnected tools.',
    img: '/dfth-education-systems.jpg',
    productHref: '/services/school-systems',
    productLabel: 'Open school systems',
  },
  {
    name: 'Payments & retail',
    category: 'COMMERCE',
    stat: 'PayChangu, built in',
    copy: 'Till, online and payout rails that settle themselves, designed for African payment realities.',
    img: '/dfth-payment-integration.jpg',
    productHref: '/services/payment-integration',
    productLabel: 'Open payment integration',
  },
  {
    name: 'Music & media',
    category: 'CREATIVE',
    stat: 'Ready for release day',
    copy: 'Songs, credits, rights and artwork kept together for artists and labels. Delivery to stores is planned.',
    img: '/dfth-music-artist.jpg',
    productHref: '/services/music-distribution',
    productLabel: 'Open music distribution',
  },
  {
    name: 'Security-first orgs',
    category: 'PROTECTION',
    stat: 'Locked down by design',
    copy: 'For teams where data trust is non-negotiable, with separate access, backups and careful accounts from day one.',
    img: '/dfth-cybersecurity.jpg',
    productHref: '/services/security-suite',
    productLabel: 'Open security suite',
  },
  {
    name: 'Growing businesses',
    category: 'OPERATIONS',
    stat: 'One view of everything',
    copy: 'Finance, people and delivery in sync, so leadership sees the business as it actually runs.',
    img: '/dfth-operations-team.jpg',
    productHref: '/services/operations-hub',
    productLabel: 'Open operations hub',
  },
];

export default function IndustriesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Industries"
        title={<>Built for every<br />industry we serve.</>}
        lead="African businesses move differently. Our systems are shaped around healthcare, education, commerce, music and security."
        cta={{ href: '/contact', label: 'Discuss your industry' }}
      />

      <section className="page-section container">
        <Stagger className="industry-grid" amount={0.12}>
          {industries.map((item, index) => (
            <motion.article
              className="industry-card"
              key={item.name}
              variants={cardEnter}
              whileHover={cardHover}
              whileTap={cardTap}
            >
              <motion.div
                className="industry-card-media"
                style={{
                  backgroundImage: `linear-gradient(180deg, transparent 28%, rgba(11,15,17,.72)), url(${item.img})`,
                }}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="scenario-index">0{index + 1}</span>
                <small>{item.category}</small>
              </motion.div>
              <div className="industry-card-body">
                <h2>{item.name}</h2>
                <strong>{item.stat}</strong>
                <p>{item.copy}</p>
                <Link className="text-link" href={item.productHref}>
                  {item.productLabel} <ArrowRight size={15} />
                </Link>
              </div>
            </motion.article>
          ))}
        </Stagger>
      </section>

      <AnimatedSection className="page-cta container">
        <div>
          <span className="eyebrow">Your sector</span>
          <h2 className="display">Do not see your industry?</h2>
          <p>If you run complex operations in Africa, we can still shape the right system with you.</p>
        </div>
        <ContactLink className="btn-dark">
          Tell us your context <ArrowRight size={14} />
        </ContactLink>
      </AnimatedSection>
    </PageShell>
  );
}

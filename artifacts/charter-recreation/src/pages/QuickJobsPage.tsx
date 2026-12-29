import type { ReactNode } from 'react';
import { Link } from 'wouter';
import { ArrowRight, GraduationCap, Globe2, MessageCircle, Network } from 'lucide-react';
import { AnimatedSection, PageHero, PageShell } from '@/components/SiteLayout';
import { Reveal, Stagger, cardEnter, cardHover, motion } from '@/lib/motion';

type Job = { title: string; icon: ReactNode; copy: string; points: string[]; time: string; need: string };

const jobs: Job[] = [
  {
    title: 'Websites',
    icon: <Globe2 size={22} />,
    copy: 'A clear website that helps people find you, trust you and get in touch.',
    points: ['Works well on phones', 'WhatsApp button and map', 'The web address is in your name'],
    time: 'One page: 3 to 5 days. Five to eight pages: 10 to 14 days.',
    need: 'Your logo, photos, services, and one person to approve the work.',
  },
  {
    title: 'WhatsApp for business',
    icon: <MessageCircle size={22} />,
    copy: 'Your business number set up properly, so customers get answers and messages are not lost.',
    points: ['Business profile and catalogue', 'Greeting, away and quick replies', 'Labels, and training for your staff'],
    time: 'About half a day.',
    need: 'The phone and number you use for business.',
  },
  {
    title: 'Networks and WiFi',
    icon: <Network size={22} />,
    copy: 'Internet that reaches the rooms you work in, with guests kept apart from staff.',
    points: ['A visit and a written report first', 'Cables, WiFi points and printers', 'Everything labelled, with a drawing'],
    time: 'Agreed after we visit the building.',
    need: 'Access to the building and your internet details.',
  },
  {
    title: 'Staff computer training',
    icon: <GraduationCap size={22} />,
    copy: 'Practical training at your place, using the files your staff work with every day.',
    points: ['Excel for fees, stock and marks', 'Word, email and Google Drive', 'Passwords, scams and mobile money fraud'],
    time: 'Half a day to two days, for up to 12 people.',
    need: 'A room with power, and computers to practise on.',
  },
];

const steps = [
  ['We ask first', 'We visit or call, and find out what is costing you time or customers.'],
  ['You get a written quote', 'It says what you get, what is not included, the price and the days.'],
  ['You see it halfway', 'You check the work while it is still easy to change.'],
  ['We hand it over', 'We train someone on your staff and give you your passwords and accounts.'],
];

export default function QuickJobsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Quick jobs"
        title={<>Small jobs,<br />done properly.</>}
        lead="Websites, WhatsApp, networks and staff training for schools, lodges, clinics, shops and offices in Malawi."
        cta={{ href: '/contact', label: 'Ask for a quote' }}
      />

      <section className="page-section container">
        <Stagger className="page-grid job-grid" amount={0.12}>
          {jobs.map((job) => (
            <motion.article className="page-card job-card" key={job.title} variants={cardEnter} whileHover={cardHover}>
              <div className="page-card-top">
                <span className="page-card-icon">{job.icon}</span>
              </div>
              <h2>{job.title}</h2>
              <p>{job.copy}</p>
              <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
              <dl>
                <div><dt>Time</dt><dd>{job.time}</dd></div>
                <div><dt>We need</dt><dd>{job.need}</dd></div>
              </dl>
              <Link className="text-link" href={`/contact?about=${encodeURIComponent(job.title)}`}>
                Ask about this <ArrowRight size={14} />
              </Link>
            </motion.article>
          ))}
        </Stagger>
      </section>

      <section className="page-section container">
        <Reveal className="page-section-head">
          <span className="eyebrow">How it works</span>
          <h2 className="display">You know the price first.</h2>
        </Reveal>
        <Stagger className="page-grid job-steps">
          {steps.map(([title, copy], index) => (
            <motion.article className="page-card" key={title} variants={cardEnter}>
              <div className="page-card-top"><small>{index + 1}</small></div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </motion.article>
          ))}
        </Stagger>
      </section>

      <AnimatedSection className="page-cta container">
        <div>
          <span className="eyebrow">Not sure what you need?</span>
          <h2 className="display">Tell us what slows you down.</h2>
          <p>Describe it in your own words. We will say what would fix it, or tell you if we cannot help.</p>
        </div>
        <Link className="btn-dark" href="/contact">
          Send a message <ArrowRight size={14} />
        </Link>
      </AnimatedSection>
    </PageShell>
  );
}

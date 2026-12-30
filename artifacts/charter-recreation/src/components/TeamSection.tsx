import { ArrowRight, Code2, Headphones, ShieldCheck, Workflow } from 'lucide-react';
import { Link } from 'wouter';
import { Reveal, Stagger, cardEnter, cardHover, cardTap, motion, slideInLeft } from '@/lib/motion';

const people = [
  {
    name: 'Calyx Chisiza',
    role: 'Founder & Lead Developer',
    photo: '/calyx-chisiza.jpg',
    photoPosition: 'center 8%',
    copy: 'Calyx founded Data Factory Tech Hub and leads development. He builds the software, systems and products the company delivers to clients.',
  },
  {
    name: 'Taonga Alfrad Phiri',
    role: 'Full-stack Software Engineer',
    photo: '/taonga-alfrad-phiri.jpg',
    photoPosition: 'center 28%',
    copy: 'Taonga works across the full stack, from the screens people use to the systems and APIs that keep each product running.',
  },
  {
    name: 'Evelyn Nankondwa',
    role: 'Support & Customer Relations Officer',
    photo: '/evelyn-nankondwa.jpg',
    photoPosition: 'center 20%',
    copy: 'Evelyn looks after clients after launch. She answers support requests and keeps each customer relationship in good order.',
  },
  {
    name: 'Panji Vincent Chisiza',
    role: 'Administration Officer',
    photo: '/panji-vincent-chisiza.jpg',
    photoPosition: 'center 18%',
    copy: 'Panji holds a Bachelor\'s in Business Management. He handles administration for the hub and helps keep day-to-day operations organised.',
  },
] as const;

const roles = [
  {
    icon: Workflow,
    title: 'Product',
    copy: 'We shape each system around how your team actually works, then keep it useful after launch.',
  },
  {
    icon: Code2,
    title: 'Engineering',
    copy: 'Web, mobile and internal tools, designed, built and shipped by people who stay through handover.',
  },
  {
    icon: ShieldCheck,
    title: 'Security',
    copy: 'Separate access for each person, and backups, are planned from the first line of code.',
  },
  {
    icon: Headphones,
    title: 'Support',
    copy: 'You can reach the people who built your system after it is delivered.',
  },
] as const;

export function TeamSection({ compact = false }: { compact?: boolean }) {
  return (
    <section
      className={`team-section${compact ? ' team-section-compact page-section' : ' section-pad'}`}
      id="team"
      aria-labelledby="team-title"
    >
      <div className="container">
        <Reveal variants={slideInLeft} className="team-copy team-copy-wide">
          <span className="eyebrow">The team</span>
          <h2 className="display" id="team-title">The people<br />who stay.</h2>
          <p>
            Product, engineering, administration, security and support work as one hub, so you are never handed
            between vendors. We design, build and stay with the systems that keep your business moving.
          </p>
          <Link className="text-link" href="/contact">
            Work with the team <ArrowRight size={15} />
          </Link>
        </Reveal>

        <div className="team-people">
          {people.map((person, index) => (
            <Reveal
              key={person.name}
              as={motion.article}
              className="team-person"
              variants={cardEnter}
              delay={index * 0.08}
              amount={0.12}
              whileHover={cardHover}
              whileTap={cardTap}
            >
              <img
                src={person.photo}
                alt={`${person.name}, ${person.role}`}
                style={{ objectPosition: person.photoPosition }}
              />
              <div className="team-person-copy">
                <span className="eyebrow">{person.role}</span>
                <h3>{person.name}</h3>
                <p>{person.copy}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Stagger className="team-roles">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <motion.article
                className="team-role"
                key={role.title}
                variants={cardEnter}
                whileHover={cardHover}
                whileTap={cardTap}
              >
                <span className="team-role-icon" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <h3>{role.title}</h3>
                <p>{role.copy}</p>
              </motion.article>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

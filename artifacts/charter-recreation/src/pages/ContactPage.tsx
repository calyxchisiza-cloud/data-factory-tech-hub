import { useState, type FormEvent } from 'react';
import { useSearch } from 'wouter';
import { ArrowRight, Instagram, Mail, MessageCircle } from 'lucide-react';
import { PageHero, PageShell } from '@/components/SiteLayout';
import { Reveal, Stagger, StaggerItem } from '@/lib/motion';

const channels = [
  {
    label: 'WhatsApp',
    value: '0991 688 602',
    href: 'https://wa.me/265991688602',
    detail: 'Chat with us anytime',
    icon: MessageCircle,
  },
  {
    label: 'Email',
    value: 'calyxchisiza@gmail.com',
    href: 'mailto:calyxchisiza@gmail.com',
    detail: 'Send a project brief',
    icon: Mail,
  },
  {
    label: 'Instagram',
    value: '@data_factory_tech_hub',
    href: 'https://instagram.com/data_factory_tech_hub',
    detail: 'Follow our work',
    icon: Instagram,
  },
] as const;

type Draft = { name: string; subject: string; message: string };

const EMAIL = 'calyxchisiza@gmail.com';

/** Works for people with no email app: Gmail in the browser, already filled in. */
const gmail = (draft: Draft) => `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(write(draft))}`;

const write = ({ name, subject, message }: Draft) => `Hello Data Factory Tech Hub, my name is ${name}.\n\nAbout: ${subject}\n\n${message}`;

export default function ContactPage() {
  const about = new URLSearchParams(useSearch()).get('about') ?? '';
  const [opened, setOpened] = useState<{ by: 'whatsapp' | 'email'; draft: Draft } | null>(null);
  const [copied, setCopied] = useState(false);

  /** There is no form server: the message opens, already written, in the visitor's own WhatsApp or email. */
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (key: keyof Draft) => String(data.get(key) ?? '').trim();
    const draft: Draft = { name: field('name'), subject: field('subject'), message: field('message') };
    const byEmail = ((event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value === 'email';
    if (byEmail) {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(write(draft))}`;
    } else {
      window.open(`https://wa.me/265991688602?text=${encodeURIComponent(write(draft))}`, '_blank', 'noopener');
    }
    setCopied(false);
    setOpened({ by: byEmail ? 'email' : 'whatsapp', draft });
  };

  return (
    <PageShell showContact={false}>
      <PageHero
        eyebrow="Contact"
        title={<>Talk to us.<br />We are ready.</>}
        lead="Share the problem, the project, or the idea on WhatsApp, email, Instagram, or the form below."
      />

      <section className="page-section container contact-layout">
        <Reveal className="contact-details">
          <span className="eyebrow">Reach us directly</span>
          <h2 className="display">Contact details</h2>
          <p>
            Prefer a quick message? Use WhatsApp, email, or Instagram. The form writes the message for you.
          </p>
          <Stagger className="contact-channel-list" fast>
            {channels.map((channel) => {
              const Icon = channel.icon;
              return (
                <StaggerItem key={channel.label}>
                  <a
                    className="talk-card"
                    href={channel.href}
                    target={channel.href.startsWith('http') ? '_blank' : undefined}
                    rel={channel.href.startsWith('http') ? 'noreferrer noopener' : undefined}
                  >
                    <span className="talk-card-icon"><Icon size={20} /></span>
                    <span className="talk-card-copy">
                      <small>{channel.label}</small>
                      <strong>{channel.value}</strong>
                      <span>{channel.detail}</span>
                    </span>
                    <ArrowRight size={15} className="talk-card-arrow" />
                  </a>
                </StaggerItem>
              );
            })}
          </Stagger>
        </Reveal>

        <Reveal className="contact-form-wrap" delay={0.08}>
          <span className="eyebrow">Send a message</span>
          <h2 className="display">Contact form</h2>
          <form className="contact-form" onSubmit={onSubmit}>
            <label className="contact-field">
              <span>Name</span>
              <input type="text" name="name" required placeholder="Your name" autoComplete="name" />
            </label>

            <label className="contact-field">
              <span>What is it about?</span>
              <input type="text" name="subject" required defaultValue={about} key={about} placeholder="A website, training, a system" />
            </label>

            <label className="contact-field contact-field-full">
              <span>Message</span>
              <textarea name="message" required rows={5} maxLength={1500} placeholder="What do you need, and when?" />
            </label>

            <div className="contact-form-actions">
              <button className="btn-dark" type="submit" value="whatsapp">
                Send on WhatsApp <MessageCircle size={14} />
              </button>
              <button className="btn-plain" type="submit" value="email">
                Send by email <Mail size={14} />
              </button>
              <div className="contact-form-status" role="status">
                {opened && (
                  <>
                    <p>Your message is not sent yet. Press send in {opened.by === 'email' ? 'your email app' : 'WhatsApp'} to finish.</p>
                    <p className="contact-fallback">
                      Nothing opened?
                      {opened.by === 'email' && <a href={gmail(opened.draft)} target="_blank" rel="noreferrer noopener">Open Gmail</a>}
                      <button
                        type="button"
                        onClick={() => navigator.clipboard.writeText(write(opened.draft)).then(() => setCopied(true), () => setCopied(false))}
                      >
                        {copied ? 'Copied' : 'Copy the message'}
                      </button>
                      <span>and send it to {opened.by === 'email' ? EMAIL : '0991 688 602'}</span>
                    </p>
                  </>
                )}
              </div>
            </div>
          </form>
        </Reveal>
      </section>
    </PageShell>
  );
}

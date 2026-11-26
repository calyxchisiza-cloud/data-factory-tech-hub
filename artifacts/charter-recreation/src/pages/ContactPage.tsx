import { useState, type FormEvent } from 'react';
import { ArrowRight, Instagram, Mail, MessageCircle, Send } from 'lucide-react';
import { PageHero, PageShell } from '@/components/SiteLayout';
import { Reveal, Stagger, StaggerItem, easeOut, motion } from '@/lib/motion';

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

type FormState = 'idle' | 'sending' | 'success' | 'error';

export default function ContactPage() {
  const [status, setStatus] = useState<FormState>('idle');

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus('sending');

    try {
      const body = new URLSearchParams();
      data.forEach((value, key) => {
        body.append(key, String(value));
      });

      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });

      if (!response.ok) throw new Error('Submit failed');
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <PageShell showContact={false}>
      <PageHero
        eyebrow="Contact"
        title={<>Talk to us.<br />We are ready.</>}
        lead="Share the problem, the product, or the idea — WhatsApp, email, Instagram, or the form below."
      />

      <section className="page-section container contact-layout">
        <Reveal className="contact-details">
          <span className="eyebrow">Reach us directly</span>
          <h2 className="display">Contact details</h2>
          <p>
            Prefer a quick message? Use WhatsApp, email, or Instagram. For project briefs, the form works best.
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
          <form
            className="contact-form"
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={onSubmit}
          >
            <input type="hidden" name="form-name" value="contact" />
            <p className="contact-honeypot" aria-hidden="true">
              <label>
                Don’t fill this out:
                <input name="bot-field" tabIndex={-1} autoComplete="off" />
              </label>
            </p>

            <label className="contact-field">
              <span>Name</span>
              <input type="text" name="name" required placeholder="Your name" autoComplete="name" />
            </label>

            <label className="contact-field">
              <span>Email</span>
              <input type="email" name="email" required placeholder="you@company.com" autoComplete="email" />
            </label>

            <label className="contact-field">
              <span>Phone / WhatsApp</span>
              <input type="tel" name="phone" placeholder="Optional" autoComplete="tel" />
            </label>

            <label className="contact-field">
              <span>Subject</span>
              <input type="text" name="subject" required placeholder="What do you need built?" />
            </label>

            <label className="contact-field contact-field-full">
              <span>Message</span>
              <textarea name="message" required rows={5} placeholder="Tell us about your project, timeline, and goals." />
            </label>

            <div className="contact-form-actions">
              <button className="btn-dark" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send message'} <Send size={14} />
              </button>
              {status === 'success' && (
                <motion.p
                  className="contact-form-status is-success"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: easeOut }}
                >
                  Message sent. We will get back to you soon.
                </motion.p>
              )}
              {status === 'error' && (
                <motion.p
                  className="contact-form-status is-error"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: easeOut }}
                >
                  Something went wrong. Email us at calyxchisiza@gmail.com or try WhatsApp.
                </motion.p>
              )}
            </div>
          </form>
        </Reveal>
      </section>
    </PageShell>
  );
}

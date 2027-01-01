import type { LucideIcon } from 'lucide-react';
import { AppWindow, Bot, Boxes, CloudCog, Database, Globe2, GraduationCap, Headset, Network, ShieldCheck } from 'lucide-react';
import { projectPath, projects } from '@/data/projects';
import list from './services.json';

/** The ten groups of services. The words are in services.json: the company profile (a PDF) is made from the same file. */
export type ServiceItem = { name: string; copy: string; /** The system of ours that does this, if there is one. */ project?: { name: string; href: string } };
export type Service = { slug: string; no: string; title: string; short: string; copy: string; icon: LucideIcon; items: ServiceItem[] };

const icons: LucideIcon[] = [AppWindow, Globe2, Boxes, Database, Headset, Network, CloudCog, ShieldCheck, Bot, GraduationCap];

export const services: Service[] = list.map((s, i) => ({
  slug: s.slug,
  no: String(i + 1).padStart(2, '0'),
  title: s.title,
  short: s.short,
  copy: s.copy,
  icon: icons[i],
  items: s.items.map(([name, copy, made]) => {
    const project = projects.find((p) => p.name === made);
    return { name, copy, project: project && { name: project.name, href: projectPath(project.slug) } };
  }),
}));

export const servicePath = (slug: string) => `/services#${slug}`;

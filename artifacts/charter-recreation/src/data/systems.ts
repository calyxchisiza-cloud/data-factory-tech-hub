/** Kinds of systems we build for clients. Shown under Services. Finished projects are in projects.ts. */
export type System = {
  slug: string;
  tag: string;
  title: string;
  copy: string;
  features: string[];
  img: string;
  overview: string;
  highlights: { title: string; copy: string }[];
  outcomes: string[];
};

export const systems: System[] = [
  {
    slug: 'music-distribution',
    tag: 'MUSIC',
    title: 'Music distribution',
    copy: 'Send your music to every major store from one dashboard — and watch the royalties land.',
    features: ['Release to 12+ platforms', 'Keep your masters & splits', 'Real-time stream analytics'],
    img: '/dfth-music-artist.jpg',
    overview:
      'One upload delivers your catalog to Spotify, Apple Music, Boomplay, Audiomack, YouTube Music and more. Rights stay yours, splits stay clear, and royalty reporting lands in one place.',
    highlights: [
      { title: 'Everywhere at once', copy: 'Push singles, EPs and albums to every major store from a single release flow.' },
      { title: 'Rights you keep', copy: 'Masters, splits and contracts stay documented and transparent — always yours.' },
      { title: 'Live performance', copy: 'Streams, stores and payouts update in real time so you know what is working.' },
    ],
    outcomes: ['Faster worldwide releases', 'Clearer royalty visibility', 'Less admin between you and your audience'],
  },
  {
    slug: 'payment-integration',
    tag: 'PAYMENTS',
    title: 'Payment integration',
    copy: 'PayChangu, cards and bank transfers, integrated into the software you already run.',
    features: ['PayChangu & card rails', 'Automatic reconciliation', 'Merchant dashboards'],
    img: '/dfth-payment-integration.jpg',
    overview:
      'Wire PayChangu, cards and bank transfers into your clinic, school, shop or custom software. Settlements reconcile themselves so finance teams stop chasing mismatches.',
    highlights: [
      { title: 'Local rails first', copy: 'Built around African payment realities — PayChangu, cards and bank payouts.' },
      { title: 'Inside your stack', copy: 'Connect payments to the systems you already run instead of bolting on another silo.' },
      { title: 'Books that match', copy: 'Automated reconciliation keeps till, online and payout activity aligned.' },
    ],
    outcomes: ['Fewer failed collections', 'Faster month-end close', 'Payments that feel native to your product'],
  },
  {
    slug: 'clinic-systems',
    tag: 'HEALTH',
    title: 'Clinic systems',
    copy: 'Records, billing and appointments in one place — built for clinics that need clarity, not complexity.',
    features: ['Patient records', 'Billing & claims', 'Multi-site rollout'],
    img: '/dfth-health-systems.jpg',
    overview:
      'Replace paper and scattered tools with one clinic system for visits, records, billing and multi-site operations — designed for teams who need speed on the floor.',
    highlights: [
      { title: 'Patient flow', copy: 'Check-in, history and visits stay connected so staff spend less time hunting files.' },
      { title: 'Billing included', copy: 'Charges, receipts and claims sit next to care activity — not in a separate spreadsheet.' },
      { title: 'Ready to expand', copy: 'Roll the same system across branches with shared standards and local control.' },
    ],
    outcomes: ['Less paperwork at the desk', 'Clearer patient history', 'One view across clinic sites'],
  },
  {
    slug: 'school-systems',
    tag: 'EDUCATION',
    title: 'School systems',
    copy: 'Fees, results and communication in one portal for campuses that want everything connected.',
    features: ['Fee collection', 'Results & attendance', 'Parent & staff portals'],
    img: '/dfth-education-systems.jpg',
    overview:
      'Connect admissions, fees, attendance, results and parent updates in one campus portal so schools stop juggling disconnected tools every term.',
    highlights: [
      { title: 'Fees that collect', copy: 'Parents pay online or via PayChangu with records that update automatically.' },
      { title: 'Academic clarity', copy: 'Attendance, results and reports live where teachers and admins already work.' },
      { title: 'Everyone informed', copy: 'Staff and parent portals keep communication tied to real student data.' },
    ],
    outcomes: ['Smoother fee cycles', 'Fewer lost messages', 'One source of truth for campus ops'],
  },
  {
    slug: 'security-suite',
    tag: 'SECURITY',
    title: 'Security suite',
    copy: 'Protection baked into every system — encryption, access control and monitoring as standard.',
    features: ['Threat monitoring', 'Access policies', 'Backup & recovery'],
    img: '/dfth-cybersecurity.jpg',
    overview:
      'Protect accounts, devices and data with access control, monitoring and recovery built for teams that cannot treat security as an afterthought.',
    highlights: [
      { title: 'Access with intent', copy: 'Roles, 2FA and device controls decide who gets in — and what they can touch.' },
      { title: 'Always watching', copy: 'Monitoring surfaces unusual sign-ins and risky activity before they spread.' },
      { title: 'Recoverable by design', copy: 'Backups and recovery paths keep operations moving when something goes wrong.' },
    ],
    outcomes: ['Stronger account hygiene', 'Faster incident response', 'Confidence that data stays yours'],
  },
  {
    slug: 'operations-hub',
    tag: 'OPERATIONS',
    title: 'Operations hub',
    copy: 'Finance, staff, stock and decisions — one system your team actually enjoys using.',
    features: ['Live dashboards', 'Team workflows', 'Reporting that matters'],
    img: '/dfth-operations-team.jpg',
    overview:
      'Bring finance, people, inventory and delivery into one operations hub so leadership sees the business as it actually runs — not as a pile of exports.',
    highlights: [
      { title: 'Live picture', copy: 'Dashboards pull the signals that matter across teams without weekly spreadsheet merges.' },
      { title: 'Work that flows', copy: 'Assign, track and close work with workflows shaped around how your teams operate.' },
      { title: 'Decisions with context', copy: 'Reports connect activity to outcomes so managers can act, not guess.' },
    ],
    outcomes: ['Less tool sprawl', 'Clearer ownership', 'Faster operational decisions'],
  },
];

export function getSystem(slug: string | undefined) {
  if (!slug) return undefined;
  return systems.find((system) => system.slug === slug);
}

export function systemPath(slug: string) {
  return `/services/${slug}`;
}

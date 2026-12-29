/**
 * Short content for the homepage, menus and overview pages.
 * Full service pages: lib/services.ts. Case studies and tools: lib/work.ts.
 * Contact details: lib/site.ts.
 */

export type ArtId = 'web' | 'apps' | 'erp' | 'ml' | 'analytics' | 'cloud' | 'maintenance';

export interface ServiceCard {
  art: ArtId;
  /** Matches the page address in lib/services.ts */
  slug: string;
  name: string;
  short: string;
  line: string;
  text: string;
  items: string[];
}

export const serviceCards: ServiceCard[] = [
  {
    art: 'erp', slug: 'erp-systems', name: 'ERP Systems', short: 'ERP',
    line: 'Stock, payroll and accounts in one place',
    text: 'Custom ERP that connects with Tally, POS, and your existing systems. Inventory, HR, payroll, and finance all in one place.',
    items: ['Custom ERP development', 'Tally and POS integration', 'Inventory and supply chain', 'HR, payroll and finance automation'],
  },
  {
    art: 'web', slug: 'web-development', name: 'Web Development', short: 'Web',
    line: 'Stores and portals that take real orders',
    text: 'Online stores, admin panels, order tracking systems, and custom portals. We handle design, development, and launch end to end.',
    items: ['E-commerce stores', 'Admin panels and dashboards', 'Order handling and tracking', 'Custom CMS and content portals', 'Payment gateway integration', 'Mobile-responsive design'],
  },
  {
    art: 'apps', slug: 'enterprise-apps', name: 'Enterprise Apps', short: 'Apps',
    line: 'Apps built around how your team works',
    text: 'Custom web, mobile, and desktop apps built for how your business actually works. We handle UI, backend, APIs, and deployment.',
    items: ['Web and mobile applications', 'Flutter and React Native', 'REST and GraphQL APIs', 'Progressive web apps'],
  },
  {
    art: 'analytics', slug: 'data-analytics', name: 'Data Analytics & BI', short: 'Analytics',
    line: 'Live reports instead of weekly summaries',
    text: "Power BI and Tableau dashboards, data pipelines, and live reports. See what's happening in your business without waiting for a weekly summary.",
    items: ['Power BI and Tableau dashboards', 'Data warehousing and ETL', 'Real-time reporting', 'Sales and operations analytics'],
  },
  {
    art: 'ml', slug: 'machine-learning', name: 'Machine Learning', short: 'ML',
    line: 'AI only where it saves you real time',
    text: 'Predictive models, image recognition, NLP, and recommendation systems. We only add AI where it saves you real time, not just to look impressive.',
    items: ['Predictive analytics', 'Computer vision', 'NLP and chatbots', 'Recommendation engines'],
  },
  {
    art: 'cloud', slug: 'cloud-devops', name: 'Cloud & DevOps', short: 'Cloud',
    line: "Set up properly, so it doesn't break at 2am",
    text: 'AWS, Azure, and GCP setup with Docker, Kubernetes, and CI/CD pipelines. We handle the infrastructure so you can run the business.',
    items: ['AWS, Azure and GCP setup', 'Docker and Kubernetes', 'CI/CD pipelines', 'Infrastructure as code (Terraform)'],
  },
  {
    art: 'maintenance', slug: 'maintenance-amc', name: 'Maintenance & AMC', short: 'AMC',
    line: 'Someone to call long after launch',
    text: 'Bug fixes, updates, server monitoring, and on-site visits when needed.',
    items: ['Annual maintenance contracts', 'Bug fixes and feature updates', 'Server and uptime monitoring', 'Performance optimisation', 'Security patches and backups', 'On-site support in Maharashtra'],
  },
];

export const artFor = (slug: string): ArtId => serviceCards.find((s) => s.slug === slug)?.art ?? 'web';

export const quotes = [
  { head: 'One ERP in place of four tools', text: 'Working demo in under 2 weeks. The ERP replaced 4 tools we were juggling. Our team uses it every single day.', who: 'Operations Head', org: 'Retail client, Nashik' },
  { head: 'Store and admin live in 3 weeks', text: "Site and admin panel live in 3 weeks. Order tracking, inventory sync, all of it works. Best money we've spent on tech.", who: 'Founder', org: 'E-commerce client' },
  { head: 'Live data from every site', text: 'The dashboard shows us live data across all our sites. Renewed the AMC straight away, no hesitation.', who: 'Director', org: 'Construction client' },
];

export const numbers = [
  { value: 120, suffix: '+', label: 'projects delivered' },
  { value: 98, suffix: '%', label: 'of AMC clients renew' },
  { value: 14, suffix: ' days', label: 'from kickoff to a working demo' },
  { value: 30, suffix: ' days', label: 'of free fixes and training after launch' },
];

export const steps = [
  { when: 'Day 1–3', name: 'Discovery', head: 'We understand your business', text: 'We start with a site visit or video call. We look at your workflows, your data, and what you need the software to do, then write it down and share it back with you.', out: ['Workflow map', 'Data source audit', 'Success metrics', 'Scope document'] },
  { when: 'Day 4–7', name: 'Design', head: 'Clickable screens and a fixed price', text: 'We turn the notes into clickable screens and a fixed quote. You approve every screen before we start building. Changes at this stage cost nothing.', out: ['Clickable wireframes', 'Fixed-price quote', 'Tech stack decision', 'Timeline with milestones'] },
  { when: 'Week 2 onward', name: 'Build', head: 'Working software, every Friday', text: "Development runs in weekly sprints. Every Friday you see what's been built. We connect Tally, POS, legacy SQL, and third-party APIs in this phase.", out: ['Weekly working demos', 'System integrations', 'QA and security testing', 'Staging environment'] },
  { when: 'Launch + 30 days', name: 'Launch', head: 'Live, trained and supported', text: 'We go live, train your team on-site, and hand over full documentation. For the next 30 days we fix anything that comes up at no extra cost.', out: ['Production deployment', 'On-site team training', 'Full documentation', '30-day free support'] },
];

export const values = [
  { head: 'Results over features', text: 'We care about whether the software helps your business, not how many features it has.' },
  { head: 'No hidden costs', text: "Fixed quotes, weekly updates, no surprise invoices. You always know what's happening and what it costs." },
  { head: 'Code that lasts', text: 'Clean, documented, and trainable. Your team can use and extend the system without calling us every time.' },
  { head: 'Talk to the founders', text: "You deal with us directly. No account managers, no handoffs to someone who wasn't on the original call." },
  { head: 'Everything in-house', text: "Design, frontend, backend, ML, and cloud. We don't subcontract. The team you meet is the team that builds it." },
  { head: 'We come to you', text: 'For kickoffs, training, and go-live days, we show up in person across Maharashtra.' },
];

export const promises = [
  'Fixed price before development starts',
  'Working demo within 14 days',
  'A co-founder on every call',
  'On-site support in Maharashtra',
  '30 days of free support after launch',
  'Full documentation and training',
];

export const connects = ['Tally', 'POS systems', 'Excel exports', 'Legacy SQL', 'Third-party APIs'];

export const tech = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'Flutter', 'PostgreSQL', 'MongoDB', 'AWS', 'Azure', 'Docker', 'Kubernetes', 'TensorFlow', 'PyTorch', 'Power BI', 'Tableau', 'WordPress', 'WooCommerce'];

export const industries = ['Retail and e-commerce', 'Construction and real estate', 'Hospitality', 'Healthcare', 'Manufacturing', 'Telecom'];

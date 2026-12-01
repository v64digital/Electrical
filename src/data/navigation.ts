import { publishedServices, serviceGroups } from './services';

export const mainNav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services', mega: true },
  { label: 'Projects', href: '/projects' },
  { label: 'Process', href: '/process' },
  { label: 'Resources', href: '/resources' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Contact', href: '/contact' },
];

export function getServicesMega() {
  return serviceGroups.map((g) => ({
    title: g.label,
    links: publishedServices()
      .filter((s) => s.group === g.id)
      .map((s) => ({ label: s.shortTitle, href: `/services/${s.slug}` })),
  })).filter((g) => g.links.length > 0);
}

export const footerNav = {
  services: publishedServices().slice(0, 8).map((s) => ({
    label: s.shortTitle,
    href: `/services/${s.slug}`,
  })),
  company: [
    { label: 'About', href: '/about' },
    { label: 'Projects', href: '/projects' },
    { label: 'Process', href: '/process' },
    { label: 'Resources', href: '/resources' },
    { label: 'FAQs', href: '/faqs' },
    { label: 'Contact', href: '/contact' },
    { label: 'Get an Estimate', href: '/estimate' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Use', href: '/terms' },
  ],
};

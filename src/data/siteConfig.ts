

export const siteConfig = {
  companyName: 'Providus Electrical',
  tagline: 'Professional electrical services for homes and businesses',
  websiteDomain: '' as string,

  
  phoneDisplay: '+1 825-394-2382',
  phoneTel: '+18253942382',
  whatsappDigits: '2348071038973',
  whatsappDisplay: '+2348071038973',
  whatsappEnabled: true,

  
  companyImage: '/images/providus-electrical.jpg',
  residentialImage: '/images/residential.jpg',

  email: 'info@v64digital.com',
  address: '',
  serviceAreas: [] as string[],

  social: {
    tiktok: 'https://www.tiktok.com/@V64digital',
    facebook: 'https://www.facebook.com/V64digital',
    youtube: 'https://www.youtube.com/@V64digital',
    
    instagram: 'https://www.tiktok.com/@V64digital',
    linkedin: 'https://www.tiktok.com/@V64digital',
    x: 'https://www.tiktok.com/@V64digital',
    pinterest: 'https://www.tiktok.com/@V64digital',
    threads: 'https://www.tiktok.com/@V64digital',
    telegram: 'https://www.tiktok.com/@V64digital',
    reddit: 'https://www.tiktok.com/@V64digital',
    snapchat: 'https://www.tiktok.com/@V64digital',
  },
} as const;

export function hasEmail(): boolean {
  return Boolean(siteConfig.email.trim());
}
export function hasAddress(): boolean {
  return Boolean(siteConfig.address.trim());
}
export function hasWhatsApp(): boolean {
  return siteConfig.whatsappEnabled && Boolean(siteConfig.whatsappDigits);
}

export function getMailtoHref(subject?: string, body?: string): string | null {
  if (!hasEmail()) return null;
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const q = params.toString();
  return `mailto:${siteConfig.email}${q ? `?${q}` : ''}`;
}

export function getTelHref(): string {
  return `tel:${siteConfig.phoneTel}`;
}

export function getWhatsAppHref(text?: string, digits: string = siteConfig.whatsappDigits): string | null {
  if (!hasWhatsApp()) return null;
  const params = text ? `?text=${encodeURIComponent(text)}` : '';
  return `https://wa.me/${digits}${params}`;
}


export const developerConfig = {
  companyName: 'V64 Digital',
  websiteName: 'V64Digital.com',
  websiteUrl: 'https://v64digital.com',
  image: '/images/v64-digital.jpg',
  email: 'info@v64digital.com',
  phoneDisplay: '+1 825-394-2382',
  phoneTel: '+18253942382',
  addresses: [
    { label: 'USA Address', value: '1801 Main Street, Kansas City, MO 64108, USA' },
    { label: 'Nigeria Address', value: '14/15 Prince Alaba Abiodun Oniru Road, Victoria Island, Lagos 100212, Lagos State, Nigeria' },
  ],
} as const;

import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${siteConfig.companyName}` : siteConfig.companyName;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', description || 'Professional electrical services for homes and businesses. Request an estimate or call to discuss your project.');
    if (siteConfig.websiteDomain) {
      let c = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!c) { c = document.createElement('link'); c.rel = 'canonical'; document.head.appendChild(c); }
      c.href = `${siteConfig.websiteDomain.replace(/\/$/, '')}${window.location.pathname}`;
    }
  }, [title, description]);
}

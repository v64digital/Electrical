import { footerNav } from '../../data/navigation';
import { siteConfig, developerConfig, getTelHref, getMailtoHref, getWhatsAppHref, hasEmail, hasAddress } from '../../data/siteConfig';
import { navigate } from '../../utils/router';
import { Logo } from '../ui/Logo';
import {
  IconArrowRight, IconPhone, IconEmail, IconWhatsApp, IconTikTok,
  IconFacebook, IconYouTube, IconInstagram, IconLinkedIn, IconX, IconPinterest,
  IconThreads, IconTelegram, IconReddit, IconSnapchat,
} from '../ui/Icons';

const socials = [
  { label: 'TikTok', href: siteConfig.social.tiktok, Icon: IconTikTok },
  { label: 'Facebook', href: siteConfig.social.facebook, Icon: IconFacebook },
  { label: 'YouTube', href: siteConfig.social.youtube, Icon: IconYouTube },
  { label: 'Instagram', href: siteConfig.social.instagram, Icon: IconInstagram },
  { label: 'LinkedIn', href: siteConfig.social.linkedin, Icon: IconLinkedIn },
  { label: 'X', href: siteConfig.social.x, Icon: IconX },
  { label: 'Pinterest', href: siteConfig.social.pinterest, Icon: IconPinterest },
  { label: 'Threads', href: siteConfig.social.threads, Icon: IconThreads },
  { label: 'Telegram', href: siteConfig.social.telegram, Icon: IconTelegram },
  { label: 'Reddit', href: siteConfig.social.reddit, Icon: IconReddit },
  { label: 'Snapchat', href: siteConfig.social.snapchat, Icon: IconSnapchat },
];

export function Footer() {
  const year = new Date().getFullYear();
  const go = (href: string) => (e: React.MouseEvent) => { e.preventDefault(); navigate(href); };
  const primaryWa = getWhatsAppHref('Hello, I would like to discuss an electrical project.');

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-cta-band">
          <div>
            <h2>Ready to discuss your electrical project?</h2>
            <p>Share location and scope — we will help clarify next steps.</p>
          </div>
          <a href="/estimate" className="btn btn-primary" onClick={go('/estimate')}>Get an Estimate <IconArrowRight size={18} /></a>
        </div>
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo onDark />
            <p>{siteConfig.tagline}. Residential, commercial and specialty electrical services — discuss your project by phone or estimate request.</p>
            <ul style={{ listStyle: 'none', padding: 0, marginTop: '1.25rem', fontSize: 'var(--text-sm)' }}>
              <li style={{ marginBottom: '.4rem' }}>
                <a href={getTelHref()} style={{ color: 'var(--color-muted)' }}>
                  <IconPhone size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              {primaryWa && <li style={{ marginBottom: '.4rem' }}><a href={primaryWa} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-muted)' }}><IconWhatsApp size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />WhatsApp: {siteConfig.whatsappDisplay}</a></li>}
              {hasEmail() && (
                <li style={{ marginBottom: '.4rem' }}>
                  <a href={getMailtoHref() || '#'} style={{ color: 'var(--color-muted)' }}>
                    <IconEmail size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />
                    {siteConfig.email}
                  </a>
                </li>
              )}
              {hasAddress() && <li style={{ color: 'var(--color-muted)' }}>{siteConfig.address}</li>}
            </ul>
            <div className="footer-socials" aria-label="Social media profiles">
              {socials.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                  <Icon size={19} />
                </a>
              ))}
            </div>
          </div>
          <div className="footer-col">
            <h4>Services</h4>
            <ul>{footerNav.services.map((l) => <li key={l.href}><a href={l.href} onClick={go(l.href)}>{l.label}</a></li>)}</ul>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul>{footerNav.company.map((l) => <li key={l.href}><a href={l.href} onClick={go(l.href)}>{l.label}</a></li>)}</ul>
          </div>
          <div className="footer-col">
            <h4>Legal</h4>
            <ul>{footerNav.legal.map((l) => <li key={l.href}><a href={l.href} onClick={go(l.href)}>{l.label}</a></li>)}</ul>
          </div>
        </div>
        <section className="footer-developer" aria-label="Website designer and developer">
          <div className="footer-developer-intro">
            <img className="developer-logo" src={developerConfig.image} alt="V64 Digital" loading="lazy" />
            <span className="footer-developer-label">Website Designed &amp; Developed By</span>
            <a className="footer-developer-name" href={developerConfig.websiteUrl} target="_blank" rel="noopener noreferrer">{developerConfig.companyName}</a>
            <a className="footer-developer-domain" href={developerConfig.websiteUrl} target="_blank" rel="noopener noreferrer">{developerConfig.websiteName}</a>
          </div>
          <div className="footer-developer-contact">
            <span className="footer-developer-label">Developer Contact</span>
            <a href={`mailto:${developerConfig.email}`}>{developerConfig.email}</a>
            <a href={`tel:${developerConfig.phoneTel}`}>{developerConfig.phoneDisplay}</a>
          </div>
          {developerConfig.addresses.map((address) => (
            <div className="footer-developer-address" key={address.label}>
              <span className="footer-developer-label">{address.label}</span>
              <span>{address.value}</span>
            </div>
          ))}
        </section>
        <div className="footer-bottom">
          <div>© {year} {siteConfig.companyName}. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}

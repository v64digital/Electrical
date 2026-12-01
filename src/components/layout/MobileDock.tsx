import { siteConfig, getTelHref, getWhatsAppHref, hasWhatsApp } from '../../data/siteConfig';
import { usePathname, navigate, isActivePath } from '../../utils/router';
import { IconPhone, IconWhatsApp, IconHome, IconServices, IconQuote } from '../ui/Icons';


export function MobileDock() {
  const pathname = usePathname();
  const go = (href: string) => (e: React.MouseEvent) => { e.preventDefault(); navigate(href); };
  const wa = getWhatsAppHref('Hello, I would like to discuss an electrical project.');

  return (
    <nav className="mobile-dock" aria-label="Mobile quick actions">
      <a href={getTelHref()} className="dock-item" aria-label={`Call ${siteConfig.phoneDisplay}`}>
        <IconPhone size={20} className="dock-svg dock-svg--phone" /><span>Call</span>
      </a>
      {hasWhatsApp() && wa ? (
        <a href={wa} className="dock-item" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
          <IconWhatsApp size={20} className="dock-svg dock-svg--whatsapp" /><span>WhatsApp</span>
        </a>
      ) : (
        <span className="dock-item" style={{ opacity: 0.4 }} aria-disabled="true"><IconWhatsApp size={20} className="dock-svg dock-svg--whatsapp" /><span>WhatsApp</span></span>
      )}
      <a href="/" className={`dock-item dock-home ${pathname === '/' ? 'is-active' : ''}`} onClick={go('/')} aria-label="Home" aria-current={pathname === '/' ? 'page' : undefined}>
        <span className="dock-home-icon"><IconHome size={18} className="dock-svg dock-svg--home" /></span><span>Home</span>
      </a>
      <a href="/services" className={`dock-item ${isActivePath(pathname, '/services') ? 'is-active' : ''}`} onClick={go('/services')} aria-label="Services">
        <IconServices size={20} className="dock-svg dock-svg--services" /><span>Services</span>
      </a>
      <a href="/estimate" className={`dock-item ${isActivePath(pathname, '/estimate') ? 'is-active' : ''}`} onClick={go('/estimate')} aria-label="Get an Estimate">
        <IconQuote size={20} className="dock-svg dock-svg--quote" /><span>Estimate</span>
      </a>
    </nav>
  );
}

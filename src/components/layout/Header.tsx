import { useEffect, useRef, useState } from 'react';
import { mainNav, getServicesMega } from '../../data/navigation';
import { siteConfig, getTelHref, getWhatsAppHref, hasWhatsApp } from '../../data/siteConfig';
import { usePathname, navigate, isActivePath } from '../../utils/router';
import { Logo } from '../ui/Logo';
import { IconMenu, IconClose, IconChevronDown, IconArrowRight, IconPhone, IconWhatsApp } from '../ui/Icons';

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const mega = getServicesMega();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => { setMenuOpen(false); setMegaOpen(false); }, [pathname]);
  useEffect(() => { document.body.style.overflow = menuOpen ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [menuOpen]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMenuOpen(false); setMegaOpen(false); btnRef.current?.focus(); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const go = (href: string) => (e: React.MouseEvent) => { e.preventDefault(); navigate(href); };
  const wa = getWhatsAppHref('Hello, I would like to discuss an electrical project.');

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="header-inner">
          <Logo />
          <nav className="desktop-nav" aria-label="Main">
            {mainNav.map((item) => {
              if (item.mega) {
                return (
                  <div key={item.href} className={`nav-dropdown ${megaOpen ? 'is-open' : ''}`}
                    onMouseEnter={() => setMegaOpen(true)} onMouseLeave={() => setMegaOpen(false)}>
                    <button type="button" className={`nav-link ${isActivePath(pathname, item.href) ? 'is-active' : ''}`}
                      aria-expanded={megaOpen} aria-haspopup="true" onClick={() => setMegaOpen((v) => !v)}>
                      {item.label} <IconChevronDown size={14} />
                    </button>
                    <div className="mega-menu" role="menu">
                      {mega.map((g) => (
                        <div key={g.title}>
                          <h4>{g.title}</h4>
                          {g.links.map((l) => (
                            <a key={l.href} href={l.href} role="menuitem" onClick={go(l.href)}>{l.label}</a>
                          ))}
                        </div>
                      ))}
                      <div>
                        <h4>Overview</h4>
                        <a href="/services" role="menuitem" onClick={go('/services')}>View all services</a>
                      </div>
                    </div>
                  </div>
                );
              }
              return (
                <a key={item.href} href={item.href} className={`nav-link ${isActivePath(pathname, item.href) ? 'is-active' : ''}`} onClick={go(item.href)}>{item.label}</a>
              );
            })}
          </nav>
          <div className="header-actions">
            <a href={getTelHref()} className="btn btn-secondary btn-sm" aria-label="Call">
              <IconPhone size={16} /> {siteConfig.phoneDisplay}
            </a>
            {hasWhatsApp() && wa && (
              <a href={wa} className="btn btn-whatsapp btn-sm" target="_blank" rel="noopener noreferrer"><IconWhatsApp size={16} /> WhatsApp</a>
            )}
            <a href="/estimate" className="btn btn-primary btn-sm" onClick={go('/estimate')}>
              Get an Estimate <IconArrowRight size={14} />
            </a>
          </div>
          <button ref={btnRef} type="button" className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((v) => !v)}>
            {menuOpen ? <IconClose size={22} /> : <IconMenu size={22} />}
          </button>
        </div>
      </header>
      <div className={`mobile-menu-overlay ${menuOpen ? 'is-open' : ''}`} onClick={() => setMenuOpen(false)} aria-hidden={!menuOpen} />
      <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} role="dialog" aria-modal="true" aria-label="Mobile navigation" hidden={!menuOpen}>
        <div className="mobile-menu-header">
          <Logo />
          <button type="button" className="menu-toggle" aria-label="Close menu" onClick={() => setMenuOpen(false)}><IconClose size={22} /></button>
        </div>
        <nav className="mobile-menu-nav" aria-label="Mobile">
          {mainNav.map((item) => (
            <div key={item.href}>
              <a href={item.href} className={isActivePath(pathname, item.href) ? 'is-active' : ''} onClick={go(item.href)}>{item.label}</a>
              {item.mega && (
                <div className="mobile-menu-sub">
                  {mega.flatMap((g) => g.links).slice(0, 12).map((l) => (
                    <a key={l.href} href={l.href} onClick={go(l.href)}>{l.label}</a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="mobile-menu-cta">
          <a href="/estimate" className="btn btn-primary" style={{ width: '100%' }} onClick={go('/estimate')}>Get an Estimate <IconArrowRight size={18} /></a>
          <a href={getTelHref()} className="btn btn-secondary" style={{ width: '100%' }}><IconPhone size={18} /> {siteConfig.phoneDisplay}</a>
        </div>
      </div>
    </>
  );
}

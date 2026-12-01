import { usePageMeta } from '../utils/seo';
import { siteConfig, getTelHref, getMailtoHref, getWhatsAppHref, hasEmail, hasWhatsApp, hasAddress } from '../data/siteConfig';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { EstimateForm } from '../components/forms/EstimateForm';
import { IconPhone, IconEmail, IconWhatsApp, IconLocation } from '../components/ui/Icons';

export function ContactPage() {
  usePageMeta('Contact', `Contact ${siteConfig.companyName} — phone, WhatsApp and estimate request.`);
  const wa = getWhatsAppHref('Hello, I would like to discuss an electrical project.');

  return (
    <>
      <section className="page-hero dark">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />
          <p className="eyebrow" style={{ color: 'var(--color-sky)' }}>Contact</p>
          <h1>Get in touch</h1>
          <p className="lead">Call, WhatsApp or request an estimate. Share your location and a description of the work needed.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <h2 style={{ marginBottom: '1.5rem' }}>Estimate request</h2>
              <EstimateForm />
            </div>
            <div>
              <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: '1rem' }}>Contact options</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <a href={getTelHref()} className="card" style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: 'inherit' }}>
                  <span style={{ width: '2.5rem', height: '2.5rem', borderRadius: 'var(--radius-md)', background: 'rgba(37,99,235,.1)', color: 'var(--color-electric)', display: 'grid', placeItems: 'center' }}><IconPhone size={20} /></span>
                  <div><strong style={{ display: 'block', fontSize: 'var(--text-sm)' }}>Phone</strong><span className="text-muted" style={{ fontSize: 'var(--text-sm)' }}>{siteConfig.phoneDisplay}</span></div>
                </a>
                {hasWhatsApp() && wa && (
                  <>
                    <a href={wa} target="_blank" rel="noopener noreferrer" className="card" style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: 'inherit' }}>
                      <span style={{ width: '2.5rem', height: '2.5rem', borderRadius: 'var(--radius-md)', background: 'rgba(37,99,235,.1)', color: 'var(--color-electric)', display: 'grid', placeItems: 'center' }}><IconWhatsApp size={20} /></span>
                      <div><strong style={{ display: 'block', fontSize: 'var(--text-sm)' }}>WhatsApp</strong><span className="text-muted" style={{ fontSize: 'var(--text-sm)' }}>{siteConfig.whatsappDisplay}</span></div>
                    </a>
                  </>
                )}
                {hasEmail() && (
                  <a href={getMailtoHref() || '#'} className="card" style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: 'inherit' }}>
                    <span style={{ width: '2.5rem', height: '2.5rem', borderRadius: 'var(--radius-md)', background: 'rgba(37,99,235,.1)', color: 'var(--color-electric)', display: 'grid', placeItems: 'center' }}><IconEmail size={20} /></span>
                    <div><strong style={{ display: 'block', fontSize: 'var(--text-sm)' }}>Email</strong><span className="text-muted" style={{ fontSize: 'var(--text-sm)' }}>{siteConfig.email}</span></div>
                  </a>
                )}
                {hasAddress() && (
                  <div className="card" style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                    <span style={{ width: '2.5rem', height: '2.5rem', borderRadius: 'var(--radius-md)', background: 'rgba(37,99,235,.1)', color: 'var(--color-electric)', display: 'grid', placeItems: 'center', flexShrink: 0 }}><IconLocation size={20} /></span>
                    <div><strong style={{ display: 'block', fontSize: 'var(--text-sm)' }}>Address</strong><span className="text-muted" style={{ fontSize: 'var(--text-sm)' }}>{siteConfig.address}</span></div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

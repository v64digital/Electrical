import { usePageMeta } from '../utils/seo';
import { navigate } from '../utils/router';
import { publishedServices } from '../data/services';
import { faqs } from '../data/faqs';
import { siteConfig, getTelHref, getWhatsAppHref, hasWhatsApp } from '../data/siteConfig';
import { PlaceholderImage } from '../components/ui/PlaceholderImage';
import { Accordion } from '../components/ui/Accordion';
import { IconArrowRight, IconBolt, IconShield, IconTools, IconBuilding, IconPhone, IconWhatsApp } from '../components/ui/Icons';

export function HomePage() {
  usePageMeta('Electrical Services', 'Professional electrical services for homes and businesses. Request an estimate or call to discuss your project.');
  const go = (href: string) => (e: React.MouseEvent) => { e.preventDefault(); navigate(href); };
  const wa = getWhatsAppHref('Hello, I would like to discuss an electrical project.');
  const featured = publishedServices().filter((s) =>
    ['residential-electrical', 'commercial-electrical', 'electrical-repairs-troubleshooting', 'electrical-panel-upgrades', 'lighting-installation', 'ev-charger-installation'].includes(s.slug)
  );

  return (
    <>
      <section className="hero-home">
        <div className="container hero-content">
          <p className="eyebrow" style={{ color: 'var(--color-sky)' }}>Electrical services</p>
          <h1>Clear, professional electrical work for homes and businesses</h1>
          <p className="lead">
            From repairs and upgrades to lighting, panels and emerging energy systems — share your project
            details and we will discuss suitable next steps.
          </p>
          <div className="btn-row">
            <a href="/estimate" className="btn btn-primary btn-lg" onClick={go('/estimate')}>
              Request an Estimate <IconArrowRight size={18} />
            </a>
            <a href={getTelHref()} className="btn btn-ghost btn-lg"><IconPhone size={18} /> Call</a>
            {hasWhatsApp() && wa && (
              <a href={wa} className="btn btn-whatsapp btn-lg" target="_blank" rel="noopener noreferrer">
                <IconWhatsApp size={18} /> WhatsApp
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="value-grid">
            <div className="value-card"><div className="icon-wrap"><IconBolt size={22} /></div><h3>Clear communication</h3><p>Discuss scope and options before work proceeds.</p></div>
            <div className="value-card"><div className="icon-wrap"><IconTools size={22} /></div><h3>Practical approach</h3><p>Match the work to the property and your goals.</p></div>
            <div className="value-card"><div className="icon-wrap"><IconShield size={22} /></div><h3>Safety-minded</h3><p>Prioritize safe practices and appropriate methods.</p></div>
            <div className="value-card"><div className="icon-wrap"><IconBuilding size={22} /></div><h3>Homes & businesses</h3><p>Residential and commercial categories available for enquiry.</p></div>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="split">
            <div>
              <p className="eyebrow">About</p>
              <h2>{siteConfig.companyName}</h2>
              <p className="lead">{siteConfig.tagline}.</p>
              <p>
                We focus on understanding your request, clarifying scope and discussing practical options.
                Service availability and process details are confirmed during the conversation — no invented
                credentials or coverage claims.
              </p>
              <a href="/about" className="btn btn-secondary" onClick={go('/about')}>About us <IconArrowRight size={16} /></a>
            </div>
            <PlaceholderImage variant="residential" label="Residential electrical" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <p className="eyebrow">Services</p>
            <h2>Explore electrical services</h2>
            <p className="lead" style={{ marginInline: 'auto' }}>Residential, commercial, upgrades, energy systems and specialty work — select a category to learn more.</p>
          </div>
          <div className="grid-3">
            {featured.map((s) => (
              <a key={s.slug} href={`/services/${s.slug}`} className="card service-card" onClick={go(`/services/${s.slug}`)}>
                <PlaceholderImage variant={s.placeholder as 'residential'} label={s.shortTitle} imageKey={s.slug} />
                <div className="card-body">
                  <h3>{s.shortTitle}</h3>
                  <p>{s.summary}</p>
                  <span className="card-link">Learn more <IconArrowRight size={14} /></span>
                </div>
              </a>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <a href="/services" className="btn btn-secondary" onClick={go('/services')}>All services <IconArrowRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <p className="eyebrow">Process</p>
            <h2>How a project typically progresses</h2>
          </div>
          <div className="process-timeline">
            {[
              { t: 'Enquiry', d: 'Share location, property type and a description of the work or issue.' },
              { t: 'Clarify needs', d: 'Discuss scope, constraints and any photos or details you can provide.' },
              { t: 'Estimate / next steps', d: 'When enough information is available, discuss options and an estimate if offered.' },
              { t: 'Schedule', d: 'Confirm arrangements once scope is agreed.' },
              { t: 'Work', d: 'Complete the agreed electrical work.' },
              { t: 'Handover', d: 'Explain relevant information about the completed work.' },
            ].map((s) => (
              <div key={s.t} className="process-step"><h3>{s.t}</h3><p>{s.d}</p></div>
            ))}
          </div>
          <p className="text-muted" style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: 'var(--text-sm)' }}>
            Actual workflow is subject to confirmation. No fixed response times or guarantees are implied.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '48rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <p className="eyebrow">FAQs</p>
            <h2>Common questions</h2>
          </div>
          <Accordion items={faqs.slice(0, 5).map((f) => ({ id: f.id, question: f.question, answer: f.answer }))} />
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <a href="/faqs" className="btn btn-secondary" onClick={go('/faqs')}>All FAQs <IconArrowRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <h2>Request an estimate</h2>
            <p>Tell us about the property and the work needed. Call {siteConfig.phoneDisplay} or use the estimate form.</p>
            <div className="btn-row">
              <a href="/estimate" className="btn btn-primary btn-lg" onClick={go('/estimate')}>Get an Estimate <IconArrowRight size={18} /></a>
              <a href={getTelHref()} className="btn btn-ghost"><IconPhone size={18} /> {siteConfig.phoneDisplay}</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

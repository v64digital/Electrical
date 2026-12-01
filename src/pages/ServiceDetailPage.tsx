import { usePageMeta } from '../utils/seo';
import { navigate } from '../utils/router';
import { getServiceBySlug, publishedServices } from '../data/services';
import { PlaceholderImage } from '../components/ui/PlaceholderImage';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { IconArrowRight, IconCheck } from '../components/ui/Icons';

export function ServiceDetailPage({ slug }: { slug: string }) {
  const service = getServiceBySlug(slug);
  usePageMeta(service?.metaTitle || 'Service', service?.metaDescription);
  const go = (href: string) => (e: React.MouseEvent) => { e.preventDefault(); navigate(href); };

  if (!service) {
    return (
      <section className="section"><div className="container" style={{ textAlign: 'center' }}>
        <h1>Service not found</h1>
        <a href="/services" className="btn btn-primary" onClick={go('/services')}>All services</a>
      </div></section>
    );
  }

  const related = publishedServices().filter((s) => service.related.includes(s.slug));

  return (
    <>
      <section className="page-hero dark">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: service.shortTitle }]} />
          <p className="eyebrow" style={{ color: 'var(--color-sky)' }}>Service</p>
          <h1>{service.title}</h1>
          <p className="lead">{service.intro}</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <h2>What this may cover</h2>
              <ul className="feature-list">{service.covers.map((c) => <li key={c}><IconCheck size={18} />{c}</li>)}</ul>
              {service.notes.length > 0 && (
                <>
                  <h2 style={{ marginTop: '2rem' }}>Important notes</h2>
                  <ul className="feature-list">{service.notes.map((n) => <li key={n}><IconCheck size={18} />{n}</li>)}</ul>
                </>
              )}
            </div>
            <PlaceholderImage variant={service.placeholder as 'residential'} label={service.shortTitle} imageKey={service.slug} />
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="section section-soft">
          <div className="container">
            <h2 style={{ marginBottom: '1.5rem' }}>Related services</h2>
            <div className="grid-3">
              {related.slice(0, 3).map((s) => (
                <a key={s.slug} href={`/services/${s.slug}`} className="card service-card" onClick={go(`/services/${s.slug}`)}>
                  <PlaceholderImage variant={s.placeholder as 'residential'} label={s.shortTitle} imageKey={s.slug} />
                  <div className="card-body"><h3>{s.shortTitle}</h3><p>{s.summary}</p><span className="card-link">View <IconArrowRight size={14} /></span></div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
      <section className="section">
        <div className="container">
          <div className="cta-band">
            <h2>Enquire about {service.shortTitle.toLowerCase()}</h2>
            <p>Share your location and project details for a conversation about next steps.</p>
            <div className="btn-row">
              <a href="/estimate" className="btn btn-primary btn-lg" onClick={go('/estimate')}>Get an Estimate <IconArrowRight size={18} /></a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

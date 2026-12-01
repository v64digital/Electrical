import { usePageMeta } from '../utils/seo';
import { navigate } from '../utils/router';
import { publishedServices, serviceGroups } from '../data/services';
import { PlaceholderImage } from '../components/ui/PlaceholderImage';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { IconArrowRight } from '../components/ui/Icons';

export function ServicesPage() {
  usePageMeta('Electrical Services', 'Browse residential, commercial, industrial and specialty electrical services.');
  const go = (href: string) => (e: React.MouseEvent) => { e.preventDefault(); navigate(href); };
  const all = publishedServices();

  return (
    <>
      <section className="page-hero dark">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Services' }]} />
          <p className="eyebrow" style={{ color: 'var(--color-sky)' }}>Services</p>
          <h1>Electrical services</h1>
          <p className="lead">Explore categories and individual services. Actual availability is confirmed when you discuss your project.</p>
        </div>
      </section>
      {serviceGroups.map((g) => {
        const items = all.filter((s) => s.group === g.id);
        if (!items.length) return null;
        return (
          <section key={g.id} className="section" style={{ paddingTop: g.id === 'residential' ? undefined : '2rem' }}>
            <div className="container">
              <h2 style={{ marginBottom: '1.5rem', fontSize: 'var(--text-2xl)' }}>{g.label}</h2>
              <div className="grid-3">
                {items.map((s) => (
                  <a key={s.slug} href={`/services/${s.slug}`} className="card service-card" onClick={go(`/services/${s.slug}`)}>
                    <PlaceholderImage variant={s.placeholder as 'residential'} label={s.shortTitle} imageKey={s.slug} />
                    <div className="card-body"><h3>{s.title}</h3><p>{s.summary}</p><span className="card-link">View service <IconArrowRight size={14} /></span></div>
                  </a>
                ))}
              </div>
            </div>
          </section>
        );
      })}
      <section className="section section-soft">
        <div className="container">
          <div className="cta-band">
            <h2>Not sure which service fits?</h2>
            <p>Describe the property and the work needed — we will help clarify options.</p>
            <div className="btn-row">
              <a href="/estimate" className="btn btn-primary btn-lg" onClick={go('/estimate')}>Get an Estimate <IconArrowRight size={18} /></a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

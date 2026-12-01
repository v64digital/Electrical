import { usePageMeta } from '../utils/seo';
import { siteConfig, getTelHref } from '../data/siteConfig';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { EstimateForm } from '../components/forms/EstimateForm';
import { PlaceholderImage } from '../components/ui/PlaceholderImage';

export function EstimatePage() {
  usePageMeta('Get an Estimate', 'Request an electrical estimate — share location and project details.');

  return (
    <>
      <section className="page-hero dark">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Get an Estimate' }]} />
          <p className="eyebrow" style={{ color: 'var(--color-sky)' }}>Estimate</p>
          <h1>Request an estimate</h1>
          <p className="lead">Describe the property and the work needed. You can also call {siteConfig.phoneDisplay}.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="split">
            <EstimateForm />
            <div>
              <PlaceholderImage variant="hero" label="Request an estimate" ratio="portrait" imageKey="hero" />
              <p className="text-muted" style={{ marginTop: '1.5rem', fontSize: 'var(--text-sm)' }}>
                Helpful details include location or ZIP, property type, description of the issue or desired work, and preferred timing. Photos of panels or problem areas can help when safe to take.
              </p>
              <p style={{ marginTop: '1rem' }}>
                <a href={getTelHref()} className="btn btn-secondary btn-sm">Call {siteConfig.phoneDisplay}</a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

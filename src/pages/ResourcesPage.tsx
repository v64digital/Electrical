import { usePageMeta } from '../utils/seo';
import { navigate } from '../utils/router';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { IconArrowRight } from '../components/ui/Icons';

const topics = [
  { title: 'Understanding circuit breakers', body: 'Breakers interrupt overloaded or shorted circuits. Repeated trips may indicate a problem that needs diagnosis rather than simply resetting the breaker.' },
  { title: 'GFCI protection basics', body: 'Ground-fault circuit interrupters help protect against shock in wet or damp locations. Requirements vary by code cycle and room type.' },
  { title: 'When to consider a panel upgrade', body: 'Limited capacity, outdated equipment or safety concerns can prompt a panel discussion. A qualified review of the existing installation helps determine suitability.' },
  { title: 'EV charger power needs', body: 'Level 2 chargers typically need a dedicated circuit and adequate panel capacity. Run length and installation location affect the design.' },
];

export function ResourcesPage() {
  usePageMeta('Resources', 'General electrical knowledge topics. Educational content is not a substitute for professional assessment.');
  const go = (href: string) => (e: React.MouseEvent) => { e.preventDefault(); navigate(href); };

  return (
    <>
      <section className="page-hero dark">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Resources' }]} />
          <p className="eyebrow" style={{ color: 'var(--color-sky)' }}>Education</p>
          <h1>Electrical resources</h1>
          <p className="lead">General information to support informed conversations. This is not a substitute for professional assessment of your property.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="grid-2">
            {topics.map((t) => (
              <div key={t.title} className="card"><div className="card-body"><h3>{t.title}</h3><p>{t.body}</p></div></div>
            ))}
          </div>
          <p className="text-muted" style={{ marginTop: '2rem', fontSize: 'var(--text-sm)', textAlign: 'center' }}>
            Always follow local codes and consult qualified professionals for work on your electrical system.
          </p>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <div className="cta-band">
            <h2>Have a specific question about your property?</h2>
            <div className="btn-row">
              <a href="/estimate" className="btn btn-primary btn-lg" onClick={go('/estimate')}>Get an Estimate <IconArrowRight size={18} /></a>
              <a href="/contact" className="btn btn-ghost" onClick={go('/contact')}>Contact</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import { usePageMeta } from '../utils/seo';
import { navigate } from '../utils/router';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { IconArrowRight } from '../components/ui/Icons';

export function ProjectsPage() {
  usePageMeta('Projects', 'Project examples will appear here when the owner supplies approved case content.');
  const go = (href: string) => (e: React.MouseEvent) => { e.preventDefault(); navigate(href); };

  return (
    <>
      <section className="page-hero dark">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Projects' }]} />
          <p className="eyebrow" style={{ color: 'var(--color-sky)' }}>Portfolio</p>
          <h1>Projects</h1>
          <p className="lead">Project examples will be published when the owner provides approved descriptions and photographs. No fabricated case studies are shown.</p>
        </div>
      </section>
      <section className="section">
        <div className="container" style={{ textAlign: 'center', maxWidth: '36rem' }}>
          <p className="text-muted">In the meantime, explore our services or request an estimate for your project.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.75rem', justifyContent: 'center', marginTop: '1.5rem' }}>
            <a href="/services" className="btn btn-secondary" onClick={go('/services')}>Services <IconArrowRight size={16} /></a>
            <a href="/estimate" className="btn btn-primary" onClick={go('/estimate')}>Get an Estimate</a>
          </div>
        </div>
      </section>
    </>
  );
}

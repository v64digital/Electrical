import { usePageMeta } from '../utils/seo';
import { navigate } from '../utils/router';
import { IconArrowRight, IconHome } from '../components/ui/Icons';

export function NotFoundPage() {
  usePageMeta('Page not found', 'The page you requested could not be found.');
  const go = (href: string) => (e: React.MouseEvent) => { e.preventDefault(); navigate(href); };
  return (
    <section className="section" style={{ minHeight: '50vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p className="lead" style={{ marginInline: 'auto' }}>The page you are looking for does not exist or has been moved.</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.75rem', justifyContent: 'center', marginTop: '2rem' }}>
          <a href="/" className="btn btn-primary" onClick={go('/')}><IconHome size={18} /> Home</a>
          <a href="/services" className="btn btn-secondary" onClick={go('/services')}>Services <IconArrowRight size={16} /></a>
          <a href="/contact" className="btn btn-secondary" onClick={go('/contact')}>Contact</a>
        </div>
      </div>
    </section>
  );
}

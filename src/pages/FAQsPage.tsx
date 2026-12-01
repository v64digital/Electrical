import { usePageMeta } from '../utils/seo';
import { navigate } from '../utils/router';
import { faqs } from '../data/faqs';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Accordion } from '../components/ui/Accordion';
import { IconArrowRight } from '../components/ui/Icons';

export function FAQsPage() {
  usePageMeta('FAQs', 'Frequently asked questions about electrical services, estimates and process.');
  const go = (href: string) => (e: React.MouseEvent) => { e.preventDefault(); navigate(href); };

  return (
    <>
      <section className="page-hero dark">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'FAQs' }]} />
          <p className="eyebrow" style={{ color: 'var(--color-sky)' }}>Help</p>
          <h1>Frequently asked questions</h1>
          <p className="lead">Straightforward answers. For project-specific advice, please get in touch.</p>
        </div>
      </section>
      <section className="section">
        <div className="container" style={{ maxWidth: '48rem' }}>
          <Accordion items={faqs.map((f) => ({ id: f.id, question: f.question, answer: f.answer }))} />
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <div className="cta-band">
            <h2>Still have a question?</h2>
            <div className="btn-row">
              <a href="/contact" className="btn btn-primary btn-lg" onClick={go('/contact')}>Contact us <IconArrowRight size={18} /></a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

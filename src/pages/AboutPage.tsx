import { usePageMeta } from '../utils/seo';
import { navigate } from '../utils/router';
import { siteConfig } from '../data/siteConfig';
import { PlaceholderImage } from '../components/ui/PlaceholderImage';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { IconArrowRight, IconCheck } from '../components/ui/Icons';

export function AboutPage() {
  usePageMeta('About', `About ${siteConfig.companyName} — professional electrical services for homes and businesses.`);
  const go = (href: string) => (e: React.MouseEvent) => { e.preventDefault(); navigate(href); };

  return (
    <>
      <section className="page-hero dark">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About' }]} />
          <p className="eyebrow" style={{ color: 'var(--color-sky)' }}>About</p>
          <h1>{siteConfig.companyName}</h1>
          <p className="lead">{siteConfig.tagline}. We focus on clear communication and practical electrical solutions matched to your property and goals.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <h2>Our approach</h2>
              <p>Electrical work starts with understanding the request. We discuss the property, the issue or desired outcome, and practical options before agreeing next steps.</p>
              <ul className="feature-list">
                <li><IconCheck size={18} />Clarify scope and constraints</li>
                <li><IconCheck size={18} />Discuss suitable methods and options</li>
                <li><IconCheck size={18} />Agree next steps before work proceeds</li>
                <li><IconCheck size={18} />Explain relevant handover information</li>
              </ul>
              <p className="text-muted" style={{ marginTop: '1.5rem', fontSize: 'var(--text-sm)' }}>
                No founder story, years-in-business claims, or credentials are published until the owner supplies verified details.
              </p>
            </div>
            <PlaceholderImage variant="commercial" label="Electrical work" imageKey="commercial-electrical" />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="cta-band">
            <h2>Start a conversation</h2>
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

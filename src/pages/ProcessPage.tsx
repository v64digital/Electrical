import { usePageMeta } from '../utils/seo';
import { navigate } from '../utils/router';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { IconArrowRight } from '../components/ui/Icons';

const steps = [
  { t: 'Initial enquiry', d: 'Contact us by phone, WhatsApp or estimate form with location and a brief description.' },
  { t: 'Clarify needs', d: 'Discuss the property, the work or issue, and any photos or details you can share.' },
  { t: 'Discuss scope', d: 'Review options and potential next steps based on the information available.' },
  { t: 'Estimate / proposal', d: 'When appropriate and enough detail is available, an estimate or proposal may be provided.' },
  { t: 'Scheduling', d: 'Once scope is agreed, arrangements for the work are confirmed.' },
  { t: 'Complete work', d: 'Carry out the agreed electrical work.' },
  { t: 'Handover', d: 'Explain relevant information about the completed work.' },
];

export function ProcessPage() {
  usePageMeta('Our Process', 'How an electrical project typically progresses from enquiry to handover.');
  const go = (href: string) => (e: React.MouseEvent) => { e.preventDefault(); navigate(href); };

  return (
    <>
      <section className="page-hero dark">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Process' }]} />
          <p className="eyebrow" style={{ color: 'var(--color-sky)' }}>Process</p>
          <h1>How a project progresses</h1>
          <p className="lead">A transparent outline of typical stages. Actual workflow is confirmed with you — no invented fees, timelines or guarantees.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="process-timeline">
            {steps.map((s) => <div key={s.t} className="process-step"><h3>{s.t}</h3><p>{s.d}</p></div>)}
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <div className="cta-band">
            <h2>Ready to begin?</h2>
            <div className="btn-row">
              <a href="/estimate" className="btn btn-primary btn-lg" onClick={go('/estimate')}>Get an Estimate <IconArrowRight size={18} /></a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import { usePageMeta } from '../utils/seo';
import { siteConfig } from '../data/siteConfig';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';

export function TermsPage() {
  usePageMeta('Terms of Use', `Terms of use for the ${siteConfig.companyName} website.`);
  return (
    <>
      <section className="page-hero"><div className="container container-narrow">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Terms of Use' }]} />
        <h1>Terms of Use</h1>
        <p className="text-muted">Last updated: November 2026</p>
      </div></section>
      <section className="section" style={{ paddingTop: 0 }}><div className="container container-narrow">
        <p>By using this website you agree to these terms.</p>
        <h2>Website purpose</h2>
        <p>This website provides information about electrical services and a means to make contact. Content is general information and does not constitute a binding offer or contract.</p>
        <h2>Enquiries</h2>
        <p>Submitting an enquiry does not create a contract. Any estimate or agreement is confirmed separately.</p>
        <h2>Governing law</h2>
        <p>These terms are governed by applicable law in the United States. This is a template for owner review before launch.</p>
      </div></section>
    </>
  );
}

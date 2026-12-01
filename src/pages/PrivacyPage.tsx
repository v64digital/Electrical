import { usePageMeta } from '../utils/seo';
import { siteConfig } from '../data/siteConfig';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';

export function PrivacyPage() {
  usePageMeta('Privacy Policy', `Privacy policy for ${siteConfig.companyName}.`);
  return (
    <>
      <section className="page-hero"><div className="container container-narrow">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]} />
        <h1>Privacy Policy</h1>
        <p className="text-muted">Last updated: November 2026</p>
      </div></section>
      <section className="section" style={{ paddingTop: 0 }}><div className="container container-narrow">
        <p>This notice describes how {siteConfig.companyName} handles personal information when you use this website or contact us.</p>
        <h2>Information we collect</h2>
        <p>When you request an estimate you may provide your name, email, phone, location and project details. This is used only to respond to your enquiry.</p>
        <p>This website does not operate a server-side form processor. When email is configured, enquiries use a mailto link. We do not store form submissions on this website.</p>
        <h2>Contact</h2>
        <p>For privacy questions, use the contact details on the Contact page. This is a template for owner review before launch.</p>
      </div></section>
    </>
  );
}

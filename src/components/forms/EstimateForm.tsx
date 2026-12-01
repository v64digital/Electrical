import { useState, type FormEvent } from 'react';
import { siteConfig, hasEmail, getMailtoHref, getTelHref, getWhatsAppHref, hasWhatsApp } from '../../data/siteConfig';
import { publishedServices } from '../../data/services';
import { navigate } from '../../utils/router';

type F = { name: string; email: string; phone: string; location: string; service: string; description: string; consent: boolean };
type E = Partial<Record<keyof F, string>>;
const init: F = { name: '', email: '', phone: '', location: '', service: '', description: '', consent: false };

export function EstimateForm() {
  const [form, setForm] = useState<F>(init);
  const [errors, setErrors] = useState<E>({});
  const [submitted, setSubmitted] = useState(false);
  const emailOk = hasEmail();

  const update = (k: keyof F, v: string | boolean) => {
    setForm((p) => ({ ...p, [k]: v }));
    setErrors((p) => { const n = { ...p }; delete n[k]; return n; });
  };

  const validate = () => {
    const e: E = {};
    if (!form.name.trim()) e.name = 'Please enter your name.';
    if (!form.email.trim()) e.email = 'Please enter your email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email.';
    if (!form.location.trim()) e.location = 'Please enter project location or ZIP.';
    if (!form.description.trim()) e.description = 'Please describe the work needed.';
    if (!form.consent) e.consent = 'Please confirm the privacy acknowledgement.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    if (!emailOk) return;
    const subject = `Estimate request from ${form.name}`;
    const body = [
      `Name: ${form.name}`, `Email: ${form.email}`,
      form.phone ? `Phone: ${form.phone}` : null,
      `Location: ${form.location}`,
      form.service ? `Service: ${form.service}` : null,
      '', 'Description:', form.description,
    ].filter(Boolean).join('\n');
    const href = getMailtoHref(subject, body);
    if (href) { window.location.href = href; setSubmitted(true); }
  };

  if (!emailOk) {
    return (
      <div className="form-note">
        <p style={{ margin: 0 }}>
          The estimate form will activate once a business email is configured. Until then, please call{' '}
          <a href={getTelHref()}>{siteConfig.phoneDisplay}</a>
          {hasWhatsApp() && <> or <a href={getWhatsAppHref('Hello, I would like an electrical estimate.') || '#'} target="_blank" rel="noopener noreferrer">WhatsApp</a></>}.
        </p>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="form-success" role="status">
        <p style={{ margin: 0 }}>Your email app should open with your request ready. Please send it from there to complete your message.</p>
        <button type="button" className="btn btn-secondary btn-sm" style={{ marginTop: '1rem' }} onClick={() => { setSubmitted(false); setForm(init); }}>Send another</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="ef-name">Full name *</label>
        <input id="ef-name" className={`form-input ${errors.name ? 'is-invalid' : ''}`} type="text" autoComplete="name" value={form.name} onChange={(e) => update('name', e.target.value)} required />
        {errors.name && <p className="error">{errors.name}</p>}
      </div>
      <div className="form-group">
        <label htmlFor="ef-email">Email *</label>
        <input id="ef-email" className={`form-input ${errors.email ? 'is-invalid' : ''}`} type="email" autoComplete="email" value={form.email} onChange={(e) => update('email', e.target.value)} required />
        {errors.email && <p className="error">{errors.email}</p>}
      </div>
      <div className="form-group">
        <label htmlFor="ef-phone">Phone (encouraged)</label>
        <input id="ef-phone" className="form-input" type="tel" autoComplete="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
      </div>
      <div className="form-group">
        <label htmlFor="ef-loc">Project location / ZIP *</label>
        <input id="ef-loc" className={`form-input ${errors.location ? 'is-invalid' : ''}`} type="text" value={form.location} onChange={(e) => update('location', e.target.value)} required />
        {errors.location && <p className="error">{errors.location}</p>}
      </div>
      <div className="form-group">
        <label htmlFor="ef-svc">Service type</label>
        <select id="ef-svc" className="form-select" value={form.service} onChange={(e) => update('service', e.target.value)}>
          <option value="">Select a category</option>
          {publishedServices().map((s) => <option key={s.slug} value={s.title}>{s.title}</option>)}
          <option value="Other / not sure">Other / not sure</option>
        </select>
      </div>
      <div className="form-group">
        <label htmlFor="ef-desc">Project description *</label>
        <textarea id="ef-desc" className={`form-textarea ${errors.description ? 'is-invalid' : ''}`} value={form.description} onChange={(e) => update('description', e.target.value)} placeholder="Describe the issue or work needed, property type, and any relevant details." required />
        {errors.description && <p className="error">{errors.description}</p>}
      </div>
      <div className="form-group">
        <label className="form-checkbox">
          <input type="checkbox" checked={form.consent} onChange={(e) => update('consent', e.target.checked)} />
          <span>I understand my details will be used to respond to this enquiry. See the <a href="/privacy" onClick={(e) => { e.preventDefault(); navigate('/privacy'); }}>Privacy Policy</a>.</span>
        </label>
        {errors.consent && <p className="error">{errors.consent}</p>}
      </div>
      <div className="form-actions">
        <button type="submit" className="btn btn-primary btn-lg">Open email to send request</button>
      </div>
      <p className="hint" style={{ marginTop: '1rem' }}>Submitting opens your email app with a pre-filled message. You must send it yourself. No data is stored on this website.</p>
    </form>
  );
}

import { siteConfig } from '../../data/siteConfig';
import { navigate } from '../../utils/router';

export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <a
      href="/"
      className="logo-link"
      onClick={(e) => { e.preventDefault(); navigate('/'); }}
      style={onDark ? { color: 'var(--color-white)' } : undefined}
    >
      <span className="logo-mark" aria-hidden="true">
        <img src={siteConfig.companyImage} alt="" />
      </span>
      <span>{siteConfig.companyName}</span>
    </a>
  );
}

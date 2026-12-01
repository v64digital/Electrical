import { navigate } from '../../utils/router';
type C = { label: string; href?: string };
export function Breadcrumbs({ items }: { items: C[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      {items.map((item, i) => (
        <span key={i} style={{ display: 'contents' }}>
          {i > 0 && <span className="sep" aria-hidden="true">/</span>}
          {i === items.length - 1 || !item.href ? (
            <span aria-current={i === items.length - 1 ? 'page' : undefined}>{item.label}</span>
          ) : (
            <a href={item.href} onClick={(e) => { e.preventDefault(); navigate(item.href!); }}>{item.label}</a>
          )}
        </span>
      ))}
    </nav>
  );
}

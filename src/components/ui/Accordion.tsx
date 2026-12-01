import { useId, useState } from 'react';
import { IconChevronDown } from './Icons';
export function Accordion({ items }: { items: { id: string; question: string; answer: string }[] }) {
  const base = useId();
  const [open, setOpen] = useState<Set<string>>(new Set());
  return (
    <div className="accordion">
      {items.map((item) => {
        const isOpen = open.has(item.id);
        return (
          <div className="accordion-item" key={item.id}>
            <button type="button" id={`${base}-t-${item.id}`} className="accordion-trigger"
              aria-expanded={isOpen} aria-controls={`${base}-p-${item.id}`}
              onClick={() => setOpen((p) => { const n = new Set<string>(); if (!p.has(item.id)) n.add(item.id); return n; })}>
              {item.question}
              <IconChevronDown size={20} />
            </button>
            <div id={`${base}-p-${item.id}`} role="region" aria-labelledby={`${base}-t-${item.id}`} className="accordion-panel" hidden={!isOpen}>
              <p style={{ margin: 0 }}>{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

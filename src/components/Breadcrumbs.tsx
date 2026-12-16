import { Link } from '@tanstack/react-router';
import { ChevronRight } from 'lucide-react';
import type { Crumb } from '@/lib/seo';

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-brand-grey">
        {items.map((item, i) => (
          <li key={item.to ?? item.name} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight size={12} aria-hidden="true" className="text-brand-border" />}
            {item.to ? (
              <Link to={item.to} className="hover:text-brand-orange transition-colors">
                {item.name}
              </Link>
            ) : (
              <span aria-current="page" className="font-bold text-brand-black">
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

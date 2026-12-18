import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface Crumb {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items, dark = false }: { items: Crumb[]; dark?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs ${
          dark ? 'text-[#D6DAE6]' : 'text-[#6B6F80]'
        }`}
      >
        <li>
          <Link
            to="/"
            className={`transition-colors ${dark ? 'hover:text-white' : 'hover:text-[#0B0B10]'}`}
          >
            Home
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={item.label} className="inline-flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            {item.to && idx < items.length - 1 ? (
              <Link
                to={item.to}
                className={`transition-colors ${dark ? 'hover:text-white' : 'hover:text-[#0B0B10]'}`}
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className={dark ? 'text-white font-medium' : 'text-[#0B0B10] font-medium'}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle: string;
  crumbs: Crumb[];
  children?: React.ReactNode;
}

export function PageHero({ eyebrow, title, subtitle, crumbs, children }: PageHeroProps) {
  return (
    <section className="bg-[#0B0B10] text-[#F7F8FC] pt-28 pb-16 md:pt-32 md:pb-20 diagonal-bottom-dark">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <Breadcrumbs items={crumbs} dark />
        {eyebrow && (
          <p className="text-xs font-semibold tracking-wider uppercase text-[#E4DAFB] mb-3">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display text-[clamp(2.5rem,5vw,4.25rem)] font-extrabold uppercase tracking-tight leading-[0.98] max-w-4xl">
          {title}
        </h1>
        <p className="mt-4 text-base md:text-lg text-[#D6DAE6] max-w-2xl leading-relaxed">
          {subtitle}
        </p>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}

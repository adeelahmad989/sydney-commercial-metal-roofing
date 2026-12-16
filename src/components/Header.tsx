import { useEffect, useState } from 'react';
import { Link, useLocation } from '@tanstack/react-router';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';
import { site } from '@/config/site';
import type { AppPath } from '@/lib/seo';
import { Wordmark } from '@/components/Wordmark';

interface NavItem {
  label: string;
  to?: AppPath;
  children?: { label: string; to: AppPath }[];
}

const nav: NavItem[] = [
  { label: 'Roof Replacement', to: '/commercial-roof-replacement' as const },
  {
    label: 'Services',
    children: [
      { label: 'Strata Roofing', to: '/strata-roofing' as const },
      { label: 'Retail and Office', to: '/retail-office-roofing' as const },
      { label: 'Schools and Community', to: '/schools-community-roofing' as const },
      { label: 'Commercial Roof Repairs', to: '/commercial-roof-repairs' as const },
      { label: 'Roof Inspections', to: '/commercial-roof-inspection' as const },
    ],
  },
  { label: 'Profiles', to: '/metal-roof-profiles' as const },
  { label: 'Cost', to: '/commercial-roof-cost' as const },
  { label: 'Areas', to: '/areas' as const },
  { label: 'About', to: '/about' as const },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-brand-border">
      <div className="container-site px-site">
        <div className="flex h-16 items-center justify-between gap-6 lg:h-[72px]">
          <Link to="/" aria-label="Sydney Commercial Metal Roofing home" className="shrink-0">
            <Wordmark dark />
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Primary" className="hidden xl:flex items-center gap-7">
            {nav.map((item) =>
              item.children ? (
                <div key={item.label} className="relative group">
                  <button
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={servicesOpen}
                    onClick={() => setServicesOpen((v) => !v)}
                    className="flex items-center gap-1 py-5 text-[15px] font-bold text-brand-black hover:text-brand-orange transition-colors"
                  >
                    {item.label}
                    <ChevronDown size={15} strokeWidth={2.5} aria-hidden="true" />
                  </button>
                  <div
                    className={`invisible opacity-0 group-hover:visible group-hover:opacity-100 focus-within:visible focus-within:opacity-100 transition-opacity duration-150 absolute left-0 top-full w-64 border border-brand-border bg-white shadow-sm py-2 ${
                      servicesOpen ? 'visible opacity-100' : ''
                    }`}
                  >
                    {item.children.map((child) => (
                      <Link
                        key={child.to}
                        to={child.to}
                        className="block px-5 py-2.5 text-[15px] font-normal text-brand-black hover:bg-brand-off hover:text-brand-orange transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={item.label}
                  to={item.to!}
                  className="py-5 text-[15px] font-bold text-brand-black hover:text-brand-orange transition-colors"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="hidden xl:flex items-center gap-5">
            {site.phone && (
              <a
                href={`tel:${site.phone.replace(/\s/g, '')}`}
                className="flex items-center gap-2 text-[15px] font-bold text-brand-black hover:text-brand-orange transition-colors"
              >
                <Phone size={16} aria-hidden="true" />
                {site.phone}
              </a>
            )}
            <Link to="/roof-walk" className="btn-primary !min-h-0 !px-6 !py-3">
              Book a Roof Walk
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="xl:hidden flex items-center justify-center w-11 h-11 -mr-2 text-brand-black"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav
          aria-label="Mobile"
          className="xl:hidden absolute left-0 right-0 top-full bg-white border-b border-brand-border max-h-[calc(100dvh-4rem)] overflow-y-auto"
        >
          <div className="px-site py-6 flex flex-col gap-1">
            {nav.map((item) => (
              <div key={item.label}>
                {item.children ? (
                  <>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between py-3 text-[17px] font-bold text-brand-black"
                      aria-expanded={servicesOpen}
                      onClick={() => setServicesOpen((v) => !v)}
                    >
                      {item.label}
                      <ChevronDown
                        size={18}
                        aria-hidden="true"
                        className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {servicesOpen && (
                      <div className="pl-4 pb-2 flex flex-col">
                        {item.children.map((child) => (
                          <Link
                            key={child.to}
                            to={child.to}
                            className="py-2.5 text-[16px] text-brand-grey"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    to={item.to!}
                    className="block py-3 text-[17px] font-bold text-brand-black"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
            <div className="mt-4 flex flex-col gap-3">
              {site.phone && (
                <a
                  href={`tel:${site.phone.replace(/\s/g, '')}`}
                  className="btn-outline"
                >
                  <Phone size={16} aria-hidden="true" />
                  {site.phone}
                </a>
              )}
              <Link to="/roof-walk" className="btn-primary">
                Book a Roof Walk
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

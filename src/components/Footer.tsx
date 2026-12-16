import { Link } from '@tanstack/react-router';
import { site, footerCredits } from '@/config/site';
import { Wordmark } from '@/components/Wordmark';

const serviceLinks = [
  { label: 'Commercial Roof Replacement', to: '/commercial-roof-replacement' as const },
  { label: 'Strata Roofing', to: '/strata-roofing' as const },
  { label: 'Retail and Office Roofing', to: '/retail-office-roofing' as const },
  { label: 'Schools and Community Roofing', to: '/schools-community-roofing' as const },
  { label: 'Commercial Roof Repairs', to: '/commercial-roof-repairs' as const },
  { label: 'Roof Inspections', to: '/commercial-roof-inspection' as const },
];

const moreLinks = [
  { label: 'Metal Roof Profiles', to: '/metal-roof-profiles' as const },
  { label: 'How a Job Runs', to: '/how-a-job-runs' as const },
  { label: 'Commercial Roof Cost', to: '/commercial-roof-cost' as const },
  { label: 'Areas We Cover', to: '/areas' as const },
  { label: 'About Us', to: '/about' as const },
  { label: 'FAQ', to: '/faq' as const },
];

export function Footer() {
  return (
    <footer className="bg-brand-black text-white">
      <div className="container-site px-site">
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-8 lg:py-20">
          <div>
            <Link to="/" aria-label="Sydney Commercial Metal Roofing home" className="inline-block">
              <Wordmark light size="lg" />
            </Link>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/70">
              Metal re-roofs for strata, retail, office and school buildings across{' '}
              {site.serviceArea}
            </p>
            <div className="mt-8 space-y-1 text-[15px] text-white/70">
              {site.phone ? (
                <a
                  href={`tel:${site.phone.replace(/\s/g, '')}`}
                  className="block font-bold text-white hover:text-brand-orange transition-colors"
                >
                  {site.phone}
                </a>
              ) : null}
              {site.email ? (
                <a
                  href={`mailto:${site.email}`}
                  className="block font-bold text-white hover:text-brand-orange transition-colors"
                >
                  {site.email}
                </a>
              ) : null}
              <p>ABN {site.abn}</p>
              <p>{site.licence}</p>
            </div>
          </div>

          <nav aria-label="Footer services">
            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-white/50">
              Services
            </p>
            <ul className="mt-5 space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[15px] text-white/80 hover:text-brand-orange transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer more information">
            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-white/50">
              More
            </p>
            <ul className="mt-5 space-y-3">
              {moreLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[15px] text-white/80 hover:text-brand-orange transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="border-t border-white/15 py-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-3">
              <p className="max-w-2xl text-[13px] leading-relaxed text-white/60">
                {site.footerLegal}
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-white/60">
                <Link to="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
                <Link to="/terms" className="hover:text-white transition-colors">
                  Terms of Use
                </Link>
              </div>
            </div>
            <div className="flex flex-col gap-1.5 text-sm text-white/75 lg:items-end lg:text-right">
              <p>
                Intellectual Property (IP):{' '}
                <span className="font-bold text-white">{footerCredits.vigs.label}</span>
              </p>
              <p>
                Marketing:{' '}
                {footerCredits.marketing.url ? (
                  <a
                    href={footerCredits.marketing.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-white underline underline-offset-4 hover:text-brand-orange transition-colors"
                  >
                    {footerCredits.marketing.label}
                  </a>
                ) : (
                  <span className="font-bold text-white">{footerCredits.marketing.label}</span>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

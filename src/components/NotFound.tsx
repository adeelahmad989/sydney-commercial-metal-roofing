import { Link } from '@tanstack/react-router';

const links = [
  { label: 'Commercial Roof Replacement', to: '/commercial-roof-replacement' as const },
  { label: 'Strata Roofing', to: '/strata-roofing' as const },
  { label: 'Retail and Office Roofing', to: '/retail-office-roofing' as const },
  { label: 'Schools and Community Roofing', to: '/schools-community-roofing' as const },
  { label: 'Commercial Roof Repairs', to: '/commercial-roof-repairs' as const },
  { label: 'Roof Inspections', to: '/commercial-roof-inspection' as const },
  { label: 'Metal Roof Profiles', to: '/metal-roof-profiles' as const },
  { label: 'How a Job Runs', to: '/how-a-job-runs' as const },
  { label: 'Commercial Roof Cost', to: '/commercial-roof-cost' as const },
  { label: 'Areas We Cover', to: '/areas' as const },
];

export function NotFound() {
  return (
    <>
      <section className="bg-brand-off min-h-[70vh]">
        <div className="container-site px-site py-20 lg:py-28">
          <p className="text-[88px] font-bold leading-none text-brand-orange sm:text-[120px]">404</p>
          <h1 className="mt-6 h1-internal-fluid font-bold text-brand-black max-w-xl">
            That page does not exist
          </h1>
          <p className="mt-6 body-fluid text-brand-grey max-w-xl">
            The address may be mistyped or the page may have moved. Here are the pages people
            usually want.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link to="/" className="btn-primary">
              Go to the homepage
            </Link>
            <Link to="/roof-walk" className="btn-outline">
              Book a Roof Walk
            </Link>
          </div>

          <nav aria-label="Popular pages" className="mt-16 border-t border-brand-border pt-8 max-w-2xl">
            <p className="eyebrow">Popular pages</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {links.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[16px] font-bold text-brand-black hover:text-brand-orange transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </>
  );
}

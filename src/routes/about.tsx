import { createFileRoute, Link } from '@tanstack/react-router';
import { seoHead, roofContractorSchema, breadcrumbSchema } from '@/lib/seo';
import { CredentialsStrip, CtaSection } from '@/components/SharedSections';
import { img, srcSet } from '@/config/images';
import { site } from '@/config/site';

const crumb = [{ name: 'Home', to: '/' as const }, { name: 'About', path: '/about' }];

function About() {
  return (
    <>
      <section className="bg-brand-off border-b border-brand-border">
        <div className="container-site px-site">
          <div className="grid lg:grid-cols-[45fr_55fr] lg:gap-14">
            <div className="flex flex-col justify-center py-12 lg:py-20 lg:pr-4">
              <p className="eyebrow-orange">About Us</p>
              <h1 className="mt-3 h1-internal-fluid font-bold text-brand-black">
                About Sydney Commercial Metal Roofing
              </h1>
              <p className="mt-6 body-fluid text-brand-grey max-w-lg">
                A licensed NSW commercial roofing contractor focused on one trade: metal roofing
                for strata, retail, office and school buildings across Sydney.
              </p>
            </div>
            <figure className="relative min-h-[320px] overflow-hidden sm:min-h-[440px] lg:min-h-[520px] -mx-5 sm:-mx-8 md:-mx-10 lg:mx-0 lg:my-8">
              <img
                src={img.steelFacade(1400)}
                srcSet={srcSet(img.steelFacade)}
                sizes="(max-width: 1024px) 100vw, 55vw"
                alt="Commercial building with steel cladding, development placeholder photography"
                width={1400}
                height={933}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 lg:py-28">
        <div className="container-site px-site">
          <div className="grid lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <h2 className="h2-fluid font-bold text-brand-black max-w-md">
              One trade, done properly
            </h2>
            <div className="mt-8 lg:mt-0 prose-editorial">
              <p>
                Sydney Commercial Metal Roofing is a business name of Primeline Roofing Pty
                Limited (ABN {site.abn}). We hold NSW Contractor Licence 490166C and carry{' '}
                {site.liability.toLowerCase()} insurance.
              </p>
              <p>
                We do one thing: commercial metal roofing. Re-roofs and new roofs for strata
                buildings, retail and office premises, schools and community buildings, along
                with the inspections and repairs that keep those roofs honest between
                replacements. We do not branch into unrelated trades, because the commercial
                roofing discipline, staging occupied buildings, scoping in writing and handing
                over documented work, is a full job on its own.
              </p>
              <p>
                Our experience base is{' '}
                <strong>{site.experienceStatement}</strong> That statement covers work by team
                members across their careers, and we present it that way deliberately: it is the
                experience behind our process, not a count of projects this brand has completed.
              </p>
              <p>
                What you can expect from us is straightforward: a roof walk before any price,
                a written scope you can take to a committee or owner, staged installation that
                keeps the building weathertight, and handover documents that stand on their own.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CredentialsStrip />

      <section className="py-12 sm:py-16 md:py-20 lg:py-28">
        <div className="container-site px-site">
          <div className="max-w-3xl">
            <p className="eyebrow">Our process</p>
            <h2 className="mt-3 h2-fluid font-bold text-brand-black">
              Where to see how we work
            </h2>
            <p className="mt-6 body-fluid text-brand-grey">
              The clearest picture of how we operate is the process itself. See how a job runs
              from first inspection to documented handover, or go straight to booking the roof
              walk that starts it.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link to="/how-a-job-runs" className="btn-secondary">
                How a job runs
              </Link>
              <Link to="/roof-walk" className="btn-outline">
                Book a Roof Walk
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}

export const Route = createFileRoute('/about')({
  head: () =>
    seoHead({
      title: "About Us | Licensed NSW Commercial Roofing Contractor",
      description: "Sydney Commercial Metal Roofing: a licensed NSW commercial roofing contractor for strata, retail, office and school buildings. Licence 490166C, $20m public liability.",
      path: "/about",
      jsonLd: [roofContractorSchema(), breadcrumbSchema(crumb)],
    }),
  component: About,
});

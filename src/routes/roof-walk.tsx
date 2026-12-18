import { createFileRoute, Link } from '@tanstack/react-router';
import { seoHead, roofContractorSchema, breadcrumbSchema } from '@/lib/seo';
import { Wordmark } from '@/components/Wordmark';
import { site, ghl } from '@/config/site';

const crumb = [{ name: 'Home', to: '/' as const }, { name: 'Roof Walk', path: '/roof-walk' }];

const steps = [
  {
    number: '01',
    title: 'Pick a time.',
    body: 'Choose a time that suits you or your manager, and tell us about the building.',
  },
  {
    number: '02',
    title: 'We walk the roof and note access, occupants and any approvals.',
    body: 'A structured inspection on site, recording condition, access and the constraints that shape the scope.',
  },
  {
    number: '03',
    title: 'You receive the written scope, staging plan and price.',
    body: 'Documents prepared to take to your committee or owner, with the price matching the scope line for line.',
  },
];

function RoofWalk() {
  return (
    <>
      {/* Minimal brand header: no competing navigation */}
      <header className="border-b border-brand-border bg-white">
        <div className="container-site px-site">
          <div className="flex h-16 items-center justify-between">
            <Link to="/" aria-label="Sydney Commercial Metal Roofing home">
              <Wordmark dark />
            </Link>
            {site.phone && (
              <a
                href={`tel:${site.phone.replace(/\s/g, '')}`}
                className="text-[15px] font-bold text-brand-black hover:text-brand-orange transition-colors"
              >
                {site.phone}
              </a>
            )}
          </div>
        </div>
      </header>

      <main>
        <section className="bg-brand-off">
          <div className="container-site px-site">
            <div className="grid lg:grid-cols-[55fr_45fr] lg:gap-16">
              <div className="py-12 lg:py-20">
                <p className="eyebrow-orange">Roof Walk</p>
                <h1 className="mt-3 h1-internal-fluid font-bold text-brand-black">
                  Book a Roof Walk and Written Scope
                </h1>
                <p className="mt-6 body-fluid text-brand-grey max-w-xl">
                  We inspect the roof with you or your manager, then send a written scope,
                  staging plan and price you can take to your committee or owner.
                </p>

                {/* Three steps */}
                <div className="mt-12 border-t-2 border-brand-black">
                  {steps.map((step) => (
                    <div key={step.number} className="grid grid-cols-[72px_1fr] gap-4 border-b border-brand-border py-6 sm:grid-cols-[96px_1fr] sm:gap-6">
                      <p className="text-[40px] font-bold leading-none text-brand-orange sm:text-[52px]">
                        {step.number}
                      </p>
                      <div>
                        <h2 className="text-[19px] font-bold leading-snug sm:text-[22px]">
                          {step.title}
                        </h2>
                        <p className="mt-2 text-[15px] leading-relaxed text-brand-grey sm:text-[16px]">
                          {step.body}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Verified credentials */}
                <dl className="mt-10 grid gap-6 sm:grid-cols-3">
                  {[
                    ['Licence', 'NSW Contractor Licence 490166C'],
                    ['Insurance', '$20 million public liability'],
                    ['Experience', site.experienceStatement],
                  ].map(([label, value]) => (
                    <div key={label} className="border-t-2 border-brand-orange pt-4">
                      <dt className="text-[12px] font-bold uppercase tracking-[0.14em] text-brand-grey">
                        {label}
                      </dt>
                      <dd className="mt-2 text-[15px] font-bold leading-snug">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Booking / form column */}
              <div className="bg-white border-x border-brand-border lg:border-x-0 lg:border-l py-12 lg:py-20 lg:pl-16 lg:pr-0">
                <div className="px-5 sm:px-8 lg:px-0">
                  <h2 className="text-[26px] font-bold">Tell us about the building</h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-brand-grey">
                    Complete our enquiry form to request a roof walk. Your details are sent
                    through our GoHighLevel form.
                  </p>
                  <iframe
                    src={ghl.enquiryFormUrl}
                    title="Sydney Commercial Metal Roofing enquiry form"
                    className="mt-6 block h-[950px] w-full border-0 sm:h-[850px]"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                  <p className="mt-4 text-[14px] leading-relaxed text-brand-grey">
                    Prefer to open the form separately?{' '}
                    <a
                      href={ghl.enquiryFormUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-brand-orange underline underline-offset-4"
                    >
                      Open the enquiry form
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Minimal footer strip for this page */}
        <footer className="bg-brand-black text-white">
          <div className="container-site px-site py-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <Wordmark light />
              <p className="text-[13px] text-white/60">
                NSW Contractor Licence 490166C · ABN {site.abn}
              </p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}

export const Route = createFileRoute('/roof-walk')({
  head: () =>
    seoHead({
      title: "Book a Commercial Roof Walk & Scope | Sydney",
      description: "Book a roof walk for your Sydney commercial building. We inspect with you, then send a written scope, staging plan and price for committee or owner approval.",
      path: "/roof-walk",
      robots: "noindex, nofollow",
      jsonLd: [roofContractorSchema(), breadcrumbSchema(crumb)],
    }),
  component: RoofWalk,
});

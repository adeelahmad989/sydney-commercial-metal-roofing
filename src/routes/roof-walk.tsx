import { useState } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, Building2, Home, Lock } from 'lucide-react';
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

const buildingTypes = ['Strata', 'Retail', 'Office', 'School or childcare', 'Community', 'Industrial or warehouse', 'Other'];

function RoofWalk() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Preview mode: no live submission, no data stored. Replace with the GHL
    // form integration when genuine configuration details are supplied.
    setSubmitted(true);
  };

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
                <div className="lg:pr-20">
                  {ghl.bookingCalendarUrl ? (
                    /* GHL booking calendar loads here once configured. */
                    <div id="ghl-booking" />
                  ) : (
                    <>
                      <h2 className="text-[26px] font-bold">Tell us about the building</h2>
                      <p className="mt-3 text-[15px] leading-relaxed text-brand-grey">
                        Complete the form and we will be in touch to arrange a time. Your details
                        are not submitted or stored in this development preview.
                      </p>

                      {submitted ? (
                        <div className="mt-8 border border-brand-border bg-brand-off p-8" role="status">
                          <p className="text-[19px] font-bold">Preview mode</p>
                          <p className="mt-3 text-[15px] leading-relaxed text-brand-grey">
                            Form submissions are not connected yet. When the booking system is
                            activated, this step will confirm your request and next available
                            times. No details you entered have been stored or sent.
                          </p>
                        </div>
                      ) : (
                        <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate={false}>
                          <div className="grid gap-5 sm:grid-cols-2">
                            <div>
                              <label htmlFor="fullName" className="label-field">Full name</label>
                              <input id="fullName" name="fullName" type="text" autoComplete="name" required className="input-field" />
                            </div>
                            <div>
                              <label htmlFor="role" className="label-field">Role</label>
                              <select id="role" name="role" required className="input-field" defaultValue="">
                                <option value="" disabled>Select role</option>
                                <option>Owner</option>
                                <option>Strata committee member</option>
                                <option>Strata manager</option>
                                <option>Property manager</option>
                                <option>Principal or business manager</option>
                                <option>Building manager</option>
                                <option>Other</option>
                              </select>
                            </div>
                          </div>

                          <div className="grid gap-5 sm:grid-cols-2">
                            <div>
                              <label htmlFor="buildingType" className="label-field">Building type</label>
                              <select id="buildingType" name="buildingType" required className="input-field" defaultValue="">
                                <option value="" disabled>Select type</option>
                                {buildingTypes.map((t) => (
                                  <option key={t}>{t}</option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <label htmlFor="suburb" className="label-field">Suburb</label>
                              <input id="suburb" name="suburb" type="text" autoComplete="address-level2" required className="input-field" />
                            </div>
                          </div>

                          <div className="grid gap-5 sm:grid-cols-2">
                            <div>
                              <label htmlFor="levels" className="label-field">Number of levels</label>
                              <input id="levels" name="levels" type="number" min="1" required className="input-field" />
                            </div>
                            <div>
                              <label htmlFor="timeframe" className="label-field">Timeframe</label>
                              <select id="timeframe" name="timeframe" required className="input-field" defaultValue="">
                                <option value="" disabled>Select timeframe</option>
                                <option>Immediately</option>
                                <option>Within 3 months</option>
                                <option>Within 12 months</option>
                                <option>Planning ahead</option>
                              </select>
                            </div>
                          </div>

                          <div className="grid gap-5 sm:grid-cols-2">
                            <div>
                              <label htmlFor="phone" className="label-field">Phone number</label>
                              <input id="phone" name="phone" type="tel" autoComplete="tel" required className="input-field" />
                            </div>
                            <div>
                              <label htmlFor="email" className="label-field">Email address</label>
                              <input id="email" name="email" type="email" autoComplete="email" required className="input-field" />
                            </div>
                          </div>

                          <button type="submit" className="btn-primary w-full">
                            Request a Roof Walk
                            <ArrowRight size={17} aria-hidden="true" />
                          </button>

                          <p className="flex items-start gap-2 text-[13px] leading-relaxed text-brand-grey">
                            <Lock size={14} aria-hidden="true" className="mt-0.5 shrink-0" />
                            Development preview: this form does not submit or store any data. The
                            booking calendar will be connected when integration details are
                            confirmed.
                          </p>
                        </form>
                      )}
                    </>
                  )}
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

import { useState } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { seoHead, roofContractorSchema, breadcrumbSchema } from '@/lib/seo';
import { CredentialsStrip } from '@/components/SharedSections';
import { img, srcSet } from '@/config/images';
import { ghl } from '@/config/site';
import { ArrowRight, Lock } from 'lucide-react';

const crumb = [{ name: 'Home', to: '/' as const }, { name: 'Re-Roof Planner', path: '/strata-roof-planner' }];

const contents = [
  'Signs a roof needs replacing',
  'Committee and owner approval considerations',
  'Questions to ask a roofing contractor',
  'Staging and occupant notices',
  'Budget considerations',
  'Scaffold and crane requirements',
  'Existing roof removal',
  'Roof profiles and insulation',
];

function StrataRoofPlanner() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Preview mode: no live submission, no data stored. The genuine PDF and
    // GHL follow-up emails connect when integration details are supplied.
    setSubmitted(true);
  };

  return (
    <>
      <section className="bg-brand-off border-b border-brand-border">
        <div className="container-site px-site">
          <div className="grid lg:grid-cols-[55fr_45fr] lg:gap-16">
            <div className="py-12 lg:py-20 lg:pr-4">
              <p className="eyebrow-orange">Free Download</p>
              <h1 className="mt-3 h1-internal-fluid font-bold text-brand-black max-w-xl">
                Strata and Commercial Re-Roof Planner
              </h1>
              <p className="mt-6 body-fluid text-brand-grey max-w-xl">
                A plain-English planner for anyone taking a re-roof through a committee, a
                budget cycle or an owner's approval. It maps the decisions in the order they
                actually arrive, so nothing gets discovered late.
              </p>

              <div className="mt-10">
                <p className="eyebrow">What is inside</p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2 max-w-2xl">
                  {contents.map((item, i) => (
                    <li key={item} className="flex items-baseline gap-3 border-b border-brand-border pb-3">
                      <span className="text-[13px] font-bold text-brand-orange shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[16px] font-bold leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Form column */}
            <div className="bg-white border-l border-brand-border py-12 lg:py-20 lg:pl-16">
              <div className="lg:pr-10">
                {ghl.leadMagnetFormId ? (
                  /* GHL lead magnet form loads here once configured. */
                  <div id="ghl-lead-magnet" />
                ) : (
                  <>
                    <h2 className="text-[26px] font-bold">Get the planner</h2>
                    <p className="mt-3 text-[15px] leading-relaxed text-brand-grey">
                      Enter your details to receive the planner. Nothing is submitted or stored
                      in this development preview.
                    </p>

                    {submitted ? (
                      <div className="mt-8 border border-brand-border bg-brand-off p-8" role="status">
                        <p className="text-[19px] font-bold">Preview mode</p>
                        <p className="mt-3 text-[15px] leading-relaxed text-brand-grey">
                          Form submissions are not connected yet. When the download is
                          activated, this step will deliver the planner by email. No details
                          you entered have been stored or sent.
                        </p>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                        <div>
                          <label htmlFor="plannerName" className="label-field">Name</label>
                          <input id="plannerName" name="name" type="text" autoComplete="name" required className="input-field" />
                        </div>
                        <div>
                          <label htmlFor="plannerRole" className="label-field">Role</label>
                          <select id="plannerRole" name="role" required className="input-field" defaultValue="">
                            <option value="" disabled>Select role</option>
                            <option>Strata committee member</option>
                            <option>Strata manager</option>
                            <option>Property owner</option>
                            <option>Property manager</option>
                            <option>Principal or business manager</option>
                            <option>Other</option>
                          </select>
                        </div>
                        <div>
                          <label htmlFor="plannerEmail" className="label-field">Email</label>
                          <input id="plannerEmail" name="email" type="email" autoComplete="email" required className="input-field" />
                        </div>
                        <button type="submit" className="btn-primary w-full">
                          Send me the planner
                          <ArrowRight size={17} aria-hidden="true" />
                        </button>
                        <p className="flex items-start gap-2 text-[13px] leading-relaxed text-brand-grey">
                          <Lock size={14} aria-hidden="true" className="mt-0.5 shrink-0" />
                          Development preview: this form does not submit or store any data. The
                          download and follow-up emails connect when the integration is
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

      <section className="py-12 sm:py-16 md:py-20 lg:py-28">
        <div className="container-site px-site">
          <div className="grid lg:grid-cols-2 lg:gap-16 lg:items-center">
            <figure className="relative aspect-[4/3] overflow-hidden -mx-5 sm:-mx-8 md:-mx-10 lg:mx-0">
              <img
                src={img.rooferCherryPicker(1400)}
                srcSet={srcSet(img.rooferCherryPicker)}
                sizes="(max-width: 1024px) 100vw, 50vw"
                alt="Boom lift giving roof access beside a strata apartment block, illustrative image"
                width={1400}
                height={933}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </figure>
            <div className="mt-10 lg:mt-0">
              <p className="eyebrow-orange">After the planner</p>
              <h2 className="mt-3 h2-fluid font-bold text-brand-black max-w-md">
                The next step is on the roof
              </h2>
              <p className="mt-6 body-fluid text-brand-grey">
                The planner prepares you for the decisions. The roof walk gives you the
                building-specific facts behind them: condition, access, staging and a written
                price. Most readers book one once the committee process starts.
              </p>
              <Link to="/roof-walk" className="btn-primary mt-8">
                Book a Roof Walk
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CredentialsStrip />
    </>
  );
}

export const Route = createFileRoute('/strata-roof-planner')({
  head: () =>
    seoHead({
      title: "Strata & Commercial Re-Roof Planner | Free Download",
      description: "A plain-English planner for strata and commercial re-roofs in Sydney: approval steps, contractor questions, staging, budgets and roof profiles. Free download.",
      path: "/strata-roof-planner",
      robots: "noindex, nofollow",
      jsonLd: [roofContractorSchema(), breadcrumbSchema(crumb)],
    }),
  component: StrataRoofPlanner,
});

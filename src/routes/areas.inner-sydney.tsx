import { createFileRoute, Link } from '@tanstack/react-router';
import { seoHead, roofContractorSchema, breadcrumbSchema } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { CredentialsStrip, CtaSection } from '@/components/SharedSections';
import { FaqAccordion } from '@/components/FaqAccordion';
import { img } from '@/config/images';

const crumb = [
  { name: 'Home', to: '/' as const },
  { name: 'Areas', to: '/areas' as const },
  { name: 'Inner Sydney', path: '/areas/inner-sydney' },
];

/**
 * Local facts on this page reflect publicly documented planning characteristics:
 * heritage conservation areas are a documented feature of Inner Sydney councils'
 * planning controls. Site-specific heritage requirements for any building are
 * confirmed during scoping rather than assumed.
 */
const localFacts = [
  {
    title: 'Heritage conservation is part of the planning landscape',
    body: 'Inner Sydney councils apply heritage conservation areas and heritage item listings through their local environmental plans and development control plans. Roof work on buildings within these areas can require development consent where it changes the external appearance, and roofing materials and profiles may be reviewed against conservation controls. We identify heritage considerations for the specific building during scoping.',
  },
  {
    title: 'Older building stock means varied roof structures',
    body: 'The Inner Sydney commercial mix runs from Victorian and Federation-era terraces through brick warehouses to modern CBD-fringe infill. Roof structures, pitches and access differ sharply between these types, which is why the roof walk comes before any scope.',
  },
  {
    title: 'Access constraints are the norm, not the exception',
    body: 'Narrow lanes, shared boundaries, verandahs, awnings and on-street activity make scaffold and crane planning the central logistical task for many Inner Sydney roofs. These constraints are mapped at the roof walk and built into the staging plan and price before approval.',
  },
];

function InnerSydney() {
  return (
    <>
      <PageHero
        eyebrow="Inner Sydney"
        title="Commercial Metal Roofing in Inner Sydney"
        intro="From the CBD fringe through Surry Hills and Alexandria to the Inner West, Inner Sydney roofs sit on older buildings, tighter sites and planning controls that reward careful scoping."
        image={img.innerSydney}
        imageAlt="Inner Sydney commercial rooftops with the CBD skyline behind, illustrative image"
        breadcrumbs={crumb}
        imageSide="right"
      />

      <section className="py-12 sm:py-16 md:py-20 lg:py-28">
        <div className="container-site px-site">
          <div className="max-w-3xl">
            <p className="eyebrow-orange">Local knowledge</p>
            <h2 className="mt-3 h2-fluid font-bold text-brand-black">
              What shapes roofing work in Inner Sydney
            </h2>
          </div>
          <div className="mt-12 border-t-2 border-brand-black">
            {localFacts.map((fact, i) => (
              <article key={fact.title} className="grid gap-4 border-b border-brand-border py-8 md:grid-cols-[80px_1fr] md:gap-10">
                <p className="text-[40px] font-bold leading-none text-brand-orange">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <div>
                  <h3 className="text-[22px] font-bold">{fact.title}</h3>
                  <p className="mt-3 body-fluid text-brand-grey max-w-3xl">{fact.body}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-[14px] leading-relaxed text-brand-grey">
            Heritage and planning requirements are confirmed for your specific building with the
            relevant council during scoping. This page describes documented planning
            characteristics of the area, not advice for any particular property.
          </p>
        </div>
      </section>

      <section className="bg-brand-off border-y border-brand-border">
        <div className="container-site px-site py-12 sm:py-16 md:py-20 lg:py-28">
          <div className="grid lg:grid-cols-[1fr_1.5fr] lg:gap-16">
            <div>
              <p className="eyebrow">Buildings we scope</p>
              <h2 className="mt-3 h2-fluid font-bold text-brand-black max-w-sm">
                Where we work in Inner Sydney
              </h2>
            </div>
            <ul className="mt-8 lg:mt-0 grid gap-4 sm:grid-cols-2">
              {[
                'CBD fringe commercial buildings',
                'Surry Hills warehouse conversions',
                'Alexandria industrial and creative spaces',
                'Inner West strata and mixed-use buildings',
                'Retail strips and neighbourhood shops',
                'Community and civic buildings',
              ].map((item) => (
                <li key={item} className="border border-brand-border bg-white px-5 py-4 text-[16px] font-bold">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 lg:py-28">
        <div className="container-site px-site">
          <div className="grid lg:grid-cols-[1fr_1.5fr] lg:gap-16">
            <div>
              <p className="eyebrow">Questions</p>
              <h2 className="mt-3 h2-fluid font-bold text-brand-black max-w-sm">
                Inner Sydney questions
              </h2>
            </div>
            <div className="mt-8 lg:mt-0">
              <FaqAccordion
                items={[
                  {
                    question: 'Does heritage listing stop a metal re-roof?',
                    answer:
                      'Not necessarily, but it can shape what is approved. Where a building sits in a heritage conservation area or is a listed item, council consent may be required for changes to the roof\u2019s appearance. We identify the planning context for your building during scoping so approvals are part of the plan, not a surprise.',
                  },
                  {
                    question: 'Can you work on warehouse conversions in Alexandria and Surry Hills?',
                    answer:
                      'Yes, and they are among the more interesting roofs in the city. Conversions combine original structures with modern additions, so the roof walk maps which sections can carry what. Mixed conditions often mean staged scopes rather than one uniform replacement.',
                  },
                  {
                    question: 'How does tight inner-city access affect the job?',
                    answer:
                      'Access shapes scaffold, crane and delivery planning more than anything else in Inner Sydney. It is mapped at the roof walk and priced into the written scope, so access costs are known before approval rather than discovered during the work.',
                  },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <CredentialsStrip />
      <CtaSection />
    </>
  );
}

export const Route = createFileRoute('/areas/inner-sydney')({
  head: () =>
    seoHead({
      title: "Commercial Roofing Inner Sydney | CBD Fringe & Inner West",
      description: "Commercial metal roofing in Inner Sydney: CBD fringe, Surry Hills, Alexandria and the Inner West. Heritage-aware scoping for strata, retail and commercial roofs.",
      path: "/areas/inner-sydney",
      image: img.innerSydney(1400),
      jsonLd: [roofContractorSchema(), breadcrumbSchema(crumb)],
    }),
  component: InnerSydney,
});

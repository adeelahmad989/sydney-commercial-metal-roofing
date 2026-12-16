import { createFileRoute } from '@tanstack/react-router';
import { seoHead, roofContractorSchema, breadcrumbSchema } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { CredentialsStrip, CtaSection } from '@/components/SharedSections';
import { FaqAccordion } from '@/components/FaqAccordion';
import { img } from '@/config/images';

const crumb = [
  { name: 'Home', to: '/' as const },
  { name: 'Areas', to: '/areas' as const },
  { name: 'North Shore', path: '/areas/north-shore' },
];

/**
 * Local facts reflect publicly documented characteristics: BlueScope publishes
 * guidance on distance-from-marine environments affecting coating performance,
 * and North Shore councils document strata and planning characteristics through
 * their local environmental plans. Building-specific requirements are confirmed
 * during scoping.
 */
const localFacts = [
  {
    title: 'Coastal influence still reaches the North Shore',
    body: 'BlueScope guidance on coating selection distinguishes between marine and inland environments: buildings closer to breaking surf exposure need higher-performance coatings than sheltered inland sites. The North Shore sits inland of the coastal strip, but harbour-side and bushland-influenced conditions vary suburb by suburb. Coating selection for your building is confirmed against current BlueScope documentation during scoping.',
  },
  {
    title: 'Established strata stock in the commercial centres',
    body: 'North Sydney, Chatswood and St Leonards are documented commercial centres with substantial mid-to-high-rise strata and commercial stock, much of it built in periods when original roofing is now approaching or past its design life. Roof replacement in these buildings means working over occupied residences and offices, which is where the staging plan carries the job.',
  },
  {
    title: 'Council planning controls shape the centres',
    body: 'North Shore councils document planning controls for their commercial centres through local environmental plans and development control plans. Roof work that changes external appearance can trigger consent requirements in certain zones and heritage precincts. We confirm the planning context for your specific building during scoping.',
  },
];

function NorthShore() {
  return (
    <>
      <PageHero
        eyebrow="North Shore"
        title="Commercial and Strata Roofing on the North Shore"
        intro="From North Sydney through Chatswood and St Leonards to Hornsby, the North Shore's commercial centres run on strata and office buildings that need roofs replaced around the people inside them."
        image={img.northSydney}
        imageAlt="North Shore apartment and commercial rooftops with the Harbour Bridge beyond, illustrative image"
        breadcrumbs={crumb}
        imageSide="left"
      />

      <section className="py-12 sm:py-16 md:py-20 lg:py-28">
        <div className="container-site px-site">
          <div className="max-w-3xl">
            <p className="eyebrow-orange">Local knowledge</p>
            <h2 className="mt-3 h2-fluid font-bold text-brand-black">
              What shapes roofing work on the North Shore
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
            Planning and coating requirements are confirmed for your specific building during
            scoping against current council documents and manufacturer guidance. This page
            describes documented area characteristics, not advice for any particular property.
          </p>
        </div>
      </section>

      <section className="bg-brand-off border-y border-brand-border">
        <div className="container-site px-site py-12 sm:py-16 md:py-20 lg:py-28">
          <div className="grid lg:grid-cols-[1fr_1.5fr] lg:gap-16">
            <div>
              <p className="eyebrow">Buildings we scope</p>
              <h2 className="mt-3 h2-fluid font-bold text-brand-black max-w-sm">
                Where we work on the North Shore
              </h2>
            </div>
            <ul className="mt-8 lg:mt-0 grid gap-4 sm:grid-cols-2">
              {[
                'North Sydney office and strata buildings',
                'Chatswood retail and mixed-use buildings',
                'St Leonards commercial towers',
                'Hornsby neighbourhood centres',
                'Walk-up strata across the middle suburbs',
                'Community and school buildings',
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
                North Shore questions
              </h2>
            </div>
            <div className="mt-8 lg:mt-0">
              <FaqAccordion
                items={[
                  {
                    question: 'How far from the coast is far enough for a standard coating?',
                    answer:
                      'That is answered from BlueScope\u2019s current guidance, which grades environments by distance from marine influence and other factors. The North Shore covers a range of exposures, so coating selection is confirmed for your building\u2019s actual environment during scoping rather than assumed from the suburb name.',
                  },
                  {
                    question: 'Can you re-roof a high-rise strata building?',
                    answer:
                      'Taller buildings change the crane, scaffold and safety picture more than the roofing itself. The roof walk maps access and heights, and the staging plan sets out how work happens over occupied floors, including what residents notice at each stage.',
                  },
                  {
                    question: 'Do you work through the commercial centres like Chatswood?',
                    answer:
                      'Yes. Chatswood, North Sydney and St Leonards concentrate the kind of buildings we work on: strata, office and retail stock where staged, weathertight installation matters more than speed.',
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

export const Route = createFileRoute('/areas/north-shore')({
  head: () =>
    seoHead({
      title: "Commercial & Strata Roofing North Shore | Chatswood & More",
      description: "Commercial and strata metal roofing on the North Shore: North Sydney, Chatswood, St Leonards and Hornsby. Staged re-roofs for occupied buildings.",
      path: "/areas/north-shore",
      image: img.northSydney(1400),
      jsonLd: [roofContractorSchema(), breadcrumbSchema(crumb)],
    }),
  component: NorthShore,
});

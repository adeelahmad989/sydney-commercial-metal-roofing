import { createFileRoute } from '@tanstack/react-router';
import { seoHead, roofContractorSchema, breadcrumbSchema } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { CredentialsStrip, CtaSection } from '@/components/SharedSections';
import { FaqAccordion } from '@/components/FaqAccordion';
import { img } from '@/config/images';

const crumb = [
  { name: 'Home', to: '/' as const },
  { name: 'Areas', to: '/areas' as const },
  { name: 'Eastern Suburbs', path: '/areas/eastern-suburbs' },
];

/**
 * Local facts reflect publicly documented characteristics: BlueScope publishes
 * current guidance on coating selection relative to marine environments, and the
 * Eastern Suburbs' coastal location is a documented planning consideration.
 * Building-specific requirements are confirmed during scoping.
 */
const localFacts = [
  {
    title: 'Coastal exposure drives coating selection',
    body: 'BlueScope\u2019s current guidance on coating performance distinguishes clearly between buildings close to breaking surf and those further inland. Eastern Suburbs buildings sit closer to the coast than most of metropolitan Sydney, and marine influence on some sites affects which steel coatings are appropriate. Coating selection for your building is confirmed against current BlueScope documentation, not assumed from a distance estimate.',
  },
  {
    title: 'Dense strata and retail stock near the coast',
    body: 'Bondi Junction is a documented commercial centre, and Randwick, Maroubra and Coogee carry substantial walk-up strata, retail and mixed-use stock. Much of this building stock dates from periods when original roofing is now at or past its design life, making the Eastern Suburbs an active area for planned re-roofs rather than reactive repairs.',
  },
  {
    title: 'Salt, wind and drainage work together',
    body: 'Coastal buildings face corrosion and wind-driven rain at the same time. Drainage capacity, flashings and overflow provisions matter as much as sheeting condition, because a coastal roof that drains poorly fails faster. Inspections and scopes in this area always review drainage as a first-order item.',
  },
];

function EasternSuburbs() {
  return (
    <>
      <PageHero
        eyebrow="Eastern Suburbs"
        title="Commercial and Strata Roofing in the Eastern Suburbs"
        intro="Bondi Junction, Randwick, Maroubra and Coogee combine dense strata and retail stock with coastal conditions that shape every roofing decision, from coating selection to drainage design."
        image={img.easternSuburbs}
        imageAlt="Eastern Suburbs apartment and shop rooftops beside the beach, illustrative image"
        breadcrumbs={crumb}
        imageSide="right"
      />

      <section className="py-12 sm:py-16 md:py-20 lg:py-28">
        <div className="container-site px-site">
          <div className="max-w-3xl">
            <p className="eyebrow-orange">Local knowledge</p>
            <h2 className="mt-3 h2-fluid font-bold text-brand-black">
              What shapes roofing work in the Eastern Suburbs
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
            Coating selection and any planning requirements are confirmed for your specific
            building during scoping against current manufacturer guidance and council documents.
            This page describes documented area characteristics, not advice for any particular
            property.
          </p>
        </div>
      </section>

      <section className="bg-brand-off border-y border-brand-border">
        <div className="container-site px-site py-12 sm:py-16 md:py-20 lg:py-28">
          <div className="grid lg:grid-cols-[1fr_1.5fr] lg:gap-16">
            <div>
              <p className="eyebrow">Buildings we scope</p>
              <h2 className="mt-3 h2-fluid font-bold text-brand-black max-w-sm">
                Where we work in the Eastern Suburbs
              </h2>
            </div>
            <ul className="mt-8 lg:mt-0 grid gap-4 sm:grid-cols-2">
              {[
                'Bondi Junction retail and office buildings',
                'Walk-up strata across Randwick and Maroubra',
                'Coogee mixed-use and coastal buildings',
                'Schools and community facilities',
                'Retail strips and neighbourhood centres',
                'Council and civic building stock',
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
                Eastern Suburbs questions
              </h2>
            </div>
            <div className="mt-8 lg:mt-0">
              <FaqAccordion
                items={[
                  {
                    question: 'Does coastal air really change the roofing we should use?',
                    answer:
                      'It changes the coating recommendation, and BlueScope\u2019s current guidance sets out how exposure grades affect expected coating performance. Buildings closer to the surf generally need higher-performance coatings than sheltered inland sites. We confirm the right selection for your building\u2019s actual exposure during scoping.',
                  },
                  {
                    question: 'Our building is two streets back from the beach. Does that help?',
                    answer:
                      'Every factor matters, which is why the assessment is building-specific. Distance from breaking surf is one input among several: local wind patterns, drainage condition and the roof\u2019s current state all shape the recommendation in the written scope.',
                  },
                  {
                    question: 'Can you re-roof occupied walk-up strata buildings?',
                    answer:
                      'Yes, that is the normal case. Walk-ups are staged so residents keep access and the building stays weathertight, with scaffold and crane movements planned around parking and pedestrian routes from the roof walk onward.',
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

export const Route = createFileRoute('/areas/eastern-suburbs')({
  head: () =>
    seoHead({
      title: "Commercial & Strata Roofing Eastern Suburbs | Sydney",
      description: "Commercial and strata metal roofing in the Eastern Suburbs: Bondi Junction, Randwick, Maroubra and Coogee. Coastal-aware scopes for occupied buildings.",
      path: "/areas/eastern-suburbs",
      image: img.easternSuburbs(1400),
      jsonLd: [roofContractorSchema(), breadcrumbSchema(crumb)],
    }),
  component: EasternSuburbs,
});

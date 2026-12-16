import { createFileRoute } from '@tanstack/react-router';
import { seoHead, roofContractorSchema, breadcrumbSchema } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { CredentialsStrip, CtaSection } from '@/components/SharedSections';
import { FaqAccordion } from '@/components/FaqAccordion';
import { img } from '@/config/images';

const crumb = [
  { name: 'Home', to: '/' as const },
  { name: 'Areas', to: '/areas' as const },
  { name: 'Parramatta and the Hills', path: '/areas/parramatta-hills' },
];

/**
 * Local facts reflect publicly documented characteristics: Parramatta is a
 * documented strategic centre in NSW planning frameworks, and the Hills District
 * councils document commercial and strata growth through their local
 * environmental plans. Building-specific requirements are confirmed during scoping.
 */
const localFacts = [
  {
    title: 'A growth corridor with substantial new strata stock',
    body: 'Parramatta is identified in NSW planning frameworks as a strategic metropolitan centre, and the Norwest and Castle Hill commercial precincts have grown substantially. That growth means large volumes of strata and commercial stock whose first roofing generation will reach replacement age on a predictable schedule, making planned re-roofing a live topic for local committees.',
  },
  {
    title: 'Larger roof plates on modern commercial buildings',
    body: 'Western Sydney commercial buildings often present larger, simpler roof planes than their inner-city counterparts: bigger warehouse-style footprints, more predictable access and fewer heritage constraints. That changes the economics of re-roofing, with crane access and material logistics often more tractable than in established centres.',
  },
  {
    title: 'Council planning frameworks are documented and current',
    body: 'Parramatta and Hills District councils maintain current local environmental plans and development control plans covering their commercial centres and strata precincts. Roof work that changes a building\u2019s external appearance can trigger consent requirements in particular zones. We confirm the planning context for your building during scoping.',
  },
];

function ParramattaHills() {
  return (
    <>
      <PageHero
        eyebrow="Parramatta and the Hills"
        title="Commercial Metal Roofing in Parramatta and the Hills"
        intro="Parramatta, Castle Hill, Norwest and Baulkham Hills concentrate some of Sydney's most active commercial growth, and the re-roofing needs that come with it."
        image={img.parramatta}
        imageAlt="Commercial rooftops in western Sydney with the Parramatta skyline behind, illustrative image"
        breadcrumbs={crumb}
        imageSide="right"
      />

      <section className="py-12 sm:py-16 md:py-20 lg:py-28">
        <div className="container-site px-site">
          <div className="max-w-3xl">
            <p className="eyebrow-orange">Local knowledge</p>
            <h2 className="mt-3 h2-fluid font-bold text-brand-black">
              What shapes roofing work in Parramatta and the Hills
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
            Planning requirements are confirmed for your specific building during scoping against
            current council documents. This page describes documented area characteristics, not
            advice for any particular property.
          </p>
        </div>
      </section>

      <section className="bg-brand-off border-y border-brand-border">
        <div className="container-site px-site py-12 sm:py-16 md:py-20 lg:py-28">
          <div className="grid lg:grid-cols-[1fr_1.5fr] lg:gap-16">
            <div>
              <p className="eyebrow">Buildings we scope</p>
              <h2 className="mt-3 h2-fluid font-bold text-brand-black max-w-sm">
                Where we work in Parramatta and the Hills
              </h2>
            </div>
            <ul className="mt-8 lg:mt-0 grid gap-4 sm:grid-cols-2">
              {[
                'Parramatta CBD-fringe commercial buildings',
                'Castle Hill retail and neighbourhood centres',
                'Norwest business park and office stock',
                'Baulkham Hills strata and mixed-use buildings',
                'Schools and community facilities',
                'Warehouse and light industrial premises',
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
                Parramatta and Hills questions
              </h2>
            </div>
            <div className="mt-8 lg:mt-0">
              <FaqAccordion
                items={[
                  {
                    question: 'Do newer strata buildings in the Hills still need re-roofs?',
                    answer:
                      'Newer is relative. Buildings constructed in earlier growth waves are now decades old, and first-generation roofing reaches replacement age regardless of how well it was installed. A condition report tells you which point your building is at.',
                  },
                  {
                    question: 'Is access easier for roofing work out west?',
                    answer:
                      'Often, yes. Larger sites, wider street frontages and more predictable ground conditions make scaffold and crane planning more tractable than in dense inner-city areas. Access is still mapped at the roof walk, because every site has its own constraints.',
                  },
                  {
                    question: 'Can you handle large warehouse-style roof planes?',
                    answer:
                      'Yes. Larger, simpler roof plates are a different economic picture from complex inner-city roofs, and the written scope reflects that with area, access and staging itemised for your building.',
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

export const Route = createFileRoute('/areas/parramatta-hills')({
  head: () =>
    seoHead({
      title: "Commercial Roofing Parramatta & Hills District",
      description: "Commercial metal roofing in Parramatta and the Hills: Castle Hill, Norwest and Baulkham Hills. Written scopes for strata and commercial buildings out west.",
      path: "/areas/parramatta-hills",
      image: img.parramatta(1400),
      jsonLd: [roofContractorSchema(), breadcrumbSchema(crumb)],
    }),
  component: ParramattaHills,
});

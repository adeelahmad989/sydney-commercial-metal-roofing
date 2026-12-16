import { createFileRoute, Link } from '@tanstack/react-router';
import { seoHead, roofContractorSchema, breadcrumbSchema } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { CtaSection } from '@/components/SharedSections';
import { img, srcSet } from '@/config/images';

const crumb = [{ name: 'Home', to: '/' as const }, { name: 'Metal Roof Profiles', path: '/metal-roof-profiles' }];

const profiles = [
  {
    name: 'Lysaght KLIP-LOK',
    tagline: 'Concealed-fix profile',
    body: 'KLIP-LOK is a concealed-fix profile: the fixing method means no exposed fasteners on the sheet face. That matters on commercial roofs because exposed fasteners are a common long-term maintenance point. KLIP-LOK is widely used across commercial and industrial buildings where long sheet runs and a clean roof plane are wanted.',
    considerations:
      'Whether KLIP-LOK suits your roof depends on pitch, structure and sheet length. These are confirmed against current Lysaght documentation during scoping rather than assumed.',
    image: img.profileCloseup,
    alt: 'Close-up of a concealed-fix metal roof profile with no visible fasteners, illustrative image',
  },
  {
    name: 'Lysaght SPANDEK',
    tagline: 'Corrugated-style profile',
    body: 'SPANDEK is a corrugated-style profile that carries the familiar appearance of traditional corrugated roofing in a modern steel product. It is commonly used on commercial and industrial buildings where the corrugated look is wanted and spanning performance matters.',
    considerations:
      'SPANDEK applications depend on the roof structure and pitch. Suitability for your building is confirmed against current manufacturer information in the written scope.',
    image: img.profileBlue,
    alt: 'Corrugated metal roof sheeting, development placeholder photography',
  },
  {
    name: 'Lysaght TRIMDEK',
    tagline: 'Trapezoidal profile',
    body: 'TRIMDEK is a trapezoidal profile widely specified on Australian commercial buildings. Its ribbed shape is a common sight across warehouses, retail and industrial roofing, and it is a frequent choice for re-roofs where the building was originally sheeted in a similar profile.',
    considerations:
      'TRIMDEK performance depends on span, pitch and fixing. The written scope confirms the application against current Lysaght documentation for your structure.',
    image: img.profileSunlight,
    alt: 'Close-up of trapezoidal metal roof sheeting in sunlight, illustrative image',
  },
];

function MetalRoofProfiles() {
  return (
    <>
      <PageHero
        eyebrow="Metal Roof Profiles"
        title="Choosing a Commercial Metal Roof Profile"
        intro="KLIP-LOK, SPANDEK and TRIMDEK are the profiles you will most often meet on Sydney commercial roofs. Here is what each one does, in plain language, so you can follow the conversation when a profile is recommended."
        image={img.profileSunlight}
        imageAlt="Close-up of trapezoidal metal roof sheeting in sunlight, illustrative image"
        breadcrumbs={crumb}
        imageSide="right"
      />

      <section className="py-12 sm:py-16 md:py-20 lg:py-28">
        <div className="container-site px-site">
          <div className="max-w-3xl">
            <p className="eyebrow-orange">Before the comparison</p>
            <h2 className="mt-3 h2-fluid font-bold text-brand-black">
              The profile is a structural decision, not a colour choice
            </h2>
            <p className="mt-6 body-fluid text-brand-grey">
              A roof profile determines how far the sheets can span, how the roof handles water,
              how it is fixed, and what the building looks like from above. Changing profile on a
              re-roof can affect the structure below it, which is why profile selection is always
              confirmed against the manufacturer's current documentation for the specific roof.
            </p>
            <p className="mt-5 body-fluid text-brand-grey">
              The descriptions below explain what each profile is and where it is commonly used.
              Technical specifications, minimum pitches, spans and coating details are confirmed
              from current Lysaght information for your building during scoping. We do not
              approximate them.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-brand-off border-y border-brand-border">
        <div className="container-site px-site py-12 sm:py-16 md:py-20 lg:py-28">
          <div className="space-y-16 lg:space-y-24">
            {profiles.map((profile, i) => (
              <article
                key={profile.name}
                className={`grid lg:grid-cols-2 lg:gap-16 lg:items-center`}
              >
                <figure
                  className={`relative aspect-[4/3] overflow-hidden -mx-5 sm:-mx-8 md:-mx-10 lg:mx-0 ${
                    i % 2 === 1 ? 'lg:order-last' : ''
                  }`}
                >
                  <img
                    src={profile.image(1400)}
                    srcSet={srcSet(profile.image)}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    alt={profile.alt}
                    width={1400}
                    height={1050}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </figure>
                <div className="mt-8 lg:mt-0">
                  <p className="eyebrow">0{i + 1} / {profile.tagline}</p>
                  <h3 className="mt-3 h2-fluid font-bold text-brand-black">{profile.name}</h3>
                  <p className="mt-6 body-fluid text-brand-grey">{profile.body}</p>
                  <p className="mt-5 border-l-2 border-brand-orange pl-5 text-[16px] leading-relaxed text-brand-black">
                    {profile.considerations}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 lg:py-28">
        <div className="container-site px-site">
          <div className="max-w-3xl">
            <p className="eyebrow">Choosing</p>
            <h2 className="mt-3 h2-fluid font-bold text-brand-black">
              How the profile gets chosen for your roof
            </h2>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              {
                title: 'The roof walk',
                body: 'We record the existing profile, roof pitch, structure and sheet lengths. This tells us what the building was designed to carry.',
              },
              {
                title: 'Manufacturer documentation',
                body: 'Suitable profiles are checked against current Lysaght documentation for the pitch, span and application your roof needs.',
              },
              {
                title: 'The written scope',
                body: 'The recommended profile appears in your written scope with the reasoning, so you can approve it knowing why it was selected.',
              },
            ].map((step, i) => (
              <div key={step.title} className="border-t-2 border-brand-black pt-6">
                <p className="text-[56px] font-bold leading-none text-brand-orange">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-5 text-[21px] font-bold">{step.title}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-brand-grey">{step.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 border-t border-brand-border pt-8 max-w-3xl">
            <p className="body-fluid text-brand-grey">
              For a plain-English view of how profiles affect project cost, see{' '}
              <Link to="/commercial-roof-cost" className="font-bold text-brand-orange underline underline-offset-4">
                what changes the cost of a commercial metal roof
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}

export const Route = createFileRoute('/metal-roof-profiles')({
  head: () =>
    seoHead({
      title: "Klip-Lok vs Spandek vs Trimdek | Commercial Roof Profiles",
      description: "KLIP-LOK, SPANDEK and TRIMDEK compared for commercial roofs in Sydney. What each Lysaght profile does, where it suits, and how to choose for your building.",
      path: "/metal-roof-profiles",
      image: img.profileSunlight(1400),
      jsonLd: [roofContractorSchema(), breadcrumbSchema(crumb)],
    }),
  component: MetalRoofProfiles,
});

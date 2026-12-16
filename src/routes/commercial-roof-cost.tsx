import { createFileRoute, Link } from '@tanstack/react-router';
import { seoHead, roofContractorSchema, breadcrumbSchema } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { CtaSection } from '@/components/SharedSections';
import { img } from '@/config/images';

const crumb = [{ name: 'Home', to: '/' as const }, { name: 'Commercial Roof Cost', path: '/commercial-roof-cost' }];

const factors = [
  {
    title: 'Roof area and pitch',
    body: 'Area drives material quantity and installation time directly. Pitch changes how the roof is worked: steeper roofs affect scaffold, safety systems and the pace of installation, and very low pitches constrain which profiles can be used at all.',
  },
  {
    title: 'Profile and coating',
    body: 'Different profiles carry different material costs and fixing methods, and coatings vary in durability and price. Profile choice is confirmed against the roof structure and the manufacturer\u2019s current documentation, then priced in the written scope.',
  },
  {
    title: 'Access and height',
    body: 'A ground-level retail roof and a five-storey residential building are different projects even at the same area. Height affects scaffold design, crane selection, safety systems and the time everything takes.',
  },
  {
    title: 'Scaffold and crane requirements',
    body: 'Scaffold and crane costs respond to the building\u2019s footprint, height and surroundings: ground conditions, overhead obstructions, neighbouring structures and street access all matter.',
  },
  {
    title: 'Working hours',
    body: 'Where a building restricts noisy work to particular windows, the project may run longer or need different staging. Working-hour constraints are identified at the roof walk and built into the plan before approval.',
  },
  {
    title: 'Tenant and occupant considerations',
    body: 'Occupied buildings need protection measures, communication and sequencing that an empty building does not. The more sensitive the occupancy, the more the staging plan shapes the price.',
  },
  {
    title: 'Existing roof removal',
    body: 'Removing and disposing of the existing roof is a significant part of a re-roof: labour, waste streams and disposal costs vary with the material and the building\u2019s location and access.',
  },
];

function CommercialRoofCost() {
  return (
    <>
      <PageHero
        eyebrow="Commercial Roof Cost"
        title="What Changes the Cost of a Commercial Metal Roof"
        intro="No honest contractor can price a commercial re-roof from a calculator. What we can do is show you exactly which factors move the number, so you know what you are paying for and why two quotes for the same building can differ."
        image={img.warehousesAerial}
        imageAlt="Aerial view of commercial warehouse roofs, development placeholder photography"
        breadcrumbs={crumb}
        imageSide="right"
      />

      <section className="py-12 sm:py-16 md:py-20 lg:py-28">
        <div className="container-site px-site">
          <div className="max-w-3xl">
            <p className="eyebrow-orange">First, the honest part</p>
            <h2 className="mt-3 h2-fluid font-bold text-brand-black">
              Why we do not publish prices
            </h2>
            <p className="mt-6 body-fluid text-brand-grey">
              Published price ranges for commercial re-roofing are usually fiction with a
              marketing purpose. The genuine price for your building comes from the roof walk:
              what the inspection finds, what access allows, and what the occupants need. What
              follows are the factors that actually drive cost, so you can read any scope,
              including ours, with open eyes.
            </p>
          </div>

          <div className="mt-12 border-t-2 border-brand-black">
            {factors.map((factor, i) => (
              <article key={factor.title} className="grid gap-4 border-b border-brand-border py-8 md:grid-cols-[80px_1fr] md:gap-10">
                <p className="text-[40px] font-bold leading-none text-brand-orange">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <div>
                  <h3 className="text-[24px] font-bold">{factor.title}</h3>
                  <p className="mt-3 body-fluid text-brand-grey max-w-3xl">{factor.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-off border-y border-brand-border">
        <div className="container-site px-site py-12 sm:py-16 md:py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="eyebrow">Comparing quotes</p>
              <h2 className="mt-3 h2-fluid font-bold text-brand-black max-w-md">
                Reading a scope with open eyes
              </h2>
              <p className="mt-6 body-fluid text-brand-grey">
                When scopes differ in price, something in the detail differs too. The questions
                that surface it: Are the profiles and coatings the same? Does one include scaffold
                the other assumes away? Is the staging plan real, or a single line? Are gutters
                and flashings included or extra?
              </p>
            </div>
            <div className="mt-10 lg:mt-0">
              <p className="eyebrow">Next step</p>
              <h2 className="mt-3 h2-fluid font-bold text-brand-black max-w-md">
                Get the actual number for your roof
              </h2>
              <p className="mt-6 body-fluid text-brand-grey">
                A roof walk produces a written scope and price for your building, with the cost
                drivers above itemised for your situation rather than generalised.
              </p>
              <Link to="/roof-walk" className="btn-primary mt-8">
                Book a Roof Walk
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaSection
        heading="Book a Roof Walk"
        body="The roof walk ends in a written scope, staging plan and price for your building. It is the only honest way to answer the cost question."
      />
    </>
  );
}

export const Route = createFileRoute('/commercial-roof-cost')({
  head: () =>
    seoHead({
      title: "Commercial Metal Roof Cost Sydney | What Changes the Price",
      description: "What changes the cost of a commercial metal roof in Sydney: area, pitch, profile, access, scaffold, staging and removal. No invented prices, just the real drivers.",
      path: "/commercial-roof-cost",
      image: img.warehousesAerial(1400),
      jsonLd: [roofContractorSchema(), breadcrumbSchema(crumb)],
    }),
  component: CommercialRoofCost,
});

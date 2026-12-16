import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { seoHead, roofContractorSchema, breadcrumbSchema } from '@/lib/seo';
import { CtaSection } from '@/components/SharedSections';
import { img, srcSet } from '@/config/images';

const crumb = [{ name: 'Home', to: '/' as const }, { name: 'Areas', path: '/areas' }];

const areas = [
  {
    name: 'Inner Sydney',
    to: '/areas/inner-sydney' as const,
    body: 'CBD fringe, Surry Hills, Alexandria and the Inner West: older commercial stock, heritage overlays and tight access.',
    image: img.innerSydney,
    alt: 'Inner Sydney commercial rooftops with the CBD skyline behind, illustrative image',
  },
  {
    name: 'North Shore',
    to: '/areas/north-shore' as const,
    body: 'North Sydney, Chatswood, St Leonards and Hornsby: established strata stock and commercial centres.',
    image: img.northSydney,
    alt: 'North Shore apartment and commercial rooftops with the Harbour Bridge beyond, illustrative image',
  },
  {
    name: 'Eastern Suburbs',
    to: '/areas/eastern-suburbs' as const,
    body: 'Bondi Junction, Randwick, Maroubra and Coogee: coastal exposure and dense strata and retail buildings.',
    image: img.easternSuburbs,
    alt: 'Eastern Suburbs apartment and shop rooftops beside the beach, illustrative image',
  },
  {
    name: 'Parramatta and the Hills',
    to: '/areas/parramatta-hills' as const,
    body: 'Parramatta, Castle Hill, Norwest and Baulkham Hills: growing commercial centres and large strata stock.',
    image: img.parramatta,
    alt: 'Commercial rooftops in western Sydney with the Parramatta skyline behind, illustrative image',
  },
];

function Areas() {
  return (
    <>
      <section className="bg-brand-off border-b border-brand-border">
        <div className="container-site px-site py-12 sm:py-16 md:py-20 lg:py-28">
          <p className="eyebrow-orange">Service Area</p>
          <h1 className="mt-3 h1-internal-fluid font-bold text-brand-black max-w-3xl">
            Sydney Areas We Cover
          </h1>
          <p className="mt-6 body-fluid text-brand-grey max-w-2xl">
            We work across metropolitan Sydney, from inner-city terraces and CBD-fringe
            commercial strips to established North Shore strata, coastal Eastern Suburbs
            buildings and the growing Parramatta and Hills District centres.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 lg:py-28">
        <div className="container-site px-site">
          <div className="grid gap-6 sm:grid-cols-2 lg:gap-8">
            {areas.map((area) => (
              <Link
                key={area.to}
                to={area.to}
                className="group grid sm:grid-cols-2 border-t-2 border-brand-black pt-0 transition-colors hover:border-brand-orange"
              >
                <figure className="relative aspect-[4/3] overflow-hidden bg-brand-off sm:aspect-auto sm:min-h-[260px]">
                  <img
                    src={area.image(960)}
                    srcSet={srcSet(area.image)}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    alt={area.alt}
                    width={960}
                    height={720}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </figure>
                <div className="py-6 sm:pl-8 sm:py-8 flex flex-col justify-center">
                  <h2 className="text-[26px] font-bold leading-tight">{area.name}</h2>
                  <p className="mt-3 text-[16px] leading-relaxed text-brand-grey">{area.body}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[15px] font-bold text-brand-orange">
                    Roofing in {area.name}
                    <ArrowRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}

export const Route = createFileRoute('/areas/')({
  head: () =>
    seoHead({
      title: "Commercial Roofing Areas | Sydney Suburbs We Cover",
      description: "Commercial metal roofing across Sydney: Inner Sydney, North Shore, Eastern Suburbs, Parramatta and the Hills. Local knowledge for each area we cover.",
      path: "/areas",
      jsonLd: [roofContractorSchema(), breadcrumbSchema(crumb)],
    }),
  component: Areas,
});

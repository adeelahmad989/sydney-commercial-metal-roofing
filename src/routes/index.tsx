import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, House } from 'lucide-react';
import { seoHead, roofContractorSchema } from '@/lib/seo';
import { FaqAccordion } from '@/components/FaqAccordion';
import { srcSet, img } from '@/config/images';
import { CredentialsStrip, CtaSection } from '@/components/SharedSections';
import { site } from '@/config/site';
import { useReveal } from '@/hooks/useReveal';
import heroImage from '@/assets/sydney-metal-roof-hero.jpg.asset.json';
import sharingImage from '@/assets/sydney-roof-sharing.jpg.asset.json';

const audiences = [
  {
    title: 'Strata',
    body: 'Metal re-roofs for owners corporations and strata managers, planned around committees, residents and capital works budgets.',
    to: '/strata-roofing' as const,
    image: img.strataFacade,
    alt: 'Brick strata apartment block with a new charcoal metal roof, illustrative image',
  },
  {
    title: 'Retail and Office',
    body: 'Re-roofs for shops, offices and mixed-use buildings, staged to keep tenancies trading wherever practical.',
    to: '/retail-office-roofing' as const,
    image: img.officeFacade,
    alt: 'Two-storey retail and office building with a metal roof and rooftop plant, illustrative image',
  },
  {
    title: 'Schools and Community',
    body: 'Roofing for schools, childcare and community buildings, scheduled around term dates and site access.',
    to: '/schools-community-roofing' as const,
    image: img.schoolBuilding,
    alt: 'School building with brick facade, development placeholder photography',
  },
  {
    title: 'Commercial Owners',
    body: 'Condition reports, repairs and full replacements for owner-managed commercial buildings across Sydney.',
    to: '/commercial-roof-inspection' as const,
    image: img.warehouseAerial,
    alt: 'Commercial roof part-way through replacement with new metal sheeting, illustrative image',
  },
];

const steps = [
  {
    number: '01',
    title: 'Roof walk',
    body: 'We inspect the roof with you or your manager, noting access, occupants and any approvals the job will need.',
  },
  {
    number: '02',
    title: 'Written scope and staging plan for approval',
    body: 'You receive a written scope, staging plan and price, ready to take to your committee or owner.',
  },
  {
    number: '03',
    title: 'Installation and handover with documents',
    body: 'Work is staged around the people inside the building, and handover includes photographs and documentation.',
  },
];

const profiles = [
  {
    name: 'Lysaght KLIP-LOK',
    body: 'A concealed-fix profile widely used on commercial roofs where a clean, uncluttered appearance and long sheets are wanted.',
    to: '/metal-roof-profiles' as const,
    image: img.profileCloseup,
    alt: 'Close-up of a concealed-fix metal roof profile with no visible fasteners, illustrative image',
  },
  {
    name: 'Lysaght SPANDEK',
    body: 'A corrugated-style profile suited to commercial and industrial roofing where spanning capability matters.',
    to: '/metal-roof-profiles' as const,
    image: img.profileBlue,
    alt: 'Corrugated metal roof sheeting, development placeholder photography',
  },
  {
    name: 'Lysaght TRIMDEK',
    body: 'A trapezoidal profile commonly specified for commercial buildings across Australia.',
    to: '/metal-roof-profiles' as const,
    image: img.profileSunlight,
    alt: 'Close-up of trapezoidal metal roof sheeting in sunlight, illustrative image',
  },
];

const priceFactors = [
  'Roof area and pitch',
  'Profile and coating',
  'Access and height',
  'Scaffold and crane requirements',
  'Working hours',
  'Tenant and occupant considerations',
  'Existing roof removal',
];

const areas = [
  { name: 'Inner Sydney', to: '/areas/inner-sydney' as const, image: img.innerSydney, alt: 'Inner Sydney commercial rooftops with the CBD skyline behind, illustrative image' },
  { name: 'North Shore', to: '/areas/north-shore' as const, image: img.northSydney, alt: 'North Shore apartment and commercial rooftops with the Harbour Bridge beyond, illustrative image' },
  { name: 'Eastern Suburbs', to: '/areas/eastern-suburbs' as const, image: img.easternSuburbs, alt: 'Eastern Suburbs apartment and shop rooftops beside the beach, illustrative image' },
  { name: 'Parramatta and the Hills', to: '/areas/parramatta-hills' as const, image: img.parramatta, alt: 'Commercial rooftops in western Sydney with the Parramatta skyline behind, illustrative image' },
];

const faqs = [
  {
    question: 'Can you re-roof a building while people are working or living inside it?',
    answer:
      'Yes, that is the normal case for commercial re-roofing. The roof walk and staging plan exist precisely for this: we map access, identify the areas occupied at different times, and sequence the work so the building stays weathertight and the disruption is planned rather than discovered.',
  },
  {
    question: 'What is a roof walk?',
    answer:
      'A roof walk is a structured inspection of your roof with you or your manager present. We assess the roof condition, access, heights, existing profiles and any constraints, then use what we find to prepare a written scope, staging plan and price you can take to a committee or owner.',
  },
  {
    question: 'Which metal roof profiles do you work with?',
    answer:
      'We work with the common Australian commercial profiles, including Lysaght KLIP-LOK, SPANDEK and TRIMDEK. The right profile depends on the roof pitch, structure and appearance the building needs. See our profiles page for a plain-English comparison.',
  },
];

function Home() {
  useReveal();
  return (
    <>
      {/* Hero: full-bleed background image, editorial type overlay */}
      <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-brand-black">
        <img
          src={heroImage.url}
          alt="Standing-seam metal roof on a multi-storey building overlooking the Sydney skyline at sunset, illustrative image"
          width={1792}
          height={1008}
          fetchPriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover animate-hero-zoom"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-t from-brand-black/90 via-brand-black/55 to-brand-black/20"
        />
        <div className="container-site px-site w-full">
          <div className="max-w-3xl py-16 sm:py-20 lg:py-24">
            <p className="eyebrow-orange animate-fade-up" style={{ '--reveal-delay': '0ms' } as React.CSSProperties}>
              Commercial Metal Roofing / Sydney NSW
            </p>
            <h1
              className="mt-4 h1-fluid font-bold text-white animate-fade-up"
              style={{ '--reveal-delay': '90ms' } as React.CSSProperties}
            >
              Commercial Metal Roofing Across Sydney
            </h1>
            <p
              data-testid="hero-intro"
              className="glass-glow mt-6 flex max-w-xl items-start gap-3 rounded-[3.7px] px-5 py-4 body-fluid text-white animate-fade-up sm:px-6 sm:py-5"
              style={{ '--reveal-delay': '180ms' } as React.CSSProperties}
            >
              <House size={22} aria-hidden="true" className="mt-1 shrink-0 text-brand-orange" />
              <span>
                Metal re-roofs for strata, retail, office and school buildings, scoped in writing
                and staged around the people inside.
              </span>
            </p>
            <div
              className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center animate-fade-up"
              style={{ '--reveal-delay': '270ms' } as React.CSSProperties}
            >
              <Link to="/roof-walk" className="btn-primary w-full sm:w-auto">
                Book a Roof Walk
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              {site.phone && (
                <a
                  href={`tel:${site.phone.replace(/\s/g, '')}`}
                  className="btn-outline-white w-full sm:w-auto"
                >
                  Call {site.phone}
                </a>
              )}
              <Link to="/commercial-roof-cost" className="btn-outline-white w-full sm:w-auto">
                See Cost Guide
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CredentialsStrip />

      {/* Who do you manage for? */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-28">
        <div className="container-site px-site">
          <div className="max-w-3xl">
            <p className="eyebrow">Who we work with</p>
            <h2 className="mt-3 h2-fluid font-bold text-brand-black">
              Who do you manage for?
            </h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {audiences.map((aud, i) => (
              <Link
                key={aud.title}
                to={aud.to}
                className="group block border-t-2 border-brand-black pt-5 transition-colors hover:border-brand-orange reveal"
                style={{ '--reveal-delay': `${i * 90}ms` } as React.CSSProperties}
              >
                <figure className="relative aspect-[4/3] overflow-hidden bg-brand-off reveal-img">
                  <img
                    src={aud.image(960)}
                    srcSet={srcSet(aud.image)}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    alt={aud.alt}
                    width={960}
                    height={720}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </figure>
                <h3 className="mt-5 text-[24px] font-bold leading-tight">{aud.title}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-brand-grey">{aud.body}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-[15px] font-bold text-brand-orange">
                  Learn more
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Commercial roofing expertise: split layout */}
      <section className="bg-brand-off border-y border-brand-border">
        <div className="container-site px-site">
          <div className="grid lg:grid-cols-2 lg:gap-16 lg:items-center py-12 sm:py-16 md:py-20 lg:py-28">
            <figure className="relative aspect-[4/3] overflow-hidden -mx-5 sm:-mx-8 md:-mx-10 lg:mx-0">
              <img
                src={img.workersSilhouette(1400)}
                srcSet={srcSet(img.workersSilhouette)}
                sizes="(max-width: 1024px) 100vw, 50vw"
                alt="Roofing crew laying new metal sheets on a commercial roof, illustrative image"
                width={1400}
                height={933}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </figure>
            <div className="mt-10 lg:mt-0">
              <p className="eyebrow-orange">Our approach</p>
              <h2 className="mt-3 h2-fluid font-bold text-brand-black max-w-lg">
                Built for occupied commercial buildings
              </h2>
              <p className="mt-6 body-fluid text-brand-grey">
                Most commercial roofs stay in use while work happens above them. That shapes
                everything we do, from the first roof walk to the final handover documents.
              </p>
              <ul className="mt-8 space-y-4 border-t border-brand-border">
                {[
                  'Occupied commercial buildings are the norm, not the exception',
                  'Written project scopes before any work is approved',
                  'Committee and owner approval handled with clear documentation',
                  'Access planning for scaffold, crane and deliveries',
                  'Occupant considerations mapped before installation starts',
                  'Installation staging that keeps the building weathertight',
                  'Clear handover documentation at completion',
                ].map((point) => (
                  <li key={point} className="flex gap-4 border-b border-brand-border py-4">
                    <span className="mt-1 block h-2 w-2 shrink-0 bg-brand-orange" aria-hidden="true" />
                    <span className="text-[17px] leading-snug">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How a job runs */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-28">
        <div className="container-site px-site">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="eyebrow">Process</p>
              <h2 className="mt-3 h2-fluid font-bold text-brand-black">How a job runs</h2>
            </div>
            <Link
              to="/how-a-job-runs"
              className="inline-flex items-center gap-2 text-[15px] font-bold text-brand-orange hover:gap-3 transition-all"
            >
              See the full process
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {steps.map((step, i) => (
              <div
                key={step.number}
                className="border-t-2 border-brand-black pt-6 reveal"
                style={{ '--reveal-delay': `${i * 90}ms` } as React.CSSProperties}
              >
                <p className="text-[64px] font-bold leading-none text-brand-orange sm:text-[80px]">
                  {step.number}
                </p>
                <h3 className="mt-5 text-[22px] font-bold leading-snug max-w-xs">
                  {step.title}
                </h3>
                <p className="mt-3 text-[16px] leading-relaxed text-brand-grey">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Metal roofing profiles */}
      <section className="bg-brand-black text-white">
        <div className="container-site px-site">
          <div className="py-12 sm:py-16 md:py-20 lg:py-28">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="eyebrow !text-white/60">Technical</p>
                <h2 className="mt-3 h2-fluid font-bold">Metal roofing profiles</h2>
              </div>
              <Link
                to="/metal-roof-profiles"
                className="inline-flex items-center gap-2 text-[15px] font-bold text-brand-orange hover:gap-3 transition-all"
              >
                Compare profiles
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {profiles.map((profile, i) => (
                <Link
                  key={profile.name}
                  to={profile.to}
                  className="group block border-t border-white/20 pt-6 transition-colors hover:border-brand-orange reveal"
                  style={{ '--reveal-delay': `${i * 90}ms` } as React.CSSProperties}
                >
                  <figure className="relative aspect-[16/10] overflow-hidden reveal-img">
                    <img
                      src={profile.image(960)}
                      srcSet={srcSet(profile.image)}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      alt={profile.alt}
                      width={960}
                      height={600}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </figure>
                  <p className="mt-5 text-[13px] font-bold uppercase tracking-[0.14em] text-white/50">
                    0{i + 1}
                  </p>
                  <h3 className="mt-2 text-[21px] font-bold leading-snug">{profile.name}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/70">{profile.body}</p>
                </Link>
              ))}
            </div>
            <p className="mt-10 max-w-2xl border-t border-white/20 pt-6 text-[14px] leading-relaxed text-white/50">
              Profile applications reflect current Lysaght product information. Technical
              specifications are confirmed against manufacturer documentation for every job.
            </p>
          </div>
        </div>
      </section>

      {/* What changes the price? */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-28">
        <div className="container-site px-site">
          <div className="grid lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <div>
              <p className="eyebrow">Cost</p>
              <h2 className="mt-3 h2-fluid font-bold text-brand-black max-w-md">
                What changes the price?
              </h2>
              <p className="mt-6 body-fluid text-brand-grey max-w-md">
                Every commercial roof is priced from what the inspection actually finds. These
                are the factors that move a scope most.
              </p>
              <Link
                to="/commercial-roof-cost"
                className="mt-8 inline-flex items-center gap-2 text-[15px] font-bold text-brand-orange hover:gap-3 transition-all"
              >
                Read the cost guide
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <ul className="mt-10 lg:mt-0 divide-y divide-brand-border border-y border-brand-border">
              {priceFactors.map((factor, i) => (
                <li key={factor} className="flex items-baseline gap-6 py-5">
                  <span className="text-[14px] font-bold text-brand-orange w-8 shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[18px] font-bold sm:text-[20px]">{factor}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Verified proof: video placeholder (hidden until real footage exists) */}
      <section className="bg-brand-off border-y border-brand-border">
        <div className="container-site px-site">
          <div className="py-12 sm:py-16 md:py-20 lg:py-28">
            <div className="max-w-2xl reveal">
              <p className="eyebrow">Verified proof</p>
              <h2 className="mt-3 h2-fluid font-bold text-brand-black">
                Credentials you can check
              </h2>
            </div>
            <dl className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-6">
              {[
                ['NSW Contractor Licence', '490166C'],
                ['Public liability', '$20 million'],
                ['Experience', site.experienceStatement],
              ].map(([label, value], i) => (
                <div
                  key={label}
                  className="text-center reveal"
                  style={{ '--reveal-delay': `${i * 90}ms` } as React.CSSProperties}
                >
                <dt className="inline-flex rounded-full border border-brand-orange/40 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-brand-grey">
                  {label}
                </dt>
                <dd className="mt-3 text-[20px] font-bold leading-snug">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Areas we cover */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-28">
        <div className="container-site px-site">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="eyebrow">Service area</p>
              <h2 className="mt-3 h2-fluid font-bold text-brand-black">Areas we cover</h2>
            </div>
            <Link
              to="/areas"
              className="inline-flex items-center gap-2 text-[15px] font-bold text-brand-orange hover:gap-3 transition-all"
            >
              All areas
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {areas.map((area, i) => (
              <Link
                key={area.to}
                to={area.to}
                className="group relative block aspect-[3/4] overflow-hidden reveal"
                style={{ '--reveal-delay': `${i * 90}ms` } as React.CSSProperties}
              >
                <img
                  src={area.image(960)}
                  srcSet={srcSet(area.image)}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  alt={area.alt}
                  width={960}
                  height={1280}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute inset-0 bg-brand-black/40 transition-colors group-hover:bg-brand-black/55" aria-hidden="true" />
                <span className="absolute bottom-0 left-0 right-0 flex items-center justify-between p-5 text-white">
                  <span className="text-[19px] font-bold leading-tight">{area.name}</span>
                  <ArrowRight size={18} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-brand-off border-y border-brand-border">
        <div className="container-site px-site py-12 sm:py-16 md:py-20 lg:py-28">
          <div className="grid lg:grid-cols-[1fr_1.5fr] lg:gap-16">
            <div>
              <p className="eyebrow">Questions</p>
              <h2 className="mt-3 h2-fluid font-bold text-brand-black max-w-sm">
                Common questions
              </h2>
              <Link
                to="/faq"
                className="mt-6 inline-flex items-center gap-2 text-[15px] font-bold text-brand-orange hover:gap-3 transition-all"
              >
                All questions
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-8 lg:mt-0">
              <FaqAccordion items={faqs} />
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}

export const Route = createFileRoute('/')({
  head: () =>
    seoHead({
      title: "Commercial Metal Roofing Sydney | Re-Roofs & New Roofs",
      description: "Metal re-roofs for strata, retail, office and school buildings across Sydney. Written scopes, staged installation and licensed NSW contractors. Book a roof walk.",
      path: "/",
      image: `${site.domain}${sharingImage.url}`,
      jsonLd: [
          roofContractorSchema(),
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            '@id': `${site.domain}/#website`,
            url: `${site.domain}/`,
            name: site.brand,
          },
        ],
    }),
  component: Home,
});

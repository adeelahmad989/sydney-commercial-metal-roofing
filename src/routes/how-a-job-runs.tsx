import { createFileRoute, Link } from '@tanstack/react-router';
import { seoHead, roofContractorSchema, breadcrumbSchema } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { CredentialsStrip, CtaSection } from '@/components/SharedSections';
import { img, srcSet } from '@/config/images';

const crumb = [{ name: 'Home', to: '/' as const }, { name: 'How a Job Runs', path: '/how-a-job-runs' }];

const phases = [
  {
    number: '01',
    title: 'The roof walk',
    body: 'Every job starts with a roof walk: a structured inspection with you or your manager present. We record the roof condition, access arrangements, heights, existing profile, drainage, and the constraints the building itself puts on the work: who occupies it, when, and what approvals the job will need. Nothing is quoted from a map view or a guess. If a second visit is needed to confirm something, we make one.',
    points: ['Condition and drainage recorded', 'Access, heights and scaffold needs identified', 'Occupant patterns and approval requirements mapped'],
  },
  {
    number: '02',
    title: 'Written scope and staging plan for approval',
    body: 'After the roof walk you receive a written scope: what is included, what is not, the profile and materials to be used, and the price. Attached to it is a staging plan showing how the work will be sequenced around the people inside the building. The documents are written so a committee, owner or principal can read them once and understand what they are approving.',
    points: ['Plain-language written scope with price', 'Staging plan showing sequence and occupant impact', 'Prepared for committee or owner approval'],
  },
  {
    number: '03',
    title: 'Approval and scheduling',
    body: 'Once the scope is approved, work is scheduled against the staging plan. For committees this is the stage where questions get answered and dates are confirmed. Where the scope needs to be tabled at a meeting, we remain available through the approval period rather than disappearing until signature.',
    points: ['Questions answered through the approval period', 'Dates confirmed against the staging plan', 'Tenant or resident notices prepared'],
  },
  {
    number: '04',
    title: 'Installation, staged',
    body: 'Installation follows the staging plan. The building stays weathertight at the end of every stage, which is the point of staging. Site safety, scaffold, crane movements and noisy stages all run to the plan you approved, and any change that would affect occupants is communicated before it happens, not after.',
    points: ['Weathertight at the end of every stage', 'Noisy stages run in the agreed windows', 'Occupant communication continues throughout'],
  },
  {
    number: '05',
    title: 'Handover with documents',
    body: 'At completion you receive handover documentation: photographs of the finished roof and key stages, records of the materials used, and maintenance notes for the new roof. The file is complete enough to be tabled, filed and referred to years later without calling anyone.',
    points: ['Photographic record of the completed work', 'Materials and records documented', 'Maintenance notes for the new roof'],
  },
];

function HowAJobRuns() {
  return (
    <>
      <PageHero
        eyebrow="Our Process"
        title="How a Commercial Re-Roof Runs, Step by Step"
        intro="Commercial re-roofing fails on process more than it fails on product. This is the process: five stages from the first roof walk to documented handover, built for buildings that stay occupied while the work happens."
        image={img.workersSilhouette}
        imageAlt="Roofing crew laying new metal sheets on a commercial roof, illustrative image"
        breadcrumbs={crumb}
        imageSide="right"
      />

      <section className="py-12 sm:py-16 md:py-20 lg:py-28">
        <div className="container-site px-site">
          <div className="max-w-3xl">
            <p className="eyebrow-orange">The five stages</p>
            <h2 className="mt-3 h2-fluid font-bold text-brand-black">
              Scope to handover, in order
            </h2>
          </div>
          <div className="mt-12 border-t-2 border-brand-black">
            {phases.map((phase) => (
              <article
                key={phase.number}
                className="grid gap-6 border-b border-brand-border py-10 lg:grid-cols-[160px_1fr_1fr] lg:gap-12"
              >
                <p className="text-[64px] font-bold leading-none text-brand-orange sm:text-[88px]">
                  {phase.number}
                </p>
                <h3 className="h3-fluid font-bold text-brand-black lg:pt-3">{phase.title}</h3>
                <div className="lg:pt-3">
                  <p className="body-fluid text-brand-grey">{phase.body}</p>
                  <ul className="mt-5 space-y-2">
                    {phase.points.map((point) => (
                      <li key={point} className="flex gap-3 text-[15px] font-bold">
                        <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 bg-brand-orange" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-off border-y border-brand-border">
        <div className="container-site px-site py-12 sm:py-16 md:py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 lg:gap-16 lg:items-center">
            <figure className="relative aspect-[4/3] overflow-hidden -mx-5 sm:-mx-8 md:-mx-10 lg:mx-0">
              <img
                src={img.droneRooftop(1400)}
                srcSet={srcSet(img.droneRooftop)}
                sizes="(max-width: 1024px) 100vw, 50vw"
                alt="Aerial view of a commercial rooftop, development placeholder photography"
                width={1400}
                height={1050}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </figure>
            <div className="mt-10 lg:mt-0">
              <p className="eyebrow-orange">Where it starts</p>
              <h2 className="mt-3 h2-fluid font-bold text-brand-black max-w-md">
                The roof walk is the whole foundation
              </h2>
              <p className="mt-6 body-fluid text-brand-grey">
                Every stage above is only as good as the information gathered on the roof walk.
                It is the difference between a scope that survives contact with the building and
                one that generates variation after variation.
              </p>
              <Link to="/roof-walk" className="btn-primary mt-8">
                Book a Roof Walk
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CredentialsStrip />
      <CtaSection />
    </>
  );
}

export const Route = createFileRoute('/how-a-job-runs')({
  head: () =>
    seoHead({
      title: "How a Commercial Re-Roof Runs | Scope to Handover",
      description: "From roof walk to handover: how a commercial metal re-roof runs in Sydney. Written scopes, staged installation and documented handover, step by step.",
      path: "/how-a-job-runs",
      image: img.workersSilhouette(1400),
      jsonLd: [roofContractorSchema(), breadcrumbSchema(crumb)],
    }),
  component: HowAJobRuns,
});

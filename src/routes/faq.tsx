import { createFileRoute, Link } from '@tanstack/react-router';
import { seoHead, roofContractorSchema, breadcrumbSchema } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { CtaSection } from '@/components/SharedSections';
import { FaqAccordion } from '@/components/FaqAccordion';
import { img } from '@/config/images';

const crumb = [{ name: 'Home', to: '/' as const }, { name: 'FAQ', path: '/faq' }];

const faqs = [
  {
    question: 'Can a commercial metal roof be replaced while the building stays occupied?',
    answer:
      'In almost every case, yes. That is what the staging plan exists for. Work proceeds in sections, with the building kept weathertight at the end of every stage, and noisy or high-activity stages scheduled around the occupants identified during the roof walk. For strata, retail, office and school buildings alike, staying operational is the normal planning assumption, not an exception we hope for.',
  },
  {
    question: 'What is the difference between KLIP-LOK, SPANDEK and TRIMDEK?',
    answer:
      'They are three Lysaght profiles with different fixing methods and appearances: KLIP-LOK fixes concealed with no exposed fasteners, SPANDEK is a corrugated-style profile, and TRIMDEK is a trapezoidal profile common on Australian commercial buildings. Which one suits a given roof depends on pitch, span, structure and appearance. Our profiles page compares them in plain language, and manufacturer documentation confirms the technical detail for your specific roof.',
  },
  {
    question: 'How is a commercial re-roof priced?',
    answer:
      'From the roof walk, not from a rate card. Roof area and pitch, profile and coating, access and height, scaffold and crane requirements, working hours, tenant considerations and the extent of existing roof removal all move the price. The written scope you receive after inspection itemises these for your building. We do not publish invented ranges because any number given without inspection would be misleading.',
  },
  {
    question: 'What is included in the written scope?',
    answer:
      'The written scope sets out what is included and what is not, the profile and materials to be used, the price, and a staging plan showing how the work will be sequenced around the building. It is prepared so a committee, owner or principal can read it once and understand what they are approving.',
  },
  {
    question: 'Do you repair roofs as well as replace them?',
    answer:
      'Yes, where a repair is genuinely the right answer. Every repair starts with tracing the actual water entry path, which is often not where the stain appears inside. Where repeated repairs no longer make economic sense, we document why and quote the replacement alternative instead.',
  },
  {
    question: 'Which areas of Sydney do you cover?',
    answer:
      'Metropolitan Sydney, with dedicated pages for Inner Sydney, the North Shore, the Eastern Suburbs, and Parramatta and the Hills. If your building sits outside those pages, contact us anyway: the service area is broader than the four focus areas we document in detail.',
  },
];

function Faq() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Commercial Metal Roofing Questions, Answered"
        intro="The questions owners, committees and managers actually ask, answered directly. If your question is not here, the roof walk is the place to ask it in person."
        image={img.rooftopPlant}
        imageAlt="Commercial rooftop with plant equipment, development placeholder photography"
        breadcrumbs={crumb}
        imageSide="top"
      />

      <section className="py-12 sm:py-16 md:py-20 lg:py-28">
        <div className="container-site px-site">
          <div className="max-w-3xl">
            <FaqAccordion items={faqs} variant="editorial" />
          </div>
          <div className="mt-14 border-t border-brand-border pt-8 max-w-3xl">
            <p className="body-fluid text-brand-grey">
              Still deciding? The{' '}
              <Link to="/how-a-job-runs" className="font-bold text-brand-orange underline underline-offset-4">
                process page
              </Link>{' '}
              shows how a job runs end to end, or{' '}
              <Link to="/roof-walk" className="font-bold text-brand-orange underline underline-offset-4">
                book a roof walk
              </Link>{' '}
              to get answers specific to your building.
            </p>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}

export const Route = createFileRoute('/faq')({
  head: () =>
    seoHead({
      title: "Commercial Metal Roofing FAQ | Strata, Retail & Schools",
      description: "Answers on commercial metal roofing in Sydney: occupied buildings, profile choices, pricing, repairs and service areas. Straight answers from a licensed contractor.",
      path: "/faq",
      image: img.rooftopPlant(1400),
      jsonLd: [
          roofContractorSchema(),
          breadcrumbSchema(crumb),
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          },
        ],
    }),
  component: Faq,
});

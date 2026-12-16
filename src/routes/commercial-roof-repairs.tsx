import { createFileRoute } from '@tanstack/react-router';
import { ServicePage, servicePageHead, type ServicePageData } from '@/templates/ServicePage';
import { img } from '@/config/images';

const data: ServicePageData = {
  path: "/commercial-roof-repairs",
  seoTitle: "Commercial Roof Repairs Sydney | Leaks, Flashings, Gutters",
  description: "Commercial roof repairs across Sydney: leaks, flashings, box gutters and damaged sheets assessed properly, then repaired with documentation you can rely on.",
  eyebrow: "Commercial Roof Repairs",
  h1: "Commercial Roof Repairs",
  intro: "A commercial roof leak is a diagnosis problem before it is a repair problem. We find the actual entry path, repair it properly, and tell you honestly when a repair is not the right answer.",
  image: img.rooferWorking,
  imageAlt: "Roofing contractor at work on a metal roof, development placeholder photography",
  imageSide: "right",
  whoFor: {
    heading: 'Who this is for',
    intro:
      'Repairs suit buildings where the roof system still has serviceable life but specific elements have failed. Typical callers include:',
    items: [
      'Strata committees and managers with localised leaks',
      'Retail and office owners with tenancy-related water entry',
      'Schools and community buildings with isolated roof damage',
      'Owners who want a repair-versus-replace assessment before spending',
    ],
  },
  involves: {
    heading: 'What commercial roof repairs involve',
    intro:
      'Every repair starts with finding the true entry path, which is often not where the water appears inside.',
    items: [
      {
        title: 'Leak diagnosis',
        body: 'We trace the actual water entry path across the roof, flashings and gutters before proposing a repair, because the visible stain rarely sits under the actual fault.',
      },
      {
        title: 'Flashing repairs',
        body: 'Flashings at parapets, penetrations and wall interfaces are replaced or re-detailed to suit the existing profile.',
      },
      {
        title: 'Box gutter repairs',
        body: 'Box gutters are assessed for corrosion, falls and overflow provision, then repaired or replaced as the assessment requires.',
      },
      {
        title: 'Damaged roof sheet replacement',
        body: 'Individual damaged or corroded sheets are replaced with matching profile where the surrounding roof is sound.',
      },
      {
        title: 'Gutter and downpipe repair',
        body: 'Eaves and box gutters, downpipes and overflow points are repaired where isolated failures are found.',
      },
      {
        title: 'Repair assessment',
        body: 'Where repairs are no longer economical, we say so and document why, with a replacement scope as the alternative.',
      },
    ],
  },
  signs: {
    heading: 'Signs your roof needs a repair assessment',
    intro:
      'Some of these mean a simple repair. Several together suggest the roof is telling you something bigger:',
    items: [
      'A leak that returns in the same place after each rain event',
      'New leaks appearing in different areas of the same roof',
      'Rust bleed from fixings, flashings or sheet laps',
      'Overflowing gutters during ordinary rain, not only storms',
      'Ceiling stains that appear and dry out between rain events',
    ],
  },
  price: {
    heading: 'What changes the price of a repair',
    intro:
      'Repairs are priced from assessment, not from a call-out rate card. The factors that drive repair cost:',
    items: [
      'Height and access to the failed element',
      'Whether scaffold or elevated work platforms are required',
      'The extent of the diagnosis needed to find the entry path',
      'Availability of matching profile and materials for the existing roof',
      'The extent of associated flashings, gutters or structural elements involved',
    ],
  },
  process: {
    heading: 'How a repair runs',
    intro:
      'Diagnose properly, repair once, document everything.',
    steps: [
      {
        title: 'Roof walk and assessment',
        body: 'We inspect the roof, trace the entry path and record what we find with photographs.',
      },
      {
        title: 'Written repair scope',
        body: 'You receive a written scope and price for the repair, or an honest assessment if replacement makes more sense.',
      },
      {
        title: 'Repair and documentation',
        body: 'The agreed repair is completed and documented so you have a record of what was done and why.',
      },
    ],
  },
  considerations: {
    heading: 'Occupants and approvals',
    body: [
      'Repairs over occupied buildings are planned with the same care as replacements, just at a smaller scale. Access, working areas and any occupant impact are identified before the crew arrives.',
      'For strata buildings, a written repair scope gives the committee a clear record of what failed, what was done, and what to watch next. That record is often more valuable than the repair itself when the same roof reappears on future agendas.',
      'Where a repair will not hold, we document why. Repeated repairs to a roof at the end of its life cost more over time than a planned replacement, and our assessment tells you which situation you are in.',
    ],
  },
  faqs: [
    {
      question: 'The leak is inside. Does that mean the repair is directly above it?',
      answer:
        'Not usually. Water travels along sheet laps, flashings and gutters before it shows through a ceiling, sometimes metres from the entry point. That is why every repair starts with tracing the actual entry path on the roof rather than guessing from the internal stain.',
    },
    {
      question: 'How do I know if I need repairs or a replacement?',
      answer:
        'The roof walk answers that. If the failure is isolated and the surrounding roof is sound, a repair scope is honest value. If corrosion and failures are widespread, we document why replacement is the better spend and quote it separately.',
    },
    {
      question: 'Do you offer emergency call-outs?',
      answer:
        'We do not publish response time commitments. If your building has an urgent water entry problem, contact us and we will tell you honestly when we can attend and what to do in the meantime.',
    },
  ],
  relatedLink: { label: 'Repeated repairs? Compare the replacement path.', to: '/commercial-roof-replacement' as const },
};

function CommercialRoofRepairs() {
  return <ServicePage {...data} />;
}

export const Route = createFileRoute('/commercial-roof-repairs')({
  head: () => servicePageHead(data),
  component: CommercialRoofRepairs,
});

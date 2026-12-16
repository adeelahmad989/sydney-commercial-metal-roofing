import { createFileRoute } from '@tanstack/react-router';
import { ServicePage, servicePageHead, type ServicePageData } from '@/templates/ServicePage';
import { img } from '@/config/images';

const data: ServicePageData = {
  path: "/commercial-roof-inspection",
  seoTitle: "Commercial Roof Inspection Sydney | Condition Report",
  description: "Commercial roof inspections and condition reports in Sydney. Photographic documentation and honest repair-versus-replacement assessment for owners and committees.",
  eyebrow: "Roof Inspections",
  h1: "Commercial Roof Inspections and Condition Reports",
  intro: "A roof walk gives you the facts before you commit money: what condition the roof is in, what failed, what it means, and whether repair or replacement is the right call.",
  image: img.roofWalkShadow,
  imageAlt: "Roof inspection in progress on a commercial building, development placeholder photography",
  imageSide: "left",
  whoFor: {
    heading: 'Who this is for',
    intro:
      'Condition reports suit anyone who needs to understand a roof before making a decision:',
    items: [
      'Committees preparing capital works budgets',
      'Owners comparing repair quotes against replacement scopes',
      'Buyers and sellers assessing a commercial building',
      'Managers who need documented roof condition for planning records',
    ],
  },
  involves: {
    heading: 'What an inspection involves',
    intro:
      'An inspection is a structured walk of the roof and its drainage, documented as it happens.',
    items: [
      {
        title: 'Condition assessment',
        body: 'Sheeting, fixings, flashings, gutters and penetrations are inspected and their condition recorded against the age and profile of the roof.',
      },
      {
        title: 'Photographic documentation',
        body: 'Findings are photographed as we go, so every observation in the report has an image behind it.',
      },
      {
        title: 'Drainage review',
        body: 'Gutters, downpipes, box gutters and overflow paths are checked, because drainage failures drive many roof problems.',
      },
      {
        title: 'Repair-versus-replacement considerations',
        body: 'The report sets out whether the failures are isolated, which repairs are worth doing, and at what point replacement becomes the better spend.',
      },
    ],
  },
  signs: {
    heading: 'When to commission an inspection',
    intro:
      'You do not need a leak to justify a roof walk. Common triggers:',
    items: [
      'A building changing hands or entering a new management period',
      'A capital works budget cycle that needs roof data',
      'The first heavy rains after a long dry period have found new problems',
      'A roof nearing the age where replacement decisions usually arrive',
    ],
  },
  price: {
    heading: 'What shapes the inspection',
    intro:
      'We do not publish report pricing. What an inspection involves for your building depends on:',
    items: [
      'Roof area, pitch and the number of roof planes',
      'Height and access arrangements',
      'The complexity of the roof plan and drainage',
      'Whether the report feeds a budget process, a transaction or a specific fault diagnosis',
    ],
  },
  process: {
    heading: 'How an inspection runs',
    intro: 'Three steps, no obligation.',
    steps: [
      {
        title: 'Roof walk',
        body: 'We walk the roof with you or your manager, or on your instruction, and record what we find.',
      },
      {
        title: 'Documented findings',
        body: 'Observations are photographed and compiled into a condition report.',
      },
      {
        title: 'Options in plain language',
        body: 'The report sets out repair options, replacement considerations, or both, so you can decide with facts.',
      },
    ],
  },
  considerations: {
    heading: 'What happens after the report',
    body: [
      'A condition report is useful only if it leads to a decision. We present findings in plain language, with the photographs to back them, so a committee or owner can act without a technical background.',
      'If the right answer is repair, the report identifies what is worth doing and what is not. If the right answer is replacement, the report becomes the starting point for a written replacement scope.',
      'Report format and pricing are confirmed with you before the inspection is booked, so the document you receive matches the decision you need to make.',
    ],
  },
  faqs: [
    {
      question: 'Is an inspection useful if the roof is not leaking?',
      answer:
        'Often the most valuable time to inspect. Roof problems develop gradually, and a documented condition report lets you plan repairs or replacement on your schedule rather than reacting to a storm.',
    },
    {
      question: 'What do we receive after the inspection?',
      answer:
        'A condition report with photographic documentation of the findings and a plain-language assessment of repair-versus-replacement options. Report format is confirmed with you before booking.',
    },
    {
      question: 'Can the report go straight to our committee?',
      answer:
        'Yes. Reports are written to be tabled and understood without a roofing background, and we can attend a meeting to walk through the findings if that helps the decision.',
    },
  ],
  relatedLink: { label: 'Book the inspection as a first step: the roof walk.', to: '/roof-walk' as const },
};

function CommercialRoofInspection() {
  return <ServicePage {...data} />;
}

export const Route = createFileRoute('/commercial-roof-inspection')({
  head: () => servicePageHead(data),
  component: CommercialRoofInspection,
});

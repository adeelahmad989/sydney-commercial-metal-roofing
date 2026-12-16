import { createFileRoute } from '@tanstack/react-router';
import { ServicePage, servicePageHead, type ServicePageData } from '@/templates/ServicePage';
import { img } from '@/config/images';

const data: ServicePageData = {
  path: "/commercial-roof-replacement",
  seoTitle: "Commercial Roof Replacement Sydney | Metal Re-Roofing",
  description: "Commercial metal roof replacement across Sydney. Written scopes, staged installation and handover documents for strata, retail, office and school buildings.",
  eyebrow: "Commercial Roof Replacement",
  h1: "Commercial Metal Roof Replacement",
  intro: "A commercial re-roof is a building project, not a quick patch. We scope it in writing, stage it around the people inside, and hand over documentation you can file with confidence.",
  image: img.warehouseAerial,
  imageAlt: "Commercial roof part-way through replacement with new metal sheeting, illustrative image",
  imageSide: "right",
  whoFor: {
    heading: 'Who this is for',
    intro:
      'Commercial metal roof replacement suits buildings where the existing roof has reached the end of its serviceable life, or where repeated repairs no longer represent value for money. Typical buildings we scope include:',
    items: [
      'Strata and community-titled residential buildings',
      'Retail centres, shops and mixed-use buildings',
      'Office buildings and business parks',
      'Schools, childcare and community buildings',
      'Warehouses and light industrial premises',
    ],
  },
  involves: {
    heading: 'What a commercial metal re-roof involves',
    intro:
      'Every replacement is scoped from the roof walk, so the inclusions below describe the shape of a typical project rather than a fixed package. Specific service inclusions are confirmed in writing before approval.',
    items: [
      {
        title: 'Existing roof removal',
        body: 'The existing roof is removed in controlled sections, coordinated with the installation of new sheets so the building is exposed for the shortest practical time.',
      },
      {
        title: 'New metal roof sheets',
        body: 'New steel roof sheeting in a profile selected to suit the roof pitch, structure and the building\u2019s appearance. Profile selection is confirmed with you before approval.',
      },
      {
        title: 'Insulation',
        body: 'Insulation and sarking are replaced or upgraded as part of the scope where the existing materials no longer perform or comply.',
      },
      {
        title: 'Flashings',
        body: 'Flashings at parapets, penetrations, wall interfaces and changes of direction are replaced to suit the new profile.',
      },
      {
        title: 'Gutters and downpipes',
        body: 'Box gutters, eaves gutters, downpipes and overflow provisions are assessed and replaced where they are part of the roof system being renewed.',
      },
      {
        title: 'Staging and handover',
        body: 'Work proceeds in stages that keep occupied areas weathertight, and completion is documented with photographs and handover paperwork.',
      },
    ],
  },
  signs: {
    heading: 'Signs a roof is due for replacement',
    intro:
      'Not every leaking roof needs replacing, and not every old roof is leaking. These are the signals that usually justify assessing for full replacement rather than further repairs:',
    items: [
      'Leaks keep returning in different places after repeated repairs',
      'Sheeting shows widespread corrosion, rust bleed or delamination',
      'Fasteners and fixings have failed across large areas of the roof',
      'Gutters and flashings are corroded along with the sheeting',
      'Occupants report water entry during ordinary rain events, not only storms',
    ],
  },
  price: {
    heading: 'What changes the price of a re-roof',
    intro:
      'We do not publish invented prices. The written scope you receive after the roof walk sets out the cost drivers for your building. The main factors are:',
    items: [
      'Roof area and pitch',
      'Profile and coating selected',
      'Access and height, including crane reach',
      'Scaffold and crane requirements',
      'Working hours and staging constraints',
      'Tenant and occupant considerations',
      'Extent of existing roof removal and disposal',
    ],
  },
  process: {
    heading: 'How a replacement runs',
    intro:
      'The same three-stage structure applies to every commercial re-roof, whether the building houses one tenant or two hundred.',
    steps: [
      {
        title: 'Roof walk',
        body: 'We inspect the roof with you or your manager and record condition, access, heights and constraints.',
      },
      {
        title: 'Written scope and staging plan for approval',
        body: 'You receive a written scope, staging plan and price, ready for committee or owner approval.',
      },
      {
        title: 'Installation and handover with documents',
        body: 'Staged installation with weathertightness maintained, followed by documented handover.',
      },
    ],
  },
  considerations: {
    heading: 'Occupants and approvals',
    body: [
      'A re-roof over an occupied building is a coordination exercise as much as a construction one. Before any sheet is lifted, the staging plan maps which areas are worked on, in what order, and what occupants will notice on each day.',
      'For strata buildings, the written scope is prepared so a committee can table it, ask questions and approve it without a technical background. For tenanted buildings, tenant notices and access windows are planned before work starts.',
      'Where the building operates during business hours, noisy stages are scheduled for the least disruptive windows identified during the roof walk. The building stays weathertight at the end of every stage.',
    ],
  },
  faqs: [
    {
      question: 'Do we need to vacate the building during a re-roof?',
      answer:
        'In most cases no. The staging plan sequences the work so the building remains weathertight and usable, with noisy or high-activity stages scheduled around occupants. Any stage that would genuinely require an area to be vacated is identified and agreed before approval.',
    },
    {
      question: 'Can you match the existing roof profile?',
      answer:
        'Usually, yes, and where the existing profile is superseded we present the closest current equivalent from the manufacturer\u2019s range. Profile selection, and any change from the existing roof, is confirmed with you in the written scope.',
    },
    {
      question: 'How long does a commercial re-roof take?',
      answer:
        'It depends on roof area, access, staging and weather. The staging plan included with your written scope sets out the expected sequence and duration for your building before you approve anything.',
    },
  ],
  relatedLink: { label: 'Not sure whether to repair or replace? Start with a condition report.', to: '/commercial-roof-inspection' as const },
};

function CommercialRoofReplacement() {
  return <ServicePage {...data} />;
}

export const Route = createFileRoute('/commercial-roof-replacement')({
  head: () => servicePageHead(data),
  component: CommercialRoofReplacement,
});

import { createFileRoute } from '@tanstack/react-router';
import { ServicePage, servicePageHead, type ServicePageData } from '@/templates/ServicePage';
import { img } from '@/config/images';

const data: ServicePageData = {
  path: "/strata-roofing",
  seoTitle: "Strata Roofing Sydney | Metal Roof Replacement for Strata",
  description: "Metal roof replacement for strata buildings across Sydney. Written scopes for committees, capital works planning and weathertight staging for occupied buildings.",
  eyebrow: "Strata Roofing",
  h1: "Strata Metal Roof Replacement",
  intro: "Strata roofs involve committees, managers, residents and budgets. We write the scope so it can be tabled, understood and approved, then stage the work around the people living below it.",
  image: img.strataFacade,
  imageAlt: "Brick strata apartment block with a new charcoal metal roof, illustrative image",
  imageSide: "left",
  whoFor: {
    heading: 'Who this is for',
    intro:
      'We work with the people responsible for strata roofs across Sydney, including:',
    items: [
      'Owners corporations funding roof replacement through capital works',
      'Strata managing agents coordinating multiple buildings and stakeholders',
      'Committee members who need written scopes they can present and approve',
      'Building managers handling day-to-day resident communication',
    ],
  },
  involves: {
    heading: 'What strata roofing involves',
    intro:
      'A strata re-roof follows the same technical path as any commercial metal roof replacement, with extra layers of communication and approval around it.',
    items: [
      {
        title: 'Roof walk with your representative',
        body: 'We inspect the roof with the committee member, agent or building manager who will own the decision.',
      },
      {
        title: 'Written scope for the committee',
        body: 'A plain-language written scope, staging plan and price that a committee can table at a meeting without translation.',
      },
      {
        title: 'Committee and owner approval',
        body: 'We remain available to answer questions while approvals move through the committee or general meeting process.',
      },
      {
        title: 'Resident notices and access planning',
        body: 'Staging, parking, scaffold and crane movements are planned with resident access and safety in mind.',
      },
      {
        title: 'Weathertight staging',
        body: 'Work is sequenced so the building stays weathertight for residents at the end of every stage.',
      },
      {
        title: 'Documented handover',
        body: 'Completion is documented with photographs and handover paperwork suitable for strata records.',
      },
    ],
  },
  signs: {
    heading: 'Signs a strata roof needs attention',
    intro:
      'These are the patterns that usually bring a strata roof to a committee agenda:',
    items: [
      'Water entry reported by residents in top-floor or penthouse lots',
      'Ceiling stains appearing in common property areas below the roof',
      'Repeated repair invoices for the same roof across successive budgets',
      'Visible corrosion on gutters, flashings or roof sheeting',
      'An aging roof flagged in a condition report or ten-year plan',
    ],
  },
  price: {
    heading: 'What changes the price for a strata building',
    intro:
      'Strata roofs are priced from the roof walk, not from a rate card. Factors that typically move the scope include:',
    items: [
      'Roof area, pitch and complexity of the roof plan',
      'Profile and coating selected for the building',
      'Crane access and street closures for residents',
      'Scaffold requirements around landscaped or confined areas',
      'Working hours allowed by the building',
      'Resident and occupant considerations during staging',
      'Removal and disposal of the existing roof',
    ],
  },
  process: {
    heading: 'How a strata re-roof runs',
    intro:
      'The process is designed around how strata decisions actually get made.',
    steps: [
      {
        title: 'Roof walk',
        body: 'Inspection with your committee member, agent or building manager, recording condition, access and constraints.',
      },
      {
        title: 'Written scope and staging plan for approval',
        body: 'Documents prepared for tabling at a committee meeting, with the staging plan showing residents what to expect.',
      },
      {
        title: 'Installation and handover with documents',
        body: 'Staged, weathertight installation followed by handover documentation for strata records.',
      },
    ],
  },
  considerations: {
    heading: 'Occupants and approvals',
    body: [
      'Roofing work over occupied strata buildings is planned so residents keep coming and going normally wherever possible. The staging plan sets out which areas are affected and when, so notices can be issued before each stage.',
      'Approvals sit with the owners corporation, and the written scope is prepared to support that process: plain language, clear inclusions, and a price that matches the scope line for line.',
      'NSW strata legislation affects how owners corporations approve and fund building work. We present our scope against your building\u2019s requirements as communicated by your agent or committee. Specific statutory requirements, including any Home Building Compensation Fund arrangements for your contract, are confirmed in writing before approval rather than assumed.',
    ],
  },
  faqs: [
    {
      question: 'Can you present the scope to our committee?',
      answer:
        'Yes. The written scope is prepared so it can be tabled directly, and we can join a committee meeting to walk through the scope, staging plan and price and answer questions before a vote.',
    },
    {
      question: 'Can the work be split across financial years?',
      answer:
        'Often, yes. Because installation is staged anyway, the staging plan can be structured around capital works budgets. Tell us your constraints at the roof walk so the plan reflects them.',
    },
    {
      question: 'Will residents be safe during the work?',
      answer:
        'The staging plan covers scaffold, exclusion zones, crane movements and parking changes. Resident access and safety are planned stages in advance, not improvised on the day.',
    },
  ],
  relatedLink: { label: 'Download the Strata and Commercial Re-Roof Planner.', to: '/strata-roof-planner' as const },
};

function StrataRoofing() {
  return <ServicePage {...data} />;
}

export const Route = createFileRoute('/strata-roofing')({
  head: () => servicePageHead(data),
  component: StrataRoofing,
});

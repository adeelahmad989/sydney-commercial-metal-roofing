import { createFileRoute } from '@tanstack/react-router';
import { ServicePage, servicePageHead, type ServicePageData } from '@/templates/ServicePage';
import { img } from '@/config/images';

const data: ServicePageData = {
  path: "/schools-community-roofing",
  seoTitle: "School & Community Building Roofing | Sydney Metal Roofs",
  description: "Metal roofing for schools, childcare and community buildings in Sydney. Work scheduled around term dates, site access and the people who use the building.",
  eyebrow: "Schools and Community",
  h1: "Metal Roofing for Schools, Childcare and Community Buildings",
  intro: "School and community roofs have fixed calendars and vulnerable occupants. We plan the work around term dates, site access and clear communication so the building is ready when its people return.",
  image: img.schoolBuilding,
  imageAlt: "School building with brick facade, development placeholder photography",
  imageSide: "top",
  whoFor: {
    heading: 'Who this is for',
    intro:
      'We scope roofing for the people who run community-facing buildings, including:',
    items: [
      'School principals and business managers planning capital maintenance',
      'Childcare operators with licensing and safety obligations',
      'Churches, clubs and not-for-profit community organisations',
      'Councils and committees managing halls and community facilities',
    ],
  },
  involves: {
    heading: 'What the work involves',
    intro:
      'Community building roofing follows the standard commercial scope with scheduling and communication shaped around the building\u2019s users.',
    items: [
      {
        title: 'Scheduling around term dates',
        body: 'Roof walks, noisy stages and high-activity work are mapped against the site calendar, with holiday periods used where they make sense.',
      },
      {
        title: 'Access planning',
        body: 'Scaffold, crane and delivery movements are planned around gates, pedestrian routes and car parks used by children and visitors.',
      },
      {
        title: 'Communication',
        body: 'A single point of contact keeps the school or committee informed at every stage, with notice content prepared for your community.',
      },
      {
        title: 'Occupant considerations',
        body: 'Work areas, exclusion zones and site movements are planned so students, staff and visitors are separated from the work.',
      },
      {
        title: 'Holiday-period planning',
        body: 'Where a stage needs the building empty, it is scheduled for holiday windows identified at the roof walk.',
      },
      {
        title: 'Documented handover',
        body: 'Completion is documented with photographs and handover records suitable for school and community governance files.',
      },
    ],
  },
  signs: {
    heading: 'Signs a school or community roof needs attention',
    intro:
      'Roofs over large, low buildings often develop problems gradually. Indicators include:',
    items: [
      'Water entry in classrooms, offices or halls after rain',
      'Ceiling tile staining that spreads after successive rain events',
      'Corroded gutters and downpipes overflowing in ordinary rain',
      'Loose or rattling roof sheets noted by maintenance staff',
      'A roof approaching the end of its expected service life in your maintenance plan',
    ],
  },
  price: {
    heading: 'What changes the price',
    intro:
      'School and community roofing is priced from the roof walk. The factors that usually matter most:',
    items: [
      'Roof area and pitch across multiple buildings',
      'Profile and coating selected',
      'Access and height, including crane reach over occupied grounds',
      'Scaffold and crane requirements',
      'Working hours and acceptable work windows',
      'Occupant and scheduling considerations',
      'Extent of existing roof removal and disposal',
    ],
  },
  process: {
    heading: 'How the work runs',
    intro:
      'Three stages, shaped around the school or community calendar.',
    steps: [
      {
        title: 'Roof walk',
        body: 'We inspect with you, recording condition, access, building use and calendar constraints.',
      },
      {
        title: 'Written scope and staging plan for approval',
        body: 'Written scope, staging plan and price aligned to your term dates and budget process.',
      },
      {
        title: 'Installation and handover with documents',
        body: 'Staged installation with the site kept safe and weathertight, documented at handover.',
      },
    ],
  },
  considerations: {
    heading: 'Occupants and approvals',
    body: [
      'Community buildings cannot close for convenience, so the staging plan separates the work from the people. Exclusion zones, scaffold screening and delivery routes are planned before approval and communicated to staff.',
      'For schools, work is scheduled against term dates and any site-specific requirements your systems require. Statutory checks and prequalification requirements that apply to your site are confirmed with you during scoping rather than assumed.',
      'For childcare and community halls, licensing and safety obligations shape the staging. We work from the constraints you identify and document how each stage respects them.',
    ],
  },
  faqs: [
    {
      question: 'Can roofing work happen during term time?',
      answer:
        'Often, yes, for stages that do not create risk or significant noise near occupied areas. Stages that need the building empty or quiet are scheduled for holiday windows. The staging plan shows exactly which stages happen when.',
    },
    {
      question: 'How do you keep students away from the work?',
      answer:
        'The staging plan defines exclusion zones, scaffold screening and site movements before work starts, and your staff are briefed on each stage. Access routes used by students are kept separate from work areas.',
    },
    {
      question: 'Can the project be matched to our budget cycle?',
      answer:
        'Yes. The written scope can be structured around your budget or approval calendar. Raise any funding constraints at the roof walk so the staging plan reflects them from the start.',
    },
  ],
  relatedLink: { label: 'Understand what changes the cost before you budget.', to: '/commercial-roof-cost' as const },
};

function SchoolsCommunityRoofing() {
  return <ServicePage {...data} />;
}

export const Route = createFileRoute('/schools-community-roofing')({
  head: () => servicePageHead(data),
  component: SchoolsCommunityRoofing,
});

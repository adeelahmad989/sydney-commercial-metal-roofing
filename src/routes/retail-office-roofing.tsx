import { createFileRoute } from '@tanstack/react-router';
import { ServicePage, servicePageHead, type ServicePageData } from '@/templates/ServicePage';
import { img } from '@/config/images';

const data: ServicePageData = {
  path: "/retail-office-roofing",
  seoTitle: "Retail & Office Roofing Sydney | Low-Disruption Re-Roofs",
  description: "Metal roofing for shops, offices and mixed-use buildings across Sydney. Fit-out protection, tenant notices and staged work planned around trading hours.",
  eyebrow: "Retail and Office",
  h1: "Metal Roofing for Shops, Offices and Mixed-Use Buildings",
  intro: "A shop or office roof is replaced while the business below keeps operating. We plan fit-out protection, tenant notices and staging so trading interruptions are the exception, not the default.",
  image: img.officeFacade,
  imageAlt: "Two-storey retail and office building with a metal roof and rooftop plant, illustrative image",
  imageSide: "right",
  whoFor: {
    heading: 'Who this is for',
    intro:
      'Retail and office roofing projects typically involve:',
    items: [
      'Owners of retail strips, neighbourhood centres and standalone shops',
      'Office building owners and commercial property managers',
      'Mixed-use buildings with ground-floor tenancies and residences above',
      'Franchisors and franchisees coordinating re-roofs around trading',
    ],
  },
  involves: {
    heading: 'What the work involves',
    intro:
      'Roofing over trading businesses adds protection, communication and timing to the standard re-roof scope.',
    items: [
      {
        title: 'Fit-out protection',
        body: 'Ceilings, stock, fittings and plant are protected before roof removal starts, with measures matched to what is below each work area.',
      },
      {
        title: 'Tenant notices',
        body: 'Written notices are prepared for each stage so tenants know what will happen, when, and what noise to expect.',
      },
      {
        title: 'Access planning',
        body: 'Crane, scaffold and delivery access is planned around customer parking, loading zones and pedestrian traffic.',
      },
      {
        title: 'Rooftop plant and penetrations',
        body: 'Air conditioning, exhaust and service penetrations are disconnected and reconnected in sequence with the new roof.',
      },
      {
        title: 'Staged work planning',
        body: 'Roof sections are replaced in an order that keeps every tenancy weathertight and trading wherever practical.',
      },
      {
        title: 'Documented handover',
        body: 'Completion is documented with photographs and handover records for owners and property managers.',
      },
    ],
  },
  signs: {
    heading: 'Signs a retail or office roof needs work',
    intro:
      'Roof problems in trading premises often show up indoors before anyone looks up:',
    items: [
      'Water stains on ceiling tiles or stockroom walls after rain',
      'Tenants reporting drips, draughts or rattling sheets during wind',
      'Air conditioning struggling as insulation saturates and fails',
      'Visible rust stains on gutters, downpipes or parapet flashings',
      'Complaints about roof noise that point to loose or failed fixings',
    ],
  },
  price: {
    heading: 'What changes the price',
    intro:
      'Retail and office re-roofs are priced from the roof walk. The factors that most often move the number:',
    items: [
      'Roof area and pitch',
      'Profile and coating selected',
      'Access and height, including crane reach over trading areas',
      'Scaffold and crane requirements around live trading',
      'Working hours, including any constraints in tenancy agreements',
      'Tenant and occupant considerations during staging',
      'Extent of existing roof removal and disposal',
    ],
  },
  process: {
    heading: 'How a retail or office re-roof runs',
    intro:
      'The same three-stage structure, tuned for trading premises.',
    steps: [
      {
        title: 'Roof walk',
        body: 'We inspect with you or your property manager, mapping access, plant, tenancies and constraints.',
      },
      {
        title: 'Written scope and staging plan for approval',
        body: 'Written scope, staging plan and price, including tenant notice content for each stage.',
      },
      {
        title: 'Installation and handover with documents',
        body: 'Staged installation around trading hours, documented at handover.',
      },
    ],
  },
  considerations: {
    heading: 'Occupants and approvals',
    body: [
      'Every stage of a retail or office re-roof is planned from the tenancy schedule upwards: who occupies each area, when they trade, and what they will notice. Noisy stages are scheduled for the windows identified at the roof walk.',
      'Where a tenancy agreement restricts noisy work to particular hours, those restrictions are built into the staging plan before approval rather than discovered after it.',
      'Whether work can occur out of hours, and what that would mean for cost and approvals, is confirmed with you during scoping. Out-of-hours arrangements for your building are set out in the written scope.',
    ],
  },
  faqs: [
    {
      question: 'Can shops keep trading during a re-roof?',
      answer:
        'That is the objective of the staging plan. Roof sections are replaced in a sequence that keeps each tenancy weathertight, and noisy stages are scheduled around trading hours. Any stage that would genuinely affect trading is identified and agreed before you approve the scope.',
    },
    {
      question: 'What happens to air conditioning and other rooftop plant?',
      answer:
        'Rooftop plant and its penetrations are disconnected and reconnected in sequence with the new roof. Plant locations, access and any service-provider coordination are mapped during the roof walk and reflected in the staging plan.',
    },
    {
      question: 'Can work happen outside trading hours?',
      answer:
        'Whether out-of-hours work suits your building, and how it affects the scope, is assessed during scoping. Any out-of-hours arrangements for your project are confirmed in the written scope before approval.',
    },
  ],
  relatedLink: { label: 'Assess the roof first with a condition report.', to: '/commercial-roof-inspection' as const },
};

function RetailOfficeRoofing() {
  return <ServicePage {...data} />;
}

export const Route = createFileRoute('/retail-office-roofing')({
  head: () => servicePageHead(data),
  component: RetailOfficeRoofing,
});

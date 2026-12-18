/**
 * Central configuration for Sydney Commercial Metal Roofing.
 * Update values here when business details are confirmed.
 * Unavailable contact details remain null and are hidden from the interface.
 */

export const site = {
  brand: 'Sydney Commercial Metal Roofing',
  legalCompany: 'Primeline Roofing Pty Limited',
  abn: '21 690 893 022',
  licence: 'NSW Contractor Licence 490166C',
  liability: '$20 million public liability',
  experienceStatement: '3,500+ roofs installed by our team members.',
  domain: 'https://sydneycommercialmetalroofing.com.au',
  serviceArea: 'Sydney, New South Wales, Australia',

  // Awaiting confirmation. Hidden from the interface while null.
  phone: null as string | null,
  email: null as string | null,
  logo: null as string | null,

  // Footer legal statement, subject to final business-name confirmation.
  footerLegal:
    'Sydney Commercial Metal Roofing is a business name of Primeline Roofing Pty Limited (ABN 21 690 893 022). NSW Contractor Licence 490166C.',
};

/** Verified credentials strip content. */
export const credentials = [
  { label: 'NSW Contractor Licence', value: '490166C' },
  { label: 'Public liability', value: '$20 million' },
  { label: 'Experience', value: '3,500+ roofs installed by our team members.' },
];

/**
 * Approved GoHighLevel enquiry destination. Planner integration remains pending.
 */
export const ghl = {
  enquiryFormUrl: 'https://go.primelineroofing.com.au/widget/form/GYJA2vBzAXQyDAMHdgBJ',
  bookingCalendarUrl: null as string | null,
  enquiryFormId: 'GYJA2vBzAXQyDAMHdgBJ',
  leadMagnetFormId: null as string | null,
};

/** Analytics integration placeholders. Do not activate until approved. */
export const analytics = {
  gtmId: null as string | null,
  ga4Id: null as string | null,
};

/** Website-specific footer credits. */
export const footerCredits = {
  copyright: '© 2026 Vigs IP Pty Ltd',
  marketing: {
    label: 'digitalgracemarketing.com.au',
    url: 'https://www.digitalgracemarketing.com.au/' as string | null,
  },
};

/** Genuine process videos. Components stay hidden until real footage is supplied. */
export const videos = {
  roofWalk: { title: 'What happens on a commercial roof walk', src: null as string | null },
  profiles: { title: 'KLIP-LOK vs SPANDEK vs TRIMDEK', src: null as string | null },
  weathertight: { title: 'Keeping a strata building weathertight during a re-roof', src: null as string | null },
  shopOffice: { title: 'Re-roofing a shop or office without closing it', src: null as string | null },
};

/** Projects page stays unpublished until two genuine approved projects are supplied. */
export const projectsPublished = false;

/**
 * Internal development checklist. Never rendered in the public interface.
 * Track outstanding business confirmations here.
 */
export const devChecklist = [
  { item: 'Domain ownership', confirmed: false },
  { item: 'Registered business name', confirmed: false },
  { item: 'Brand phone', confirmed: false },
  { item: 'Brand email', confirmed: false },
  { item: 'Brand logo', confirmed: false },
  { item: 'Approved hero photography', confirmed: false },
  { item: 'Two genuine projects', confirmed: false },
  { item: 'Commercial replacement scope', confirmed: false },
  { item: 'Roof walk pricing', confirmed: false },
  { item: 'Written scope turnaround', confirmed: false },
  { item: 'Retail out-of-hours work', confirmed: false },
  { item: 'Repair response time', confirmed: false },
  { item: 'Working With Children Checks', confirmed: false },
  { item: 'Department of Education prequalification', confirmed: false },
  { item: 'Home Building Compensation Fund arrangements', confirmed: false },
  { item: 'Inspection price and report format', confirmed: false },
  { item: 'Additional warranties and credentials', confirmed: false },
  { item: 'GHL integration details', confirmed: false },
  { item: 'Approved footer credits', confirmed: false },
  { item: 'Primeline footer link approval', confirmed: false },
  { item: "Neal's tracking approval", confirmed: false },
  { item: 'HARD LOCK list', confirmed: false },
];

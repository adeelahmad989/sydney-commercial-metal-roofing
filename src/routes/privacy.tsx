import { createFileRoute } from '@tanstack/react-router';
import { seoHead, roofContractorSchema, breadcrumbSchema } from '@/lib/seo';
import { site } from '@/config/site';

const crumb = [{ name: 'Home', to: '/' as const }, { name: 'Privacy Policy', path: '/privacy' }];

const sections = [
  {
    heading: 'Who we are',
    body: `Sydney Commercial Metal Roofing is a business name of Primeline Roofing Pty Limited (ABN ${site.abn}). This policy explains how we handle personal information in connection with this website, consistent with the Australian Privacy Principles in the Privacy Act 1988 (Cth).`,
  },
  {
    heading: 'What we collect',
    body: 'When you submit an enquiry or booking request, we collect the details you provide, typically your name, role, email address, phone number and information about your building. We do not collect payment information through this website.',
  },
  {
    heading: 'How we use it',
    body: 'We use your details to respond to your enquiry, prepare scopes and reports you have requested, and communicate with you about your project. We do not sell your personal information, and we do not use it for purposes unrelated to our roofing services without your consent.',
  },
  {
    heading: 'Disclosure',
    body: 'We disclose personal information only to the extent needed to provide our services, including to contractors and consultants working on your project, and where required by law. Our website and marketing tools may be operated by service providers on our behalf.',
  },
  {
    heading: 'Website data',
    body: 'This website may use analytics tools to understand how visitors use the site. Analytics data is used in aggregate and is not used to identify individual visitors. No enquiry details are stored by the website itself; enquiries are handled through our business systems.',
  },
  {
    heading: 'Access and correction',
    body: 'You may request access to the personal information we hold about you, or ask us to correct it, by contacting us using the details on this website. We will respond within a reasonable time.',
  },
  {
    heading: 'Contact',
    body: 'Questions about this policy or your personal information can be directed to us using the contact details published on this website.',
  },
];

function Privacy() {
  return (
    <>
      <section className="bg-brand-off border-b border-brand-border">
        <div className="container-site px-site py-12 sm:py-16 md:py-20 lg:py-28">
          <p className="eyebrow-orange">Legal</p>
          <h1 className="mt-3 h1-internal-fluid font-bold text-brand-black">Privacy Policy</h1>
          <p className="mt-6 body-fluid text-brand-grey max-w-2xl">
            How we handle personal information collected through this website.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 lg:py-28">
        <div className="container-site px-site">
          <div className="max-w-3xl space-y-12">
            {sections.map((section) => (
              <article key={section.heading}>
                <h2 className="text-[26px] font-bold">{section.heading}</h2>
                <p className="mt-4 body-fluid text-brand-grey">{section.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export const Route = createFileRoute('/privacy')({
  head: () =>
    seoHead({
      title: "Privacy Policy | Sydney Commercial Metal Roofing",
      description: "How Sydney Commercial Metal Roofing collects, uses and protects personal information submitted through this website, under the Australian Privacy Principles.",
      path: "/privacy",
      jsonLd: [roofContractorSchema(), breadcrumbSchema(crumb)],
    }),
  component: Privacy,
});

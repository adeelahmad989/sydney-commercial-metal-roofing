import { createFileRoute } from '@tanstack/react-router';
import { seoHead, roofContractorSchema, breadcrumbSchema } from '@/lib/seo';
import { site } from '@/config/site';

const crumb = [{ name: 'Home', to: '/' as const }, { name: 'Terms of Use', path: '/terms' }];

const sections = [
  {
    heading: 'Use of this website',
    body: 'This website is operated by Sydney Commercial Metal Roofing, a business name of Primeline Roofing Pty Limited (ABN ' + site.abn + '). By using this website you accept these terms. If you do not accept them, please do not use the site.',
  },
  {
    heading: 'Information only, not advice',
    body: 'Content on this website is general information about our commercial roofing services. It is not building, legal, financial or strata advice, and it is not a recommendation for any particular building. Roofing decisions for your building should be based on a physical inspection and written scope, not on website content.',
  },
  {
    heading: 'No published pricing',
    body: 'We do not publish prices on this website. Any price discussed with you follows a roof walk and is documented in a written scope. Information on this site does not constitute an offer.',
  },
  {
    heading: 'Intellectual property',
    body: 'The content, design and wording of this website are protected. You may view and print pages for your own project use. You may not reproduce or republish website content without written permission. Product names, including Lysaght KLIP-LOK, SPANDEK and TRIMDEK, are the trademarks of their respective owners.',
  },
  {
    heading: 'Photography',
    body: 'Photographs used on this website during development are licensed placeholder images, clearly identified as such. They do not depict projects completed by Sydney Commercial Metal Roofing and must not be relied on as examples of our work.',
  },
  {
    heading: 'Links',
    body: 'Links to external websites are provided for convenience. We do not control and are not responsible for the content of external sites.',
  },
  {
    heading: 'Liability',
    body: 'To the extent permitted by law, we exclude liability for loss or damage arising from use of this website, including reliance on website content. Nothing in these terms excludes rights you hold under the Australian Consumer Law.',
  },
  {
    heading: 'Governing law',
    body: 'These terms are governed by the laws of New South Wales, Australia.',
  },
];

function Terms() {
  return (
    <>
      <section className="bg-brand-off border-b border-brand-border">
        <div className="container-site px-site py-12 sm:py-16 md:py-20 lg:py-28">
          <p className="eyebrow-orange">Legal</p>
          <h1 className="mt-3 h1-internal-fluid font-bold text-brand-black">Terms of Use</h1>
          <p className="mt-6 body-fluid text-brand-grey max-w-2xl">
            The terms that apply when you use this website.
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

export const Route = createFileRoute('/terms')({
  head: () =>
    seoHead({
      title: "Terms of Use | Sydney Commercial Metal Roofing",
      description: "Terms of use for the Sydney Commercial Metal Roofing website: permitted use, no published pricing, intellectual property and governing law.",
      path: "/terms",
      jsonLd: [roofContractorSchema(), breadcrumbSchema(crumb)],
    }),
  component: Terms,
});

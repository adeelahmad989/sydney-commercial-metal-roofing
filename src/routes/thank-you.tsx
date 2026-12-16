import { createFileRoute, Link } from '@tanstack/react-router';
import { seoHead } from '@/lib/seo';

/**
 * Thank-you page. Excluded from sitemap, navigation and indexing. Reached only
 * after a genuine future form submission via the GHL integration.
 */
function ThankYou() {
  return (
    <>
      <section className="bg-brand-off min-h-[60vh]">
        <div className="container-site px-site py-20 lg:py-28">
          <div className="max-w-2xl">
            <span className="block h-3 w-16 bg-brand-orange" aria-hidden="true" />
            <h1 className="mt-6 h1-internal-fluid font-bold text-brand-black">
              Thank you
            </h1>
            <p className="mt-6 body-fluid text-brand-grey">
              Your request has been received. We will be in touch to confirm a time. If your
              building has an urgent issue, call us and we will tell you honestly when we can
              attend.
            </p>
            <Link to="/" className="btn-secondary mt-8">
              Return to the homepage
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export const Route = createFileRoute('/thank-you')({
  head: () =>
    seoHead({
      title: "Thank You",
      description: "Thank you for your enquiry. Sydney Commercial Metal Roofing will be in touch.",
      path: "/thank-you",
      robots: "noindex, nofollow",
    }),
  component: ThankYou,
});

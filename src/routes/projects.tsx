import { createFileRoute, Link } from '@tanstack/react-router';
import { seoHead, breadcrumbSchema } from '@/lib/seo';
import { projectsPublished } from '@/config/site';

const crumb = [{ name: 'Home', to: '/' as const }, { name: 'Projects', path: '/projects' }];

/**
 * This page stays unpublished (noindex, excluded from navigation and sitemap)
 * until two genuine approved projects are supplied. It must never be populated
 * with fictional projects.
 */
function Projects() {
  return (
    <>
      <section className="bg-brand-off border-b border-brand-border">
        <div className="container-site px-site py-12 sm:py-16 md:py-20 lg:py-28">
          <p className="eyebrow-orange">Projects</p>
          <h1 className="mt-3 h1-internal-fluid font-bold text-brand-black max-w-3xl">
            Commercial Metal Roofing Projects
          </h1>
          {projectsPublished ? null : (
            <p className="mt-6 body-fluid text-brand-grey max-w-2xl">
              Project documentation is being prepared. We publish only genuine, verified project
              records with photographs of our own work, so this section remains offline until
              approved content is available.
            </p>
          )}
          <Link to="/roof-walk" className="btn-primary mt-8">
            Book a Roof Walk
          </Link>
        </div>
      </section>
    </>
  );
}

export const Route = createFileRoute('/projects')({
  head: () =>
    seoHead({
      title: "Projects",
      description: "Commercial metal roofing project documentation. This page is pending approved project content.",
      path: "/projects",
      robots: "noindex, nofollow",
      jsonLd: breadcrumbSchema(crumb),
    }),
  component: Projects,
});

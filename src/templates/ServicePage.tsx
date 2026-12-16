import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { seoHead, roofContractorSchema, breadcrumbSchema } from '@/lib/seo';
import type { AppPath, Crumb } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { CredentialsStrip, CtaSection } from '@/components/SharedSections';
import { FaqAccordion } from '@/components/FaqAccordion';
import { site } from '@/config/site';

export interface ServicePageData {
  path: string;
  seoTitle: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  image: (w: number) => string;
  imageAlt: string;
  imageSide?: 'right' | 'left' | 'top' | undefined;
  whoFor: { heading: string; intro: string; items: string[] };
  involves: { heading: string; intro: string; items: { title: string; body: string }[] };
  signs: { heading: string; intro: string; items: string[] };
  price: { heading: string; intro: string; items: string[] };
  process: { heading: string; intro: string; steps: { title: string; body: string }[] };
  considerations: { heading: string; body: string[] };
  faqs: { question: string; answer: string }[];
  relatedLink: { label: string; to: AppPath };
  children?: ReactNode;
}

const crumb = (name: string, path: string): Crumb[] => [{ name: 'Home', to: '/' }, { name, path }];

export function servicePageHead(data: ServicePageData) {
  return seoHead({
    title: data.seoTitle,
    description: data.description,
    path: data.path,
    image: data.image(1400),
    jsonLd: [
          roofContractorSchema(),
          breadcrumbSchema(crumb(data.eyebrow, data.path)),
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            '@id': `${site.domain}${data.path}#service`,
            name: data.h1,
            provider: { '@id': `${site.domain}/#organisation` },
            areaServed: 'Sydney, New South Wales, Australia',
            url: `${site.domain}${data.path}`,
          },
        ],
  });
}

export function ServicePage(data: ServicePageData) {
  return (
    <>
      <PageHero
        eyebrow={data.eyebrow}
        title={data.h1}
        intro={data.intro}
        image={data.image}
        imageAlt={data.imageAlt}
        breadcrumbs={crumb(data.eyebrow, data.path)}
        imageSide={data.imageSide}
      >
        <Link to="/roof-walk" className="btn-primary">
          Book a Roof Walk
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </PageHero>

      {/* Who the service is for */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-28">
        <div className="container-site px-site">
          <div className="grid lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <h2 className="h2-fluid font-bold text-brand-black max-w-md">
              {data.whoFor.heading}
            </h2>
            <div>
              <p className="body-fluid text-brand-grey">{data.whoFor.intro}</p>
              <ul className="mt-8 divide-y divide-brand-border border-y border-brand-border">
                {data.whoFor.items.map((item) => (
                  <li key={item} className="flex gap-4 py-4">
                    <span className="mt-2 block h-2 w-2 shrink-0 bg-brand-orange" aria-hidden="true" />
                    <span className="text-[17px] leading-snug font-bold">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What the service involves */}
      <section className="bg-brand-black text-white">
        <div className="container-site px-site py-12 sm:py-16 md:py-20 lg:py-28">
          <h2 className="h2-fluid font-bold max-w-xl">{data.involves.heading}</h2>
          <p className="mt-5 body-fluid text-white/75 max-w-2xl">{data.involves.intro}</p>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {data.involves.items.map((item, i) => (
              <div key={item.title} className="border-t border-white/25 pt-6">
                <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-brand-orange">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-3 text-[20px] font-bold leading-snug">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/70">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Signs + price: split editorial */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-28">
        <div className="container-site px-site">
          <div className="grid lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="eyebrow-orange">Warning signs</p>
              <h2 className="mt-3 h2-fluid font-bold text-brand-black max-w-md">
                {data.signs.heading}
              </h2>
              <p className="mt-5 body-fluid text-brand-grey">{data.signs.intro}</p>
              <ul className="mt-8 divide-y divide-brand-border border-y border-brand-border">
                {data.signs.items.map((item) => (
                  <li key={item} className="py-4 text-[17px] leading-snug border-b border-brand-border">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-12 lg:mt-0">
              <p className="eyebrow-orange">Cost factors</p>
              <h2 className="mt-3 h2-fluid font-bold text-brand-black max-w-md">
                {data.price.heading}
              </h2>
              <p className="mt-5 body-fluid text-brand-grey">{data.price.intro}</p>
              <ul className="mt-8 divide-y divide-brand-border border-y border-brand-border">
                {data.price.items.map((item) => (
                  <li key={item} className="py-4 text-[17px] leading-snug border-b border-brand-border">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Three-step process */}
      <section className="bg-brand-off border-y border-brand-border">
        <div className="container-site px-site py-12 sm:py-16 md:py-20 lg:py-28">
          <h2 className="h2-fluid font-bold text-brand-black max-w-xl">{data.process.heading}</h2>
          <p className="mt-5 body-fluid text-brand-grey max-w-2xl">{data.process.intro}</p>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {data.process.steps.map((step, i) => (
              <div key={step.title} className="border-t-2 border-brand-black pt-6">
                <p className="text-[56px] font-bold leading-none text-brand-orange sm:text-[72px]">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-5 text-[21px] font-bold leading-snug">{step.title}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-brand-grey">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Occupant and approval considerations */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-28">
        <div className="container-site px-site">
          <div className="max-w-3xl">
            <p className="eyebrow">Occupants and approvals</p>
            <h2 className="mt-3 h2-fluid font-bold text-brand-black">
              {data.considerations.heading}
            </h2>
            <div className="mt-6 space-y-5">
              {data.considerations.body.map((para) => (
                <p key={para.slice(0, 40)} className="body-fluid text-brand-grey">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CredentialsStrip />

      {/* FAQs */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-28">
        <div className="container-site px-site">
          <div className="grid lg:grid-cols-[1fr_1.5fr] lg:gap-16">
            <div>
              <p className="eyebrow">Questions</p>
              <h2 className="mt-3 h2-fluid font-bold text-brand-black max-w-sm">
                Useful questions
              </h2>
              <p className="mt-5 body-fluid text-brand-grey max-w-xs">
                More questions answered on the{' '}
                <Link to="/faq" className="font-bold text-brand-orange underline underline-offset-4">
                  FAQ page
                </Link>
                .
              </p>
            </div>
            <div className="mt-8 lg:mt-0">
              <FaqAccordion items={data.faqs} />
            </div>
          </div>
        </div>
      </section>

      {/* Related offer */}
      <section className="bg-brand-off border-t border-brand-border">
        <div className="container-site px-site py-10">
          <Link
            to={data.relatedLink.to}
            className="group flex flex-wrap items-center justify-between gap-4"
          >
            <span className="text-[19px] font-bold sm:text-[22px]">
              Related: {data.relatedLink.label}
            </span>
            <span className="inline-flex items-center gap-2 text-[15px] font-bold text-brand-orange">
              Read next
              <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>

      <CtaSection />
    </>
  );
}

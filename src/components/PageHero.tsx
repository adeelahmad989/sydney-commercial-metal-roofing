import type { ReactNode } from 'react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import type { Crumb } from '@/lib/seo';
import { srcSet } from '@/config/images';
import { useReveal } from '@/hooks/useReveal';

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  intro: string;
  image: (w: number) => string;
  imageAlt: string;
  breadcrumbs: Crumb[];
  /** Splits: hero art direction. 'right' image right, 'left' image left, 'top' full-width image below text. */
  imageSide?: 'right' | 'left' | 'top' | undefined;
  children?: ReactNode;
}

/**
 * Editorial internal-page hero. Varies composition via imageSide so pages
 * don't look identical while sharing typography and structure.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  breadcrumbs,
  imageSide = 'right',
  children,
}: PageHeroProps) {
  const revealRef = useReveal();
  const imageEl = (
    <figure
      className="relative min-h-[280px] overflow-hidden bg-brand-off lg:min-h-[480px] reveal-img"
      ref={revealRef}
    >
      <img
        src={image(1400)}
        srcSet={srcSet(image)}
        sizes="(max-width: 1024px) 100vw, 55vw"
        alt={imageAlt}
        width={1400}
        height={933}
        fetchPriority={imageSide === 'top' ? 'high' : 'auto'}
        className={`absolute inset-0 h-full w-full object-cover ${
          imageSide === 'top' ? '' : 'lg:absolute'
        }`}
      />
    </figure>
  );

  const textEl = (
    <div className={`py-10 lg:py-16 ${imageSide === 'left' ? 'lg:order-first' : ''}`}>
      <div className="max-w-[640px]">
        <Breadcrumbs items={breadcrumbs} />
        {eyebrow && <p className="eyebrow-orange animate-fade-up" style={{ '--reveal-delay': '0ms' } as React.CSSProperties}>{eyebrow}</p>}
        <h1
          className="mt-3 h1-internal-fluid font-bold text-brand-black animate-fade-up"
          style={{ '--reveal-delay': '90ms' } as React.CSSProperties}
        >
          {title}
        </h1>
        <p
          className="mt-6 body-fluid text-brand-grey animate-fade-up"
          style={{ '--reveal-delay': '180ms' } as React.CSSProperties}
        >
          {intro}
        </p>
        {children && (
          <div
            className="mt-8 animate-fade-up"
            style={{ '--reveal-delay': '270ms' } as React.CSSProperties}
          >
            {children}
          </div>
        )}
      </div>
    </div>
  );

  if (imageSide === 'top') {
    return (
      <header className="border-b border-brand-border bg-white">
        <div className="container-site px-site">{textEl}</div>
        <div className="container-site">{imageEl}</div>
      </header>
    );
  }

  return (
    <header className="border-b border-brand-border bg-white">
      <div className="container-site px-site">
        <div className="grid lg:grid-cols-[45fr_55fr] lg:gap-16">
          {textEl}
          <div className={`relative ${imageSide === 'left' ? 'lg:order-last' : ''} -mx-5 sm:-mx-8 md:-mx-10 lg:mx-0 lg:my-8`}>
            {imageEl}
          </div>
        </div>
      </div>
    </header>
  );
}

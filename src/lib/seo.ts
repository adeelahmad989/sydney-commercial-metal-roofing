import type { FileRouteTypes } from '@/routeTree.gen';
import { site } from '@/config/site';

const SHARE_IMAGE = `${site.domain}/__l5e/assets-v1/14b42985-4359-4045-b91e-955707460973/sydney-roof-sharing.jpg`;

/** Any in-app path that has a route file. */
export type AppPath = FileRouteTypes['to'];

/** Breadcrumb item: `to` links in the UI, `path` feeds the JSON-LD. */
export interface Crumb {
  name: string;
  to?: AppPath | undefined;
  path?: string | undefined;
}

interface SeoProps {
  title: string;
  description: string;
  path: string;
  /** 'noindex, nofollow' for unpublished or preview-protected pages. */
  robots?: string;
  /** Absolute URL of the page's hero image, used for share cards. */
  image?: string;
  /** JSON-LD object or array of objects. */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

/** Route head(): title, description, robots, canonical, share tags and JSON-LD. */
export function seoHead({ title, description, path, robots = 'index, follow', jsonLd }: SeoProps) {
  const canonical = path === '/' ? site.domain + '/' : `${site.domain}${path}`;
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { name: 'robots', content: robots },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: canonical },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: site.brand },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { property: 'og:image', content: SHARE_IMAGE },
      { name: 'twitter:image', content: SHARE_IMAGE },
    ],
    links: [{ rel: 'canonical', href: canonical }],
    scripts: jsonLd
      ? [
          {
            type: 'application/ld+json',
            children: JSON.stringify(Array.isArray(jsonLd) ? jsonLd : [jsonLd]),
          },
        ]
      : [],
  };
}

/** Consistent RoofingContractor entity used across the site. */
export function roofContractorSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'RoofingContractor',
    '@id': `${site.domain}/#organisation`,
    name: site.brand,
    legalName: site.legalCompany,
    url: site.domain,
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Sydney, New South Wales, Australia',
    },
    identifier: [
      { '@type': 'PropertyValue', name: 'ABN', value: site.abn },
      { '@type': 'PropertyValue', name: 'NSW Contractor Licence', value: '490166C' },
    ],
    ...(site.phone ? { telephone: site.phone } : {}),
    ...(site.email ? { email: site.email } : {}),
  };
}

export function breadcrumbSchema(items: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: !item.path || item.path === '/' ? `${site.domain}/` : `${site.domain}${item.path}`,
    })),
  };
}

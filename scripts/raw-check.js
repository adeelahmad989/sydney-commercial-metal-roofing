/**
 * Raw-check: verifies the production architecture against a deployed origin.
 * Usage: node scripts/raw-check.js https://sydneycommercialmetalroofing.com.au
 *
 * This is a client-side SPA build, so raw-HTML checks are meaningful only once
 * the site is deployed with genuine static pre-rendering or SSR (the production
 * requirement). Run against the deployed origin after that step.
 */
const PUBLISHED_ROUTES = [
  '/',
  '/commercial-roof-replacement',
  '/strata-roofing',
  '/retail-office-roofing',
  '/schools-community-roofing',
  '/commercial-roof-repairs',
  '/commercial-roof-inspection',
  '/metal-roof-profiles',
  '/how-a-job-runs',
  '/commercial-roof-cost',
  '/areas',
  '/areas/inner-sydney',
  '/areas/north-shore',
  '/areas/eastern-suburbs',
  '/areas/parramatta-hills',
  '/about',
  '/faq',
  '/roof-walk',
  '/strata-roof-planner',
  '/privacy',
  '/terms',
];

const results = [];
let failures = 0;

function record(check, ok, detail) {
  results.push({ check, ok, detail });
  if (!ok) failures += 1;
}

async function checkRoute(origin, route) {
  const url = new URL(route, origin).href;
  let res;
  try {
    res = await fetch(url, { redirect: 'follow' });
  } catch (err) {
    record(`GET ${route}`, false, `fetch failed: ${err.message}`);
    return;
  }
  record(`GET ${route}`, res.ok, `HTTP ${res.status}`);

  const html = await res.text();

  const title = html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1]?.trim();
  if (route === '/') {
    record(`${route} title`, !!title, title ?? 'missing');
  } else {
    record(`${route} title length < 60`, !!title && title.length < 60, `len ${title?.length ?? 0}: "${title}"`);
  }

  const h1Count = (html.match(/<h1[\s>]/gi) ?? []).length;
  record(`${route} exactly one H1`, h1Count === 1, `${h1Count} found`);

  const robotsMetas = (html.match(/<meta[^>]+name=["']robots["'][^>]*>/gi) ?? []).length;
  record(`${route} exactly one robots meta`, robotsMetas === 1, `${robotsMetas} found`);

  const canonical = html.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i)?.[1];
  const expectedCanonical = route === '/' ? `${origin}/` : `${origin}${route}`;
  record(`${route} canonical`, canonical === expectedCanonical, canonical ?? 'missing');

  const bodySample = html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, ' ').trim();
  record(`${route} raw HTML body content`, bodySample.length > 200, `${bodySample.length} chars of text`);

  const jsonLdCount = (html.match(/application\/ld\+json/gi) ?? []).length;
  record(`${route} JSON-LD present`, jsonLdCount > 0, `${jsonLdCount} blocks`);

  const internalLinks = html.match(/href=["'](?:\/[^"']*)["']/gi) ?? [];
  record(`${route} internal links`, internalLinks.length > 0, `${internalLinks.length} links`);

  const imgNoDims = (html.match(/<img(?![^>]*width=)[^>]*>/gi) ?? []).length;
  record(`${route} images have width`, imgNoDims === 0, `${imgNoDims} missing width`);
}

async function check404(origin) {
  const bogus = `${origin}/this-route-does-not-exist-${Date.now()}`;
  const res = await fetch(bogus);
  record('404 behaviour', res.status === 404, `HTTP ${res.status} for nonexistent route`);
  if (res.status === 404) {
    const html = await res.text();
    record('404 page has content', /404|not found/i.test(html), '404 copy present');
  }
}

async function main() {
  const origin = process.argv[2];
  if (!origin) {
    console.error('Usage: node scripts/raw-check.js <origin>');
    console.error('Example: node scripts/raw-check.js https://sydneycommercialmetalroofing.com.au');
    process.exit(1);
  }

  console.log(`Raw-check against ${origin}\n`);
  for (const route of PUBLISHED_ROUTES) {
    await checkRoute(origin, route);
  }
  await check404(origin);

  for (const r of results) {
    console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.check}${r.detail ? ` (${r.detail})` : ''}`);
  }

  console.log(`\n${results.length - failures}/${results.length} checks passed.`);
  process.exit(failures > 0 ? 1 : 0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

import {useEffect} from 'react';
import {useLocation} from 'react-router-dom';

interface PageHeadProps {
  title: string;
  description: string;
  schemaType?: 'Organization' | 'Service' | 'AboutPage' | 'ContactPage' | 'WebPage';
  serviceName?: string;
}

const SITE_ORIGIN = 'https://noveratax.com';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function PageHead({
  title,
  description,
  schemaType = 'WebPage',
  serviceName,
}: PageHeadProps) {
  const {pathname} = useLocation();

  useEffect(() => {
    const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const canonicalUrl = `${SITE_ORIGIN}${cleanPath}`;
    const fullTitle = title.includes('Novera Tax') ? title : `${title} | Novera Tax`;

    document.title = fullTitle;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', 'Novera Tax');
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const ldJsonId = 'novera-structured-data';
    let scriptEl = document.getElementById(ldJsonId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = ldJsonId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const baseOrg = {
      '@type': 'AccountingService',
      name: 'Novera Tax',
      legalName: 'Yasir Riaz CPA LLC',
      url: SITE_ORIGIN,
    };

    const payload =
      schemaType === 'Service' && serviceName
        ? {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: serviceName,
            description,
            provider: baseOrg,
            url: canonicalUrl,
          }
        : {
            '@context': 'https://schema.org',
            '@type': schemaType,
            name: fullTitle,
            description,
            url: canonicalUrl,
            publisher: baseOrg,
          };

    scriptEl.textContent = JSON.stringify(payload);
  }, [title, description, pathname, schemaType, serviceName]);

  return null;
}

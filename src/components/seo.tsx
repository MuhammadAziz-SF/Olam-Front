import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/language-context';
import pages from '../seo-pages.json';

const origin = 'https://olamklinika.uz';
export function Seo({ title, description, noindex = false }: { title?: string; description?: string; noindex?: boolean }) {
  const location = useLocation();
  const pathname = location.pathname.replace(/\/+$/, '') || '/';
  const { language } = useLanguage();
  const page = (pages as Record<string, Record<string, string[]>>)[pathname];
  const localized = page?.[language];
  const heading = title || localized?.[0] || 'OLAM Klinika';
  const summary = (description || localized?.[1] || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 180);
  const url = origin + pathname + (language === 'uz' ? '?lang=uz' : '');
  return <>
    <title>{heading}</title>
    <meta name="description" content={summary} />
    <meta name="robots" content={noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'} />
    <link rel="canonical" href={url} />
    {!noindex && <><link rel="alternate" hrefLang="ru" href={origin + pathname} /><link rel="alternate" hrefLang="uz" href={origin + pathname + '?lang=uz'} /><link rel="alternate" hrefLang="x-default" href={origin + pathname} /></>}
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="OLAM Klinika" />
    <meta property="og:title" content={heading} />
    <meta property="og:description" content={summary} />
    <meta property="og:url" content={url} />
    <meta property="og:locale" content={language === 'uz' ? 'uz_UZ' : 'ru_UZ'} />
    <meta property="og:image" content={origin + '/olam-favicon.png'} />
    <meta name="twitter:card" content="summary" />
    {!noindex && <script type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', '@type': 'MedicalClinic', '@id': origin + '/#clinic', name: 'OLAM Klinika', url: origin, logo: origin + '/olam-favicon.png' })}</script>}
  </>;
}

export function RouteSeo() {
  const location = useLocation();
  const pathname = location.pathname.replace(/\/+$/, '') || '/';
  if (/^\/(doctors|services)\/[^/]+\/?$/.test(pathname)) return null;
  return <Seo noindex={!(pathname in pages)} />;
}

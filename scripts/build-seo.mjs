import fs from 'node:fs';
import path from 'node:path';
const pages = JSON.parse(fs.readFileSync('src/seo-pages.json', 'utf8'));
const template = fs.readFileSync('dist/index.html', 'utf8').replace(/<title[^>]*>.*?<\/title>/s, '');
const origin = 'https://olamklinika.uz';
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const links = (route) => `<link data-static-seo rel="alternate" hreflang="ru" href="${origin}${route}" /><link data-static-seo rel="alternate" hreflang="uz" href="${origin}${route}?lang=uz" /><link data-static-seo rel="alternate" hreflang="x-default" href="${origin}${route}" />`;
for (const [route, translations] of Object.entries(pages)) {
  for (const language of ['ru', 'uz']) {
    const [title, description] = translations[language];
    const url = origin + route + (language === 'uz' ? '?lang=uz' : '');
    const tags = `<title data-static-seo>${escape(title)}</title>
      <meta data-static-seo name="description" content="${escape(description)}" />
      <meta data-static-seo name="robots" content="index, follow, max-image-preview:large" />
      <link data-static-seo rel="canonical" href="${url}" />${links(route)}
      <meta data-static-seo property="og:type" content="website" />
      <meta data-static-seo property="og:site_name" content="OLAM Klinika" />
      <meta data-static-seo property="og:title" content="${escape(title)}" />
      <meta data-static-seo property="og:description" content="${escape(description)}" />
      <meta data-static-seo property="og:url" content="${url}" />
      <meta data-static-seo property="og:locale" content="${language === 'uz' ? 'uz_UZ' : 'ru_UZ'}" />
      <meta data-static-seo property="og:image" content="${origin}/olam-favicon.png" />
      <meta data-static-seo name="twitter:card" content="summary" />
      <script data-static-seo type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'MedicalClinic', '@id': origin + '/#clinic', name: 'OLAM Klinika', url: origin, logo: origin + '/olam-favicon.png' })}</script>`;
    const directory = path.join('dist', route);
    fs.mkdirSync(directory, { recursive: true });
    fs.writeFileSync(path.join(directory, language === 'uz' ? 'index.uz.html' : 'index.html'), template.replace('lang="ru"', `lang="${language}"`).replace('</head>', tags + '</head>'));
  }
}
fs.writeFileSync('dist/404.html', template.replace('</head>', '<title data-static-seo>Страница не найдена | OLAM</title><meta data-static-seo name="robots" content="noindex, follow" /></head>'));
fs.writeFileSync('dist/detail.html', template.replace('</head>', '<title data-static-seo>OLAM Klinika</title><meta data-static-seo name="robots" content="index, follow, max-image-preview:large" /></head>'));
// Public JSON is required to render doctor/service pages. Private API routes
// remain excluded; authorization is enforced by the API, not robots.txt.
fs.writeFileSync('dist/robots.txt', 'User-agent: *\nAllow: /\nDisallow: /api/\nAllow: /api/doctors\nAllow: /api/services\nAllow: /api/specialties\nAllow: /api/service-categories\nAllow: /api/site-settings\nAllow: /api/faqs\nDisallow: /api/*/admin/\nSitemap: https://olamklinika.uz/sitemap.xml\n');
const urls = Object.keys(pages).flatMap(route => ['ru', 'uz'].map(language => `<url><loc>${origin}${route}${language === 'uz' ? '?lang=uz' : ''}</loc><xhtml:link rel="alternate" hreflang="ru" href="${origin}${route}"/><xhtml:link rel="alternate" hreflang="uz" href="${origin}${route}?lang=uz"/></url>`));
fs.writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>`);
console.log('Generated localized metadata for 10 pages, sitemap, robots.txt and 404.');

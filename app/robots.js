import { SITE_URL } from '../lib/site';

export default function robots() {
  return {
    // Impressum und Datenschutz stehen bewusst NICHT auf Disallow:
    // was per robots.txt gesperrt ist, kann Google nicht crawlen und
    // damit auch das noindex im Seiten-Head nicht lesen.
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}

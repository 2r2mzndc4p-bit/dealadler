import { SITE_URL } from '../lib/site';
import { guides } from '../lib/content';

export default function sitemap() {
  const now = new Date();

  return [
    { url: SITE_URL, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/ratgeber`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    ...guides.map((guide) => ({
      url: `${SITE_URL}/ratgeber/${guide.slug}`,
      lastModified: new Date(guide.updated),
      changeFrequency: 'monthly',
      priority: 0.8,
    })),
    { url: `${SITE_URL}/transparenz`, lastModified: now, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${SITE_URL}/impressum`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${SITE_URL}/datenschutz`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
  ];
}

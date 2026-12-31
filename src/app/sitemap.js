import citiesJson from '@/data/city.json';
import { PATCH_STYLES } from '@/data/patchStyles';

export default function sitemap() {
  const baseUrl = 'https://www.iniziosolutions.com'
  const currentDate = new Date().toISOString()
  const allCities = Object.values(citiesJson[0]).flat();

  const staticPages = [
    { url: `${baseUrl}/`, lastModified: currentDate, priority: 1.0 },
    { url: `${baseUrl}/about-us`, lastModified: currentDate, priority: 0.8 },
    { url: `${baseUrl}/our-team`, lastModified: currentDate, priority: 0.7 },
    { url: `${baseUrl}/services`, lastModified: currentDate, priority: 0.8 },
    { url: `${baseUrl}/services/embroidery-digitizing`, lastModified: currentDate, priority: 0.8 },
    { url: `${baseUrl}/services/vector-art`, lastModified: currentDate, priority: 0.8 },
    { url: `${baseUrl}/services/custom-patches`, lastModified: currentDate, priority: 0.8 },
    { url: `${baseUrl}/services/custom-embroidery`, lastModified: currentDate, priority: 0.8 },
    ...PATCH_STYLES.map(({ slug }) => ({ url: `${baseUrl}/services/custom-patches/${slug}`, lastModified: currentDate, priority: 0.7 })),
    { url: `${baseUrl}/pricing`, lastModified: currentDate, priority: 0.8 },
    { url: `${baseUrl}/subscription`, lastModified: currentDate, priority: 0.8 },
    { url: `${baseUrl}/portfolio`, lastModified: currentDate, priority: 0.8 },
    { url: `${baseUrl}/place-an-order`, lastModified: currentDate, priority: 0.8 },
    { url: `${baseUrl}/t-shirt`, lastModified: currentDate, priority: 0.8 },
    { url: `${baseUrl}/caps`, lastModified: currentDate, priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: currentDate, priority: 0.8 },
  ]

  const cityPages = allCities.map(city => ({
    url: `${baseUrl}/cities/${city.toLowerCase().replace(/\s+/g, '-').replace(/\./g, '')}`,
    lastModified: currentDate,
    priority: 0.8,
  }));

  const blogPosts = [
    'what-is-embroidery-digitizing-beginners-guide',
    'top-5-embroidery-digitizing-mistakes-to-avoid',
    'embroidery-machine-thread-guide',
    'what-is-vector-art-beginners-guide'
  ].map(slug => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: currentDate,
    priority: 0.7,
  }))

  return [...staticPages, ...cityPages, ...blogPosts]
}
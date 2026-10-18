import { MetadataRoute } from 'next';
import { products } from '@/data/products';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://elvantis.company';
  const lastModified = new Date();

  // Static marketing & informational routes
  const staticRoutes: MetadataRoute.Sitemap = [
    '',
    '/products',
    '/football',
    '/badminton',
    '/custom-orders',
    '/wholesale',
    '/quality',
    '/about',
    '/contact',
    '/privacy',
    '/terms',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: route === '' ? 1.0 : route.startsWith('/products') || route === '/football' || route === '/badminton' ? 0.9 : 0.7,
  }));

  // Dynamic product routes
  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${baseUrl}/${product.category}/${product.slug}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  return [...staticRoutes, ...productRoutes];
}

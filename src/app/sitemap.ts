import type { MetadataRoute } from 'next';
import { globalConfig } from '@/config/global';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = globalConfig.site.url;
  return ['/', '/projects/', '/about/'].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));
}

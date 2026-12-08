import type { MetadataRoute } from 'next';
import { globalConfig } from '@/config/global';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${globalConfig.site.url}/sitemap.xml`,
  };
}

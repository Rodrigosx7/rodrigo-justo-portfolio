import type { MetadataRoute } from 'next';
import { projects } from '@/content/site';
import { siteUrl } from '@/lib/site-url';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', ...projects.map((p) => `/projetos/${p.slug}`)];
  return paths.flatMap((path) =>
    (['pt', 'en'] as const).map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      lastModified: new Date(),
      alternates: { languages: { 'pt-BR': `${siteUrl}/pt${path}`, en: `${siteUrl}/en${path}` } },
    })),
  );
}

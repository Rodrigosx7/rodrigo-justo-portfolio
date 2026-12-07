import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { projects } from '@/content/site';
import { tr } from '@/lib/utils';
import CaseStudy from '@/components/case/CaseStudy';

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: tr(project.title, locale),
    description: tr(project.summary, locale),
    alternates: {
      canonical: `/${locale}/projetos/${slug}`,
      languages: { 'pt-BR': `/pt/projetos/${slug}`, en: `/en/projetos/${slug}` },
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const next = projects[(index + 1) % projects.length];

  return <CaseStudy project={projects[index]} next={next} />;
}

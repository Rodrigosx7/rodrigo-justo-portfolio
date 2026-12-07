import { setRequestLocale } from 'next-intl/server';
import Hero from '@/components/sections/Hero';
import Studies from '@/components/sections/Studies';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Contact from '@/components/sections/Contact';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <Skills />
      <Studies />
      <Projects />
      <Contact />
    </>
  );
}

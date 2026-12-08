import type { Metadata } from 'next';
import ProjectsList from '@/components/ProjectsList';
import { projectsConfig } from '@/config/projects';

export const metadata: Metadata = {
  title: projectsConfig.title,
  description: projectsConfig.description,
  alternates: { canonical: '/projects/' },
  openGraph: { url: '/projects/', title: projectsConfig.title, description: projectsConfig.description },
};

export default function ProjectsPage() {
  return (
    <>
      <section className="wrap pb-10 pt-16 md:pt-20">
        <h1 className="text-[2.25rem] leading-tight md:text-[2.75rem]">{projectsConfig.title}</h1>
        <p className="mt-5 max-w-measure text-lg leading-relaxed text-muted">{projectsConfig.description}</p>
      </section>
      <ProjectsList />
    </>
  );
}

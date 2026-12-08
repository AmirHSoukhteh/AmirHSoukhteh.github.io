import Link from 'next/link';
import Section from '@/components/Section';
import ProjectRow from '@/components/ProjectRow';
import ContactList from '@/components/ContactList';
import { homeConfig } from '@/config/home';
import { projectsConfig } from '@/config/projects';
import { aboutConfig } from '@/config/about';
import { globalConfig } from '@/config/global';

const featured = projectsConfig.items.filter((p) => p.featured);

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: globalConfig.site.name,
  jobTitle: globalConfig.site.role,
  url: globalConfig.site.url,
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Shahid Beheshti University', url: 'https://sbu.ac.ir/' },
  sameAs: globalConfig.social.filter((s) => s.url.startsWith('http')).map((s) => s.url),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <section className="wrap pb-16 pt-16 md:pb-24 md:pt-24">
        <p className="text-sm font-semibold text-muted">{homeConfig.role}</p>
        <h1 className="mt-3 text-[2.5rem] leading-[1.1] md:text-5xl">{homeConfig.greeting}</h1>
        <p className="mt-7 max-w-[35rem] font-serif text-[1.35rem] leading-snug md:text-[1.5rem]">
          {homeConfig.description}
        </p>
        <p className="mt-5 max-w-[35rem] text-muted">{homeConfig.secondary}</p>
        <p className="mt-9 flex flex-wrap gap-x-8 gap-y-3">
          <Link href="/projects/" className="link">
            {homeConfig.links.projects}
          </Link>
          <Link href="/about/" className="link">
            {homeConfig.links.about}
          </Link>
        </p>
      </section>

      <Section label={homeConfig.featured.title} id="work">
        <ul>
          {featured.map((project) => (
            <ProjectRow key={project.title} project={project} layout="compact" clamp />
          ))}
        </ul>
        <p className="mt-10">
          <Link href="/projects/" className="link">
            {homeConfig.featured.all} →
          </Link>
        </p>
      </Section>

      <Section label={homeConfig.education.title} id="education">
        <ul className="space-y-6">
          {aboutConfig.academy.items.map((item) => (
            <li key={item.period} className="grid gap-1 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-8">
              <p className="text-muted tabular-nums">{item.period}</p>
              <p>
                <span className="font-serif text-xl">{item.role}</span>
                <span className="block text-muted">{item.company}</span>
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-8">
          <Link href="/about/" className="link">
            {homeConfig.education.more} →
          </Link>
        </p>
      </Section>

      <Section label={aboutConfig.connect.title} id="contact">
        <p className="max-w-measure">{aboutConfig.connect.description}</p>
        <ContactList />
      </Section>
    </>
  );
}

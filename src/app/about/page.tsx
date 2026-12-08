import type { Metadata } from 'next';
import Section from '@/components/Section';
import ContactList from '@/components/ContactList';
import { aboutConfig } from '@/config/about';

export const metadata: Metadata = {
  title: aboutConfig.title,
  description:
    'Data Science student at Shahid Beheshti University with a background in mathematics and a focus on data analytics, machine learning and dashboards.',
  alternates: { canonical: '/about/' },
  openGraph: { url: '/about/', title: aboutConfig.title },
};

export default function AboutPage() {
  const { stats, skills, academy } = aboutConfig;

  return (
    <>
      <section className="wrap pb-14 pt-16 md:pb-16 md:pt-20">
        <h1 className="text-[2.25rem] leading-tight md:text-[2.75rem]">{aboutConfig.title}</h1>
        <p className="mt-7 max-w-[38rem] text-[1.125rem] leading-[1.75]">{aboutConfig.description}</p>
      </section>

      {/* <Section label="At a glance" id="glance">
        <dl className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label}>
              <dd className="font-serif text-[2rem] leading-none tracking-tight tabular-nums">{s.value}</dd>
              <dt className="mt-2 text-sm text-muted">{s.label}</dt>
            </div>
          ))}
        </dl>
      </Section> */}

      <Section label="Skills" id="skills">
        <dl className="space-y-6">
          {(
            [
              ['Tools', skills.tools],
              ['Practice', skills.practice],
            ] as const
          ).map(([label, list]) => (
            <div key={label} className="grid gap-1 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-6">
              <dt className="text-muted">{label}</dt>
              <dd>
                <ul className="flex flex-wrap gap-x-6 gap-y-1">
                  {list.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section label={academy.title} id="education">
        <ol className="space-y-9">
          {academy.items.map((item) => (
            <li key={item.period} className="grid gap-1 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-8">
              <p className="text-muted tabular-nums sm:pt-1">{item.period}</p>
              <div>
                <h3 className="text-xl">{item.role}</h3>
                <p className="mt-0.5">
                  <a href={item.companyUrl} target="_blank" rel="noopener noreferrer" className="link">
                    {item.company}
                  </a>
                </p>
                {item.description && (
                  <p className="mt-3 max-w-measure text-muted">{item.description}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section label={aboutConfig.connect.title} id="contact">
        <p className="max-w-measure">{aboutConfig.connect.description}</p>
        <ContactList />
      </Section>
    </>
  );
}

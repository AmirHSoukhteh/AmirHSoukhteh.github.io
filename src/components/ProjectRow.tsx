import type { Project } from '@/config/projects';

const hostLabel = (href: string) => {
  const host = new URL(href).hostname.replace(/^www\./, '');
  return host === 'github.com' ? 'GitHub' : host;
};

/**
 * Text-only project entry.
 * - "index": tags sit in a left column (Projects page), like a bibliography.
 * - "compact": tags sit beneath the text (used inside a labelled Section on Home).
 */
export default function ProjectRow({
  project,
  layout = 'index',
  clamp = false,
  as: Heading = 'h3',
}: {
  project: Project;
  layout?: 'index' | 'compact';
  clamp?: boolean;
  as?: 'h2' | 'h3';
}) {
  const external = project.href.startsWith('http');
  const index = layout === 'index';

  return (
    <li
      className={`group relative border-t border-rule py-8 first:border-t-0 first:pt-0 ${
        index ? 'grid gap-3 md:grid-cols-[10.5rem_minmax(0,1fr)] md:gap-10' : ''
      }`}
    >
      {index && (
        <p className="order-2 text-sm leading-relaxed text-muted md:order-1 md:pt-[0.55rem]">
          <span className="sr-only">Tools and topics: </span>
          {project.categories.map((c) => (
            <span key={c} className="block md:mb-0.5">
              {c}
            </span>
          ))}
        </p>
      )}

      <div className="order-1 min-w-0 md:order-2">
        <Heading className="text-xl leading-snug md:text-[1.5rem]">
          <a
            href={project.href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="transition-colors duration-200 after:absolute after:inset-0 group-hover:text-accent"
          >
            {project.title}
            <span aria-hidden="true" className="ml-1.5 font-sans text-base text-muted transition-colors group-hover:text-accent">
              ↗
            </span>
            {external && <span className="sr-only"> (opens {hostLabel(project.href)} in a new tab)</span>}
          </a>
        </Heading>

        <p className={`mt-2 max-w-measure leading-relaxed text-muted ${clamp ? 'line-clamp-3' : ''}`}>
          {project.description}
        </p>

        {!index && (
          <p className="mt-3 text-sm text-muted">
            <span className="sr-only">Tools and topics: </span>
            {project.categories.join(' · ')}
          </p>
        )}
      </div>
    </li>
  );
}

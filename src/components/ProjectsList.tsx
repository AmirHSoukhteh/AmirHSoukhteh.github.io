'use client';

import { useMemo, useState } from 'react';
import ProjectRow from './ProjectRow';
import { projectsConfig, filterOrder } from '@/config/projects';

const ALL = 'All';

export default function ProjectsList() {
  const [active, setActive] = useState(ALL);
  const items = projectsConfig.items;

  // Only offer filters that match at least one project.
  const filters = useMemo(() => {
    const used = new Set(items.flatMap((p) => p.categories));
    const known = filterOrder.filter((f) => used.has(f));
    const extra = [...used].filter((f) => !filterOrder.includes(f));
    return [ALL, ...known, ...extra];
  }, [items]);

  const visible = active === ALL ? items : items.filter((p) => p.categories.includes(active));

  return (
    <div className="wrap">
      <div className="border-t border-rule pt-5">
        <div role="group" aria-label="Filter projects" className="-mx-1 flex flex-wrap gap-x-1 gap-y-1 text-[0.95rem]">
          {filters.map((f) => {
            const on = f === active;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={on}
                onClick={() => setActive(f)}
                className={`px-2 py-1.5 transition-colors duration-200 ${
                  on
                    ? 'text-ink underline decoration-accent decoration-1 underline-offset-[7px]'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>
        <p className="mt-3 px-1 text-sm text-muted" role="status" aria-live="polite">
          {active === ALL ? `${items.length} projects` : `${visible.length} of ${items.length} projects · ${active}`}
        </p>
      </div>

      <ul className="mt-6 border-t border-rule pt-8">
        {visible.length > 0 ? (
          visible.map((p) => <ProjectRow key={p.title} project={p} as="h2" />)
        ) : (
          <li className="text-muted">{projectsConfig.noProjects}</li>
        )}
      </ul>
    </div>
  );
}

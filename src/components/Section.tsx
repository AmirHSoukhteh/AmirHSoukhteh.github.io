import type { ReactNode } from 'react';

/** Classic CV rhythm: hairline rule, small label in the left column, content on the right. */
export default function Section({
  label,
  id,
  children,
}: {
  label: string;
  id?: string;
  children: ReactNode;
}) {
  const headingId = id ? `${id}-heading` : undefined;
  return (
    <section id={id} aria-labelledby={headingId} className="border-t border-rule">
      <div className="wrap grid gap-5 py-12 md:grid-cols-[10.5rem_minmax(0,1fr)] md:gap-10 md:py-16">
        <h2 id={headingId} className="font-sans text-sm font-semibold tracking-normal text-muted md:pt-[0.4rem]">
          {label}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

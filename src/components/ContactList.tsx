import { globalConfig } from '@/config/global';

const display = (url: string) =>
  url.replace(/^mailto:/, '').replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export default function ContactList() {
  return (
    <dl className="mt-8 grid max-w-measure grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 gap-y-3 text-base">
      {globalConfig.social.map((s) => (
        <div key={s.label} className="col-span-2 grid grid-cols-subgrid">
          <dt className="text-muted">{s.label}</dt>
          <dd className="min-w-0 break-words">
            <a
              href={s.url}
              {...(s.url.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="link"
            >
              {display(s.url)}
            </a>
          </dd>
        </div>
      ))}
    </dl>
  );
}

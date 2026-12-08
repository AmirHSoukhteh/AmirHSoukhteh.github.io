import { globalConfig } from '@/config/global';

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-rule">
      <div className="wrap flex flex-col gap-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {globalConfig.site.name}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Elsewhere">
          {globalConfig.social.map((s) => (
            <li key={s.label}>
              <a
                href={s.url}
                {...(s.url.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="transition-colors duration-200 hover:text-ink"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

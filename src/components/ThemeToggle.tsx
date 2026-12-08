'use client';

import { useTheme } from 'next-themes';

/**
 * Icon-only toggle. Server and client render identically (no mount gate): the sun/moon
 * swap is done in CSS from the `dark` class that next-themes sets before first paint.
 * The icon shows the mode you will switch TO.
 */
export default function ThemeToggle({ className = '' }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className={`inline-flex h-10 w-10 items-center justify-center text-muted transition-colors duration-200 hover:text-ink ${className}`}
      aria-label="Toggle dark mode"
      title="Toggle light / dark"
    >
      {/* Moon: shown in light mode */}
      <svg
        className="h-[1.15rem] w-[1.15rem] dark:hidden"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z" />
      </svg>
      {/* Sun: shown in dark mode */}
      <svg
        className="hidden h-[1.15rem] w-[1.15rem] dark:block"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
      </svg>
    </button>
  );
}

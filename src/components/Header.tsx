'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import ThemeToggle from './ThemeToggle';
import { globalConfig } from '@/config/global';

const trim = (p: string) => (p.length > 1 ? p.replace(/\/$/, '') : p);

export default function Header() {
  const pathname = trim(usePathname() ?? '/');
  // Menu is tied to the path it was opened on, so navigating closes it without an effect.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const setOpen = (v: boolean) => setOpenPath(v ? pathname : null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const items = globalConfig.navigation.items;
  const isCurrent = (href: string) => pathname === trim(href);

  const linkClass = (href: string) =>
    `transition-colors duration-200 ${
      isCurrent(href)
        ? 'text-ink underline decoration-accent decoration-1 underline-offset-[10px]'
        : 'text-muted hover:text-ink'
    }`;

  return (
    <header className="border-b border-rule">
      <div className="wrap flex h-16 items-center justify-between">
        <Link
          href="/"
          className="font-serif text-lg font-medium tracking-tight text-ink"
          aria-current={pathname === '/' ? 'page' : undefined}
        >
          {globalConfig.site.name}
        </Link>

        {/* Desktop navigation */}
        <nav aria-label={globalConfig.navigation.aria} className="hidden items-center gap-8 text-[0.95rem] sm:flex">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={linkClass(item.href)}
              aria-current={isCurrent(item.href) ? 'page' : undefined}
            >
              {item.title}
            </Link>
          ))}
          <ThemeToggle className="-mr-2.5" />
        </nav>

        {/* Mobile: theme icon + disclosure */}
        <div className="-mr-2.5 flex items-center sm:hidden">
        <ThemeToggle />
        <button
          ref={toggleRef}
          type="button"
          className="px-2.5 py-2 text-[0.95rem] text-muted transition-colors hover:text-ink"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label={globalConfig.navigation.aria}
        hidden={!open}
        className="border-t border-rule sm:hidden"
      >
        <ul className="wrap flex flex-col py-2">
          {items.map((item) => (
            <li key={item.href} className="border-b border-rule last:border-b-0">
              <Link
                href={item.href}
                className={`block py-3 font-serif text-xl ${isCurrent(item.href) ? 'text-accent' : 'text-ink'}`}
                aria-current={isCurrent(item.href) ? 'page' : undefined}
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

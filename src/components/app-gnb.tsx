'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Activity, Bot, Gauge } from 'lucide-react';

const NAV_ITEMS = [
  {
    href: '/',
    label: 'Claude',
    description: 'OpenTelemetry',
    icon: Activity,
    activeClass:
      'border-orange-500/40 bg-orange-500 text-white shadow-sm shadow-orange-500/20',
    iconClass: 'text-orange-600',
  },
  {
    href: '/codex',
    label: 'Codex',
    description: 'Local logs',
    icon: Bot,
    activeClass:
      'border-blue-500/40 bg-blue-600 text-white shadow-sm shadow-blue-500/20',
    iconClass: 'text-blue-600',
  },
] as const;

export default function AppGnb() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br from-[var(--chart-1)]/10 to-[var(--chart-4)]/10">
            <Gauge className="h-5 w-5 text-[var(--chart-1)]" />
          </div>
          <div>
            <div className="text-sm font-semibold leading-none">Token Monitoring</div>
            <div className="mt-1 text-xs text-muted-foreground">Claude Code · Codex</div>
          </div>
        </div>

        <nav className="flex rounded-xl border bg-card p-1 shadow-sm">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex min-w-32 items-center gap-2 rounded-lg border border-transparent px-3 py-2 text-sm transition-colors ${
                  active
                    ? item.activeClass
                    : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground'
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-white' : item.iconClass}`} />
                <span className="flex min-w-0 flex-col leading-none">
                  <span className="font-medium">{item.label}</span>
                  <span
                    className={`mt-1 text-[11px] ${
                      active ? 'text-primary-foreground/70' : 'text-muted-foreground'
                    }`}
                  >
                    {item.description}
                  </span>
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

import { Bot, Wifi } from 'lucide-react';

export default function CodexPage() {
  return (
    <main className="min-h-screen bg-background dashboard-pattern">
      <div className="mx-auto max-w-7xl space-y-5 px-4 py-6 sm:px-6">
        <div className="relative overflow-hidden rounded-xl border bg-card shadow-sm">
          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[var(--chart-1)] via-[var(--chart-4)] to-[var(--chart-2)]" />
          <div className="px-6 pb-5 pt-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br from-[var(--chart-1)]/10 to-[var(--chart-4)]/10">
                  <Bot className="h-5 w-5 text-[var(--chart-1)]" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-xl font-bold tracking-tight">Codex 토큰 모니터링</h1>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      <Wifi className="h-3 w-3" />
                      단일 서버
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    로컬 Codex 세션 로그 기반 사용량 · 비용 · 세션 활동 추적
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <iframe
          title="Codex token monitoring"
          src="/codex/index.html"
          className="h-[calc(100vh-13rem)] min-h-[720px] w-full rounded-xl border bg-background shadow-sm"
        />
      </div>
    </main>
  );
}

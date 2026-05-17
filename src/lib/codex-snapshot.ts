import { execFileSync } from 'child_process';
import { existsSync, readFileSync, statSync } from 'fs';
import { join } from 'path';

const CODEX_DATA_DIR = resolveCodexDataDir();

const usageFile = join(CODEX_DATA_DIR, 'codex-usage.json');
const eventsFile = join(CODEX_DATA_DIR, 'codex-events.json');
const limitsFile = join(CODEX_DATA_DIR, 'codex-limits.json');

type CachedJson<T> = {
  version: string;
  data: T;
};

const jsonCache = new Map<string, CachedJson<unknown>>();

export function readCodexSnapshot() {
  const usage = readJsonCached(usageFile, []);
  const events = readJsonCached(eventsFile, []);
  const limits = readJsonCached(limitsFile, null);

  return {
    usage: usage.data,
    events: events.data,
    limits: limits.data,
    runtime: {
      activeCodexCliCount: countActiveCodexCli(),
    },
    version: `${usage.version}:${events.version}:${limits.version}`,
    updatedAt: new Date().toISOString(),
  };
}

function countActiveCodexCli() {
  try {
    const output = execFileSync('ps', ['-axo', 'comm='], {
      encoding: 'utf8',
      timeout: 1000,
    });

    return output
      .split('\n')
      .filter((line) => line.trim().split('/').pop() === 'codex')
      .length;
  } catch {
    return 0;
  }
}

function resolveCodexDataDir() {
  const candidates = [
    process.env.CODEX_MONITORING_DATA_DIR,
    join(process.cwd(), '..', 'codex-monitoring', 'data'),
    join(process.cwd(), '..', '..', '..', 'codex', 'codex-monitoring', 'data'),
  ].filter(Boolean) as string[];

  return candidates.find((dir) => existsSync(dir)) ?? candidates[0];
}

function readJsonCached<T>(filePath: string, fallback: T): CachedJson<T> {
  try {
    const stat = statSync(filePath);
    const version = `${stat.mtimeMs}:${stat.size}`;
    const cached = jsonCache.get(filePath) as CachedJson<T> | undefined;
    if (cached?.version === version) return cached;

    const data = JSON.parse(readFileSync(filePath, 'utf8'));
    const next = {
      version,
      data: Array.isArray(fallback) ? (Array.isArray(data) ? data : fallback) : (data ?? fallback),
    } as CachedJson<T>;
    jsonCache.set(filePath, next);
    return next;
  } catch {
    const empty = { version: 'missing:0', data: fallback };
    jsonCache.set(filePath, empty);
    return empty;
  }
}

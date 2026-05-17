import { readCodexSnapshot } from '@/lib/codex-snapshot';

export const dynamic = 'force-dynamic';

export async function GET() {
  return Response.json(readCodexSnapshot(), {
    headers: {
      'Cache-Control': 'no-store',
    },
  });
}

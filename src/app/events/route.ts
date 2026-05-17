import { readCodexSnapshot } from '@/lib/codex-snapshot';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET() {
  const encoder = new TextEncoder();
  let previousVersion = readCodexSnapshot().version;
  let heartbeat: ReturnType<typeof setInterval> | undefined;
  let poll: ReturnType<typeof setInterval> | undefined;

  const stream = new ReadableStream({
    start(controller) {
      const send = (event: string, payload: unknown) => {
        controller.enqueue(
          encoder.encode(`event: ${event}\ndata: ${JSON.stringify(payload)}\n\n`),
        );
      };

      controller.enqueue(encoder.encode(': stream opened\nretry: 5000\n\n'));
      send('connected', {
        updatedAt: new Date().toISOString(),
        version: previousVersion,
      });

      heartbeat = setInterval(() => {
        send('heartbeat', { updatedAt: new Date().toISOString() });
      }, 15000);

      poll = setInterval(() => {
        const snapshot = readCodexSnapshot();
        if (snapshot.version === previousVersion) return;
        previousVersion = snapshot.version;
        send('usage-updated', {
          updatedAt: new Date().toISOString(),
          version: snapshot.version,
        });
      }, 1000);
    },
    cancel() {
      if (heartbeat) clearInterval(heartbeat);
      if (poll) clearInterval(poll);
    },
  });

  return new Response(stream, {
    headers: {
      'Cache-Control': 'no-store',
      Connection: 'keep-alive',
      'Content-Type': 'text/event-stream',
      'X-Accel-Buffering': 'no',
    },
  });
}

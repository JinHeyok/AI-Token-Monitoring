# Token Monitoring

Claude Code와 Codex 토큰 사용량을 하나의 Next.js 서버에서 확인하는 통합 모니터링 대시보드입니다.

- `/`: Claude Code 모니터링
- `/codex`: Codex 모니터링
- 기본 운영 포트: `4000`
- PM2 앱 이름: `token-monitoring`

## 구성

| 영역 | 설명 |
| --- | --- |
| Claude | OpenTelemetry OTLP 데이터를 Next.js API가 수신하고 대시보드에서 표시 |
| Codex | Codex 정적 대시보드를 `/codex`에서 iframe으로 표시하고 `/api/snapshot`으로 데이터 제공 |
| GNB | Claude와 Codex 화면을 한 서버에서 전환 |
| PM2 | `ecosystem.config.js`로 프로덕션 서버 상시 실행 |

## 요구사항

- Node.js 20 이상
- pnpm
- PM2
- Claude Code CLI
- Codex CLI

## 설치

```bash
cd /Users/jin-heyok/Desktop/Jin-Heyok/AI/CodexAndCluadeMonitoring/token-monitoring
pnpm install
```

## 개발 실행

개발 서버는 기본적으로 Next.js dev server를 사용합니다.

```bash
pnpm dev
```

접속:

```text
http://localhost:3000
http://localhost:3000/codex
```

## 프로덕션 빌드

```bash
pnpm build
```

빌드 후 직접 실행하려면:

```bash
PORT=4000 pnpm start
```

접속:

```text
http://localhost:4000
http://localhost:4000/codex
```

## PM2 실행

`ecosystem.config.js`는 `PORT=4000`으로 설정되어 있습니다.

```bash
cd /Users/jin-heyok/Desktop/Jin-Heyok/AI/CodexAndCluadeMonitoring/token-monitoring
pnpm build
pm2 startOrReload ecosystem.config.js --update-env
```

상태 확인:

```bash
pm2 status token-monitoring
curl -I http://localhost:4000/
curl -I http://localhost:4000/codex
```

재시작:

```bash
pm2 reload token-monitoring --update-env
```

중지:

```bash
pm2 stop token-monitoring
```

## Claude 연결

Claude Code가 이 서버로 OpenTelemetry 데이터를 보내도록 설정합니다.

`~/.claude/settings.json` 예시:

```json
{
  "env": {
    "CLAUDE_CODE_ENABLE_TELEMETRY": "1",
    "OTEL_METRICS_EXPORTER": "otlp",
    "OTEL_LOGS_EXPORTER": "otlp",
    "OTEL_EXPORTER_OTLP_PROTOCOL": "http/json",
    "OTEL_EXPORTER_OTLP_METRICS_ENDPOINT": "http://localhost:4000/api/otlp/metrics",
    "OTEL_EXPORTER_OTLP_LOGS_ENDPOINT": "http://localhost:4000/api/otlp/logs",
    "OTEL_METRIC_EXPORT_INTERVAL": "10000",
    "OTEL_LOGS_EXPORT_INTERVAL": "5000"
  }
}
```

설정 후 Claude Code를 실행하면 `/` 화면에서 사용량과 이벤트를 확인할 수 있습니다.

## Codex 연결

Codex 화면은 이 앱의 `public/codex/` 정적 파일을 사용합니다.

데이터는 Next.js API가 다음 파일을 읽어 제공합니다.

```text
../codex-monitoring/data/codex-usage.json
../codex-monitoring/data/codex-events.json
../codex-monitoring/data/codex-limits.json
```

다른 위치에 Codex 모니터링 데이터가 있다면 `CODEX_MONITORING_DATA_DIR` 환경변수로 지정할 수 있습니다.

Codex 데이터 동기화 PM2 프로세스가 있다면 함께 실행 상태를 확인합니다.

```bash
pm2 status codex-usage-sync
pm2 status codex-limits-sync
```

Codex 화면 확인:

```bash
curl -I http://localhost:4000/codex
curl -sS http://localhost:4000/api/snapshot
```

## 프로젝트 구조

```text
token-monitoring/
├── ecosystem.config.js          # PM2 실행 설정
├── public/
│   └── codex/                   # Codex 정적 대시보드
├── src/
│   ├── app/
│   │   ├── page.tsx             # Claude 화면
│   │   ├── codex/page.tsx       # Codex 화면 wrapper
│   │   ├── api/                 # Claude/Codex API routes
│   │   └── events/route.ts      # Codex SSE 호환 route
│   ├── components/
│   │   ├── app-gnb.tsx          # 상단 GNB
│   │   └── dashboard/           # Claude 대시보드 컴포넌트
│   └── lib/
│       ├── dashboard.ts         # Claude 데이터 집계
│       └── codex-snapshot.ts    # Codex snapshot 로더
└── data/                        # Claude 로컬 수집 데이터
```

## 데이터와 보안

- `data/*.csv`, `data/*.json`은 개인 사용량 정보가 포함될 수 있어 커밋하지 않습니다.
- `.env`, 인증서, 키 파일, 로컬 Claude/Codex 설정은 커밋하지 않습니다.
- 로그 공유 시 토큰, 쿠키, 인증 헤더, 개인 정보는 제거해야 합니다.

## 자주 쓰는 명령어

```bash
# 빌드 후 PM2 반영
pnpm build
pm2 reload token-monitoring --update-env

# PM2 로그 확인
pm2 logs token-monitoring

# 전체 PM2 상태
pm2 status
```

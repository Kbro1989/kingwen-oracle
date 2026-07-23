# kingwen-oracle

> Cloudflare Worker · King Wen immutable tables · I Ching 512-state engine

Live: https://kingwen-oracle.kristain33rs.workers.dev

## Endpoints

| Method | Path | Purpose |
|---|---|---|
| GET | `/` | 404 Worker root; use specific endpoints |
| GET | `/health` | Liveness probe |
| POST | `/consult` | King Wen consult, returns all 64 hexagrams |
| POST | `/blueprint` | Skill-card blueprint generation |
| GET | `/random` | Random consult with emotional_input=50 |
| POST | `/tts` | Cartesia/Cloudflare TTS with compliance gate |
| GET | `/message` | Text-only oracle message |
| WS | `/ws` | WebSocket consult streaming |

## WebSocket

`wss://kingwen-oracle.kristain33rs.workers.dev/ws`

Message:
```json
{ "text": "user query", "session_id": "optional" }
```

Response:
```json
{ "type": "consult", "payload": { "source": "worker-all-64", "total_hexagrams": 64, ... } }
```

## Bindings

| Binding | Type | Identifier |
|---|---|---|
| `AI` | Workers AI | `ai` |

## Compliance headers (`/tts`)

- `X-Kingwen-Compliance`: `compliant` | `reject`
- `X-Kingwen-Violations`: comma list
- `X-Kingwen-Vector`: pipe-separated 6-decimal vector
- Reject path still returns `audio/mpeg`

## Deploy

```bash
wrangler deploy
```

## Local dev

```bash
wrangler dev --port 8787
```

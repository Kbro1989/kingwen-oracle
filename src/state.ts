export class KingwenStateDO {
  constructor(private state: any, private env: any) {}

  async fetch(_request: Request): Promise<Response> {
    const url = new URL(_request.url);

    if (url.pathname === "/health" && _request.method === "GET") {
      const meta = (await this.state.storage.get<{ consult_count?: number }>("meta")) || {};
      const count = meta.consult_count ?? 0;
      return Response.json({ status: "ok", consult_count: count });
    }

    if (url.pathname === "/events" && _request.method === "POST") {
      const body = (await _request.json()) as { type?: string; payload?: unknown };
      const sessionId = url.searchParams.get("session_id") || "unknown";
      const eventType = String(body.type || "unknown");
      const payload = JSON.stringify(body.payload ?? {});

      const meta = (await this.state.storage.get<{ consult_count?: number }>("meta")) || {};
      const count = (meta.consult_count ?? 0) + 1;
      await this.state.storage.put("meta", { consult_count: count });

      await this.env.kingwen_oracle_db
        .prepare("INSERT INTO session_events (session_id, type, payload, created_at) VALUES (?, ?, ?, ?)")
        .bind(sessionId, eventType, payload, Date.now())
        .run();

      return Response.json({ ok: true, event: { session_id: sessionId, type: eventType, count } });
    }

    return Response.json({ error: "Not found" }, { status: 404 });
  }
}

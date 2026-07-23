export class KingwenStateDO {
  constructor(private state: any, private env: any) {}

  async fetch(_request: Request): Promise<Response> {
    let count = 0;
    try {
      const meta = await this.state.storage.get<{ consult_count?: number }>("meta");
      count = meta?.consult_count ?? 0;
    } catch {
      count = 0;
    }

    const url = new URL("http://x" + _request.url);
    if (url.pathname === "/health" && _request.method === "GET") {
      return Response.json({ status: "ok", count });
    }

    return new Response("Not found", { status: 404 });
  }
}

export type Env = {
  KINGWEN_STATE: any;
};

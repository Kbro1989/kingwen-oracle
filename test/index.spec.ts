import {
	env,
	createExecutionContext,
	waitOnExecutionContext,
	SELF,
} from "cloudflare:test";
import { describe, it, expect } from "vitest";
import worker from "../src";

describe("kingwen-oracle worker", () => {
	describe("request for /message", () => {
		it("responds with King Wen Oracle (unit style)", async () => {
			const request = new Request<unknown, IncomingRequestCfProperties>(
				"http://example.com/message",
			);
			const ctx = createExecutionContext();
			const response = await worker.fetch(request, env, ctx);
			await waitOnExecutionContext(ctx);
			expect(await response.text()).toBe("King Wen Oracle");
		});

		it("responds with King Wen Oracle (integration style)", async () => {
			const request = new Request("http://example.com/message");
			const response = await SELF.fetch(request);
			expect(await response.text()).toBe("King Wen Oracle");
		});
	});

	describe("request for /v1/kingwen/avatar/{session_id}", () => {
		it("returns avatar payload with 64 nodes", async () => {
			const request = new Request<unknown, IncomingRequestCfProperties>(
				"http://example.com/v1/kingwen/avatar/test-session-1?phase=present",
			);
			const ctx = createExecutionContext();
			const response = await worker.fetch(request, env, ctx);
			await waitOnExecutionContext(ctx);
			expect(response.status).toBe(200);
			const payload = await response.json();
			expect(payload.nodes).toHaveLength(64);
			expect(payload.session_id).toBe("test-session-1");
			expect(payload.sphere.voidHexes).toEqual([15, 20, 30, 40]);
			expect(payload.meta.totalNodes).toBe(64);
			expect(payload.meta.voidNodes).toBe(4);
		});

		it("caches repeated requests", async () => {
			const request = new Request<unknown, IncomingRequestCfProperties>(
				"http://example.com/v1/kingwen/avatar/cache-test?phase=future",
			);
			const ctx = createExecutionContext();
			const first = await worker.fetch(request, env, ctx);
			await waitOnExecutionContext(ctx);
			expect(first.status).toBe(200);
			const firstPayload = await first.json();

			const ctx2 = createExecutionContext();
			const second = await worker.fetch(request, env, ctx2);
			await waitOnExecutionContext(ctx2);
			expect(second.status).toBe(200);
			const secondPayload = await second.json();
			expect(secondPayload.nodes).toEqual(firstPayload.nodes);
		});
	});
});

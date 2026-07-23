import { KingwenStateDO } from "./state";

export { KingwenStateDO };

type Tongue = {
  hexagram_id: number;
  voice_weight: number;
  coherence: number;
  chaos: number;
  whimsy: number;
  dark_tone: number;
  porosity: number;
  training_weight_vectors: Record<string, number>;
  direction: string;
  states: Record<string, string>;
  texts: Record<string, string>;
};

type Payload = {
  hexagram_id?: number;
  hexagram_name?: string;
  hexagram_unicode?: string;
  binary?: string;
  upper_trigram?: string;
  lower_trigram?: string;
  category?: string;
  action?: string;
  hexagram_sequence: string[];
  phase_bits?: number;
  phase_temporal?: string;
  phase_description?: string;
  ternary_str?: string;
  ternary_lines_top_to_bottom?: number[];
  phase_changing_lines?: number[];
  reaction_frame?: string;
  emotional_deltas?: Record<string, number>;
  reflections?: Record<string, string>;
  trainingNotes?: string;
  unified_weave?: string;
  emotional_tongue?: Tongue;
  save_string?: string;
  source?: string;
  emotional_input?: number;
  session_id?: string;
  total_hexagrams?: number;
  all_hexagrams?: Array<{
    hexagram_id: number;
    name: string;
    unicode: string;
    binary: string;
    upper_trigram: string;
    lower_trigram: string;
    category: string;
    action: string;
    emotional_deltas: Record<string, number>;
    reflections: { past: string; present: string; future: string };
    inject_site: Record<string, any>;
  }>;
};

type InjectSite = {
  primary_pool: string;
  secondary_pool: string;
  porosity: number;
  reason: string;
};

import registryRaw from "./data/hexagram-registry.json" assert { type: "json" };
import weightsRaw from "./data/emotional-weights.json" assert { type: "json" };
import reflectionsRaw from "./data/temporal-reflections.json" assert { type: "json" };
import injectSiteRaw from "./data/inject-site.json" assert { type: "json" };

const registry: Record<string, any> = registryRaw as any;
const weights: Record<string, any> = weightsRaw as any;
const reflections: Record<string, any> = reflectionsRaw as any;
const injectSite: Record<string, InjectSite> = injectSiteRaw as any;

function stableHash(text: string): number {
  let h = 0;
  for (let i = 0; i < text.length; i++) {
    h = (h << 5) - h + text.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

function classifyDirection(text: string): string {
  const lowered = text.toLowerCase();
  const candidates: [string, string][] = [
    ["assert", "assert"],
    ["yield", "yield"],
    ["adapt", "adapt"],
    ["wait", "wait"],
    ["sovereign", "assert"],
    ["boundary", "wait"],
    ["dissipator", "adapt"],
    ["transformer", "yield"],
  ];
  for (const [needle, direction] of candidates) {
    if (lowered.includes(needle)) return direction;
  }
  return "neutral";
}

function buildUnifiedWeave(reflectionsData: Record<string, string>): string {
  const past = (reflectionsData.past || "").trim();
  const present = (reflectionsData.present || "").trim();
  const future = (reflectionsData.future || "").trim();
  if (!past && !present && !future) return "";
  return `${past} → ${present} → ${future}`;
}

function encodeTongue(tongue: Tongue): string {
  return [
    String(tongue.hexagram_id),
    tongue.porosity.toFixed(4),
    tongue.chaos.toFixed(6),
    tongue.whimsy.toFixed(6),
    tongue.dark_tone.toFixed(6),
    tongue.coherence.toFixed(6),
    tongue.voice_weight.toFixed(6),
  ].join("|");
}

function consult(text: string, sessionId: string, emotionalInput: number): Payload {
  if (!registry || !weights || !reflections) {
    throw new Error("King Wen data not loaded.");
  }

  const id = (stableHash(`${text}:${sessionId}:${emotionalInput}`) % 64) + 1;
  const record = registry[String(id)] || {};
  const w = weights[String(id)] || {};
  const r = reflections[String(id)] || {};

  const voice = w.voiceWeight ?? 0.5;
  const coherence = w.coherence ?? 0.5;
  const chaos = w.chaos ?? 0.3;
  const whimsy = w.whimsy ?? 0.2;
  const darkTone = w.darkTone ?? 0.2;

  const tongue: Tongue = {
    hexagram_id: id,
    voice_weight: voice,
    coherence,
    chaos,
    whimsy,
    dark_tone: darkTone,
    porosity: 0.35,
    training_weight_vectors: {
      voiceWeight: voice,
      coherence,
      chaos,
      whimsy,
      darkTone,
    },
    direction: classifyDirection(w.trainingNotes || ""),
    states: { past: "", present: "", future: "" },
    texts: {
      past: r.past || "",
      present: r.present || "",
      future: r.future || "",
    },
  };

  const allHexagrams = Object.keys(registry).map((rawId) => {
    const hexId = parseInt(rawId, 10);
    const rec = registry[rawId] || {};
    const w = weights[rawId] || {};
    const r = reflections[rawId] || {};
    const inject = injectSite[rawId] || {};
    return {
      hexagram_id: hexId,
      name: rec.name || `Hexagram ${hexId}`,
      unicode: rec.unicode || "",
      binary: rec.binary || "",
      upper_trigram: rec.upper_trigram || "",
      lower_trigram: rec.lower_trigram || "",
      category: rec.category || "",
      action: rec.action || "",
      emotional_deltas: {
        voiceWeight: w.voiceWeight ?? 0.5,
        coherence: w.coherence ?? 0.5,
        chaos: w.chaos ?? 0.3,
        whimsy: w.whimsy ?? 0.2,
        darkTone: w.darkTone ?? 0.2,
      },
      reflections: {
        past: r.past || "",
        present: r.present || "",
        future: r.future || "",
      },
      inject_site: inject,
    };
  });

  return {
    source: "worker-all-64",
    emotional_input: emotionalInput,
    session_id: sessionId,
    total_hexagrams: allHexagrams.length,
    hexagram_sequence: allHexagrams.map((h) => h.name),
    all_hexagrams: allHexagrams,
    phase_temporal: "all",
    phase_description: "all 64 hexagrams returned; temporal resolution via /expand or local expand server",
    emotional_tongue: tongue,
    save_string: encodeTongue(tongue),
  };
}

export default {
  async fetch(request: Request, env: any, _ctx: any): Promise<Response> {
    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        },
      });
    }

    const url = new URL(request.url);

    if (url.pathname === "/health" && request.method === "GET") {
      return Response.json({ status: "ok", service: "kingwen-oracle" });
    }

    if (url.pathname === "/consult" && request.method === "POST") {
      try {
        const body = await request.json();
        const rawText =
          (typeof body.text === "string" && body.text.trim()) ||
          (typeof body.query === "string" && body.query.trim()) ||
          "";
        if (!rawText) {
          return Response.json({ error: "Missing text" }, { status: 400 });
        }

        const sessionId =
          (typeof body.session_id === "string" && body.session_id.trim()) ||
          (typeof body.sessionId === "string" && body.sessionId.trim()) ||
          "openjarvis";
        const emotionalInput =
          typeof body.emotional_input === "number"
            ? body.emotional_input
            : typeof body.emotionalInput === "number"
              ? body.emotionalInput
              : 50;

        const result = consult(rawText, sessionId, emotionalInput);
        return Response.json(result);
      } catch (err: any) {
        return Response.json({ error: err?.message || String(err) }, { status: 500 });
      }
    }

    if (url.pathname === "/blueprint" && request.method === "POST") {
      try {
        const body = await request.json();
        const text = typeof body.text === "string" ? body.text.trim() : "";
        if (!text) {
          return Response.json({ error: "Missing text" }, { status: 400 });
        }
        const sessionId = typeof body.session_id === "string" ? body.session_id : "blueprint";
        const emotionalInput = typeof body.emotional_input === "number" ? body.emotional_input : 50;
        const result = consult(text, sessionId, emotionalInput);
        return Response.json({
          ...result,
          agentic_instruction: {
            instruction_id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`,
            source_ingestion: `worker://kingwen-oracle/${sessionId}`,
            oracle_consensus: result,
            router_evaluation: null,
            agentic_action: {
              type: "consult_and_respond",
              tool: "kingwen_oracle_worker",
              parameters: { query: text, rag_context: true, voice_output: false },
              constraints: { max_tokens: 2048, temperature: 0.3, fabrication_policy: "PROHIBITED", allow_tool_use: true },
            },
            scene_generation: null,
          },
        });
      } catch (err: any) {
        return Response.json({ error: err?.message || String(err) }, { status: 500 });
      }
    }

    if (url.pathname === "/random" && request.method === "GET") {
      const sessionId = String(Date.now());
      const result = consult("random", sessionId, 50);
      return Response.json(result);
    }

    if (url.pathname === "/tts" && request.method === "POST") {
      try {
        const body = await request.json();
        const text = typeof body.text === "string" ? body.text.trim() : "";
        const sessionId =
          typeof body.session_id === "string" && body.session_id.trim()
            ? body.session_id.trim()
            : "openjarvis";
        const vector = body.vector || {};
        const porosity =
          typeof body.porosity === "number" ? body.porosity : null;
        const trajectory =
          typeof body.trajectory === "string" ? body.trajectory : "";
        const agreeTemporal =
          typeof body.agree_temporal === "string" ? body.agree_temporal : "";

        const speaker =
          typeof body.speaker === "string" && body.speaker.trim()
            ? body.speaker.trim()
            : "luna";

        if (!text) {
          return Response.json({ error: "Missing text" }, { status: 400 });
        }

        const violations: string[] = [];
        const axes = ["voiceWeight", "coherence", "chaos", "whimsy", "darkTone"];
        for (const axis of axes) {
          const value = Number(vector[axis]);
          if (!Number.isFinite(value) || value < 0 || value > 1) {
            violations.push(axis);
          }
        }
        if (porosity !== null && (!Number.isFinite(porosity) || porosity < 0 || porosity > 1)) {
          violations.push("porosity");
        }
        const validTrajectories = ["still", "converging", "diverging", "cycling"];
        if (trajectory && !validTrajectories.includes(trajectory.toLowerCase())) {
          violations.push("trajectory");
        }
        const validTemporals = ["past", "present", "future"];
        if (agreeTemporal && !validTemporals.includes(agreeTemporal.toLowerCase())) {
          violations.push("agree_temporal");
        }

        const compliance = violations.length === 0 ? "compliant" : "reject";
        const model = "@cf/deepgram/aura-2-en";
        const input = speaker ? { text, speaker } : { text };
        const response = await env.AI.run(model, input);

        const headers = new Headers();
        headers.set("Content-Type", "audio/mpeg");
        headers.set("X-Kingwen-Session", sessionId);
        headers.set("X-Kingwen-Compliance", compliance);
        if (violations.length > 0) {
          headers.set("X-Kingwen-Violations", violations.join(","));
        }

        if (vector && typeof vector === "object") {
          const v = {
            voiceWeight: Number(vector.voiceWeight ?? 0),
            coherence: Number(vector.coherence ?? 0),
            chaos: Number(vector.chaos ?? 0),
            whimsy: Number(vector.whimsy ?? 0),
            darkTone: Number(vector.darkTone ?? 0),
          };
          headers.set(
            "X-Kingwen-Vector",
            `${v.voiceWeight.toFixed(6)}|${v.coherence.toFixed(6)}|${v.chaos.toFixed(6)}|${v.whimsy.toFixed(6)}|${v.darkTone.toFixed(6)}`
          );
        }

        if (typeof porosity === "number") {
          headers.set("X-Kingwen-Porosity", porosity.toFixed(4));
        }
        if (trajectory) {
          headers.set("X-Kingwen-Trajectory", trajectory);
        }
        if (agreeTemporal) {
          headers.set("X-Kingwen-Temporal", agreeTemporal);
        }

        return new Response(response, { headers });
      } catch (err: any) {
        return Response.json({ error: err?.message || String(err) }, { status: 500 });
      }
    }

    if (url.pathname === "/favicon.ico" && request.method === "GET") {
      return new Response(null, { status: 204 });
    }

    if (url.pathname === "/message" && request.method === "GET") {
      return new Response("King Wen Oracle", { headers: { "Content-Type": "text/plain" } });
    }

    if (url.pathname === "/ws" && request.headers.get("upgrade")?.toLowerCase() === "websocket") {
      const pair = new WebSocketPair();
      const ws = pair[0];
      const serverWs = pair[1];
      serverWs.accept();

      serverWs.addEventListener("message", (event: MessageEvent) => {
        let payload: any = {};
        try {
          payload = JSON.parse(event.data as string);
        } catch {
          payload = { text: String(event.data) };
        }
        const text = typeof payload.text === "string" && payload.text.trim() ? payload.text.trim() : "";
        const sessionId = typeof payload.session_id === "string" && payload.session_id.trim() ? payload.session_id.trim() : "ws-openjarvis";
        const emotionalInput = typeof payload.emotional_input === "number" ? payload.emotional_input : 50;
        if (!text) {
          serverWs.send(JSON.stringify({ type: "error", message: "Missing text" }));
          return;
        }
        try {
          const result = consult(text, sessionId, emotionalInput);
          serverWs.send(JSON.stringify({ type: "consult", payload: result }));
        } catch (err: any) {
          serverWs.send(JSON.stringify({ type: "error", message: err?.message || String(err) }));
        }
      });

      serverWs.addEventListener("close", () => {
        try { serverWs.close(1000, "King Wen WS session closed"); } catch {}
      });
      serverWs.addEventListener("error", () => {
        try { serverWs.close(1011, "King Wen WS session error"); } catch {}
      });

      return new Response(null, { status: 101, webSocket: ws });
    }

    return new Response("Not Found", { status: 404 });
  },
};

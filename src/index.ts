export interface Env {
  // No bindings needed for Phase 1; all data is local JS.
}

interface EmotionalTongue {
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
}

interface ConsultResponse {
  hexagram_id: number;
  hexagram_name: string;
  hexagram_unicode: string;
  binary: string;
  upper_trigram: string;
  lower_trigram: string;
  category: string;
  action: string;
  hexagram_sequence: string[];
  phase_bits: number;
  phase_temporal: string;
  phase_description: string;
  ternary_str: string;
  ternary_lines_top_to_bottom: number[];
  phase_changing_lines: number[];
  reaction_frame: string;
  emotional_deltas: Record<string, number>;
  reflections: Record<string, string>;
  trainingNotes: string;
  unified_weave: string;
  emotional_tongue: EmotionalTongue;
  save_string: string;
}

// ---------------------------------------------------------------------------
// Local immutable data (copied from kingwen_ternary_tables_complete.py)
// ---------------------------------------------------------------------------

import registry from "./data/hexagram-registry.json" assert { type: "json" };
import weights from "./data/emotional-weights.json" assert { type: "json" };
import reflections from "./data/temporal-reflections.json" assert { type: "json" };
import injectSite from "./data/inject-site.json" assert { type: "json" };

const REGISTRY: Record<string, any> = registry as any;
const WEIGHTS: Record<string, any> = weights as any;
const REFLECTIONS: Record<string, any> = reflections as any;
const INJECT_SITE: Record<string, any> = injectSite as any;

const VEC_KEYS = ["chaos", "whimsy", "darkTone", "coherence", "voiceWeight"] as const;

function stableHash(text: string): number {
  let h = 0n;
  for (let i = 0; i < text.length; i++) {
    h = (h << 5n) - h + BigInt(text.charCodeAt(i));
  }
  return Number(h & 0xFFFFFFFFFFFFFFFFn);
}

function clamp(v: number, lo = 0, hi = 1): number {
  return Math.max(lo, Math.min(hi, v));
}

function resolveTongue(hexagramId: number, sessionId: string): EmotionalTongue {
  const id = String(hexagramId);
  const w = WEIGHTS[id] || {};
  const r = REFLECTIONS[id] || {};
  const phaseBits = stableHash(`tongue:${hexagramId}:${sessionId || "openjarvis"}`) % 8;

  const voice = w.voiceWeight ?? 0;
  const coherence = w.coherence ?? 0;
  const chaos = w.chaos ?? 0;
  const whimsy = w.whimsy ?? 0;
  const darkTone = w.darkTone ?? 0;

  const direction = classifyDirection(w.trainingNotes || "");

  const pastState = classifyYin(r.past || "", 0.3, 0.7);
  const presentState = classifyYao(r.present || "", 0.35, 0.65);
  const futureState = classifyYang(r.future || "", 0.45, 0.55);

  return {
    hexagram_id: hexagramId,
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
      porosity: 0.35,
    },
    direction,
    states: { past: pastState, present: presentState, future: futureState },
    texts: { past: r.past || "", present: r.present || "", future: r.future || "" },
  };
}

function classifyYin(text: string, youngBias = 0.5, oldBias = 0.5): string {
  if (!text) return "present yin";
  const h = stableHash(text);
  const v = ((h % 1_000_000) / 1_000_000);
  if (v < youngBias * 0.5) return "young yin";
  if (v > 1.0 - (1.0 - oldBias) * 0.5) return "old yin";
  return "present yin";
}

function classifyYao(text: string, youngBias = 0.5, oldBias = 0.5): string {
  if (!text) return "present yao";
  const h = stableHash(text);
  const v = ((h % 1_000_000) / 1_000_000);
  if (v < youngBias * 0.5) return "new yao";
  if (v > 1.0 - (1.0 - oldBias) * 0.5) return "old yao";
  return "present yao";
}

function classifyYang(text: string, youngBias = 0.5, oldBias = 0.5): string {
  if (!text) return "present yang";
  const h = stableHash(text);
  const v = ((h % 1_000_000) / 1_000_000);
  if (v < youngBias * 0.5) return "new yang";
  if (v > 1.0 - (1.0 - oldBias) * 0.5) return "old yang";
  return "present yang";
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

function encodeTongue(tongue: EmotionalTongue): string {
  const reg = REGISTRY;
  const record = reg[String(tongue.hexagram_id)] || {};
  const unicode = record.unicode || "";
  const porosity = tongue.porosity ?? 0.35;
  const v = tongue.training_weight_vectors;
  return [
    unicode,
    porosity.toFixed(4),
    (v.chaos ?? 0).toFixed(6),
    (v.whimsy ?? 0).toFixed(6),
    (v.darkTone ?? 0).toFixed(6),
    (v.coherence ?? 0).toFixed(6),
    (v.voiceWeight ?? 0).toFixed(6),
  ].join("|");
}

// ---------------------------------------------------------------------------
// Core deterministic collapse
// ---------------------------------------------------------------------------

function consult(text: string, sessionId = "openjarvis", emotionalInput = 50): ConsultResponse {
  if (!text) {
    throw new Error("King Wen consult requires non-empty text for deterministic session-state derivation.");
  }

  const slider = emotionalInput / 100.0;
  let bestScore = -1.0;
  let bestHex = 1;
  let bestPhase = 0;

  for (let hexagramId = 1; hexagramId <= 64; hexagramId++) {
    const record = REGISTRY[String(hexagramId)] || {};
    const weightsData = WEIGHTS[String(hexagramId)] || {};
    const name = record.name || "";
    const voice = weightsData.voiceWeight ?? 0;
    const coherence = weightsData.coherence ?? 0;
    const emotionalAlignment = voice * 0.6 + coherence * 0.4;

    for (let phaseBits = 0; phaseBits < 8; phaseBits++) {
      const seed = stableHash(`${hexagramId}:${phaseBits}:${sessionId}:${text}`);
      const hashTerm = (seed % 1_000_000) / 1_000_000.0;
      const nameHash = stableHash(name);
      const nameProximity = 1.0 - Math.abs(
        ((stableHash(`${sessionId}:${text}`) % 1_000_000) / 1_000_000.0) -
        ((nameHash % 1_000_000) / 1_000_000.0)
      );
      const phaseFit = 1.0 - Math.abs(phaseBits / 7.0 - slider);
      const score = hashTerm * 0.5 + emotionalAlignment * 0.3 + phaseFit * 0.15 + nameProximity * 0.05;

      if (score > bestScore) {
        bestScore = score;
        bestHex = hexagramId;
        bestPhase = phaseBits;
      }
    }
  }

  const record = REGISTRY[String(bestHex)] || {};
  const weightsData = WEIGHTS[String(bestHex)] || {};
  const reflectionsData = REFLECTIONS[String(bestHex)] || {};
  const tongue = resolveTongue(bestHex, sessionId);

  const primaryName = record.name || "";
  const primaryUnicode = record.unicode || "";

  const hexagramSequence = [primaryName];

  const payload: ConsultResponse = {
    hexagram_id: bestHex,
    hexagram_name: primaryName,
    hexagram_unicode: primaryUnicode,
    binary: record.binary || "",
    upper_trigram: record.upper_trigram || "",
    lower_trigram: record.lower_trigram || "",
    category: record.category || "",
    action: record.action || "",
    hexagram_sequence: hexagramSequence,
    phase_bits: bestPhase,
    phase_temporal: "",
    phase_description: "",
    ternary_str: "",
    ternary_lines_top_to_bottom: [],
    phase_changing_lines: [],
    reaction_frame: "",
    emotional_deltas: {
      chaos: weightsData.chaos ?? 0,
      whimsy: weightsData.whimsy ?? 0,
      darkTone: weightsData.darkTone ?? 0,
      coherence: weightsData.coherence ?? 0,
      voiceWeight: weightsData.voiceWeight ?? 0,
    },
    reflections: {
      past: reflectionsData.past || "",
      present: reflectionsData.present || "",
      future: reflectionsData.future || "",
    },
    trainingNotes: weightsData.trainingNotes || "",
    unified_weave: buildUnifiedWeave(reflectionsData),
    emotional_tongue: tongue,
    save_string: encodeTongue(tongue),
  };

  return payload;
}

// ---------------------------------------------------------------------------
// Worker entrypoint
// ---------------------------------------------------------------------------

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/health" && request.method === "GET") {
      return new Response(JSON.stringify({ status: "ok", service: "kingwen-oracle" }), {
        headers: { "Content-Type": "application/json" },
      });
    }

    if (url.pathname === "/consult" && request.method === "POST") {
      try {
        const body = await request.json<{ text?: string; session_id?: string; emotional_input?: number }>();
        const text = typeof body.text === "string" ? body.text.trim() : "";
        if (!text) {
          return new Response(JSON.stringify({ error: "Missing text" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }

        const sessionId = typeof body.session_id === "string" ? body.session_id : "openjarvis";
        const emotionalInput = typeof body.emotional_input === "number" ? body.emotional_input : 50;

        const result = consult(text, sessionId, emotionalInput);

        return new Response(JSON.stringify(result), {
          headers: { "Content-Type": "application/json" },
        });
      } catch (err: any) {
        return new Response(JSON.stringify({ error: err?.message || String(err) }), {
          status: 500,
          headers: { "Content-Type": "application/json" },
        });
      }
    }

    return new Response("Not found", { status: 404 });
  },
};

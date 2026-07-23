// Observational mirror of src/index.ts behavior for the multi-program compliance workspace.
// Source shape traced from live worker source at:
// C:\Users\krist\Desktop\kingwen-oracle-worker\kingwen-oracle\src\index.ts
// TTS contract traced from /tts block + inject-site requirements from src/data/inject-site.json

export const ENDPOINTS = [
  { method: "OPTIONS", path: "/*", spec: "CORS allowlist" },
  { method: "GET", path: "/health", spec: "engine liveness" },
  { method: "POST", path: "/consult", spec: "hexagram consult + inject-site-readable payload" },
  { method: "GET", path: "/random", spec: "shorthand consult trigger" },
  { method: "POST", path: "/tts", spec: "voice synthesis with vector + compliance headers" },
  { method: "GET", path: "/favicon.ico", spec: "204 no-content" },
  { method: "GET", path: "/message", spec: "plaintext service identifier" },
];

export const CORS_HEADERS_OBSERVED = [
  "access-control-allow-origin",
  "access-control-allow-methods",
  "access-control-allow-headers",
];

export const TTS_HEADERS_OBSERVED = [
  "content-type: audio/mpeg",
  "x-kingwen-session",
  "x-kingwen-compliance",
  "x-kingwen-violations",
  "x-kingwen-vector",
  "x-kingwen-porosity",
  "x-kingwen-trajectory",
  "x-kingwen-temporal",
];

export const INPUT_SHAPE = {
  tts: {
    text: "string, required",
    session_id: "string, fallback openjarvis",
    speaker: "string, fallback luna",
    vector: {
      voiceWeight: "number, 0..1",
      coherence: "number, 0..1",
      chaos: "number, 0..1",
      whimsy: "number, 0..1",
      darkTone: "number, 0..1",
    },
    porosity: "number, 0..1 or null",
    trajectory: "still|converging|diverging|cycling",
    agree_temporal: "past|present|future",
  },
  consult: {
    text: "string, required",
    session_id: "string, fallback openjarvis",
    emotional_input: "number, fallback 50",
  },
  random: {
    sessionId: "server-generated Date.now()",
  },
};

export const COMPLIANCE_RULES_OBSERVED = [
  "vector axes must be finite and within [0, 1]",
  "porosity must be finite and within [0, 1] when present",
  "trajectory must be one of still, converging, diverging, cycling",
  "agree_temporal must be one of past, present, future",
  "noncompliant requests receive X-Kingwen-Compliance=reject plus X-Kingwen-Violations",
];

export const DEFERRED_ENFORCEMENT_TARGETS = [
  {
    point: "worker /tts",
    status: "observed",
    note: "validation gate exists in source at src/index.ts /tts block",
  },
  {
    point: "edge _oracle_speak.py",
    status: "pending",
    note: "pre-DSP compliance check not yet implemented",
  },
  {
    point: "KingwenStateDO",
    status: "pending",
    note: "session-level inject compliance tracking not yet implemented",
  },
];

export const VECTOR_HEADER_FORMAT =
  "voiceWeight|coherence|chaos|whimsy|darkTone, 6-decimal pipe-separated";

export const OBSERVATION_STATE = {
  matched_to_ts: true,
  source_verified: true,
  includes_inject_surface: true,
  includes_compliance_header_contract: true,
};

import { KingwenStateDO } from "./state";
import { buildAvatarPayload, type HexagramNodeJSON } from "./avatarCompute";

export { KingwenStateDO };

// ============================================
// KING WEN CHECKLIST ENFORCEMENT LAYER
// Gates A-H from KING-WEN-RESEARCH-CHECKLIST.md
// ============================================

type HexagramEntry = {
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
  phase_temporal: string;
  phase_polarity: string;
  phase_description: string;
  phase_bits: number;
  resolved_vector: Record<string, any>;
  expanded_vector: Record<string, any>;
  line_states: any[];
  yao_vocabulary: Record<string, string>;
  checklist: any[];
  sample_paths: any[];
  tts_speaker_hint: string;
  relevance_score: number;
};

function validateConsultOutput(output: any, gate: string): { valid: boolean; violations: string[] } {
  const violations: string[] = [];
  
  // Gate B3: all_hexagrams must have 512 entries (all resolved states)
  if (!output.all_hexagrams || !Array.isArray(output.all_hexagrams)) {
    violations.push("B3: all_hexagrams missing or not array");
  } else if (output.all_hexagrams.length !== 512) {
    violations.push(`B3: all_hexagrams length ${output.all_hexagrams.length} !== 512`);
  } else {
    for (let i = 0; i < output.all_hexagrams.length; i++) {
      const hex = output.all_hexagrams[i];
      // Gate B4: each entry has relevance_score, query_tokens, phase_temporal
      if (typeof hex.relevance_score !== 'number') {
        violations.push(`B4: hex[${i}] relevance_score not a number`);
      }
      if (!Array.isArray(hex.query_tokens) || hex.query_tokens.length === 0) {
        violations.push(`B4: hex[${i}] query_tokens missing or empty`);
      }
      if (!hex.phase_temporal || !['past', 'present', 'future', 'transition', 'resolution', 'dissolution', 'crystallization', 'void'].includes(hex.phase_temporal)) {
        violations.push(`B4: hex[${i}] phase_temporal invalid: ${hex.phase_temporal}`);
      }
      // Gate B7: inject_site present
      if (!hex.inject_site || Object.keys(hex.inject_site).length === 0) {
        violations.push(`B7: hex[${i}] inject_site missing or empty`);
      }
      // Gate B7: category/action readable
      const cat = hex.category || hex.inject_site?.category || '';
      const act = hex.action || hex.inject_site?.action || '';
      if (!cat || !act) {
        violations.push(`B7: hex[${i}] category/action missing`);
      }
      // Gate C1: resolved_vector and expanded_vector present for delta math
      if (!hex.resolved_vector || !hex.expanded_vector) {
        violations.push(`C1: hex[${i}] resolved_vector/expanded_vector missing`);
      }
    }
  }
  
  // Gate B5: reasoned output fields present
  if (!output.unified_weave || typeof output.unified_weave !== 'string') {
    violations.push("B5: unified_weave missing or not string");
  }
  if (!output.sovereign_assertion || typeof output.sovereign_assertion !== 'string') {
    violations.push("B5: sovereign_assertion missing");
  }
  if (!output.boundary_condition || typeof output.boundary_condition !== 'string') {
    violations.push("B5: boundary_condition missing");
  }
  if (!output.dissipator_warning || typeof output.dissipator_warning !== 'string') {
    violations.push("B5: dissipator_warning missing");
  }
  
  // Gate C2: non-negative margin enforcement (relevance_score >= 0)
  if (output.all_hexagrams && Array.isArray(output.all_hexagrams)) {
    for (let i = 0; i < output.all_hexagrams.length; i++) {
      if (output.all_hexagrams[i].relevance_score < 0) {
        violations.push(`C2: hex[${i}] relevance_score negative (margin not enforced): ${output.all_hexagrams[i].relevance_score}`);
      }
    }
  }
  
  // Gate C3: answer_assumptions present (enforces transparency)
  if (!output.answer_assumptions || !Array.isArray(output.answer_assumptions) || output.answer_assumptions.length < 5) {
    violations.push("C3: answer_assumptions missing or insufficient (<5 disclaimers)");
  }
  
  // Gate B9: no winner/dominant collapse
  if (output.winner !== undefined && output.winner !== null) {
    violations.push("B9: winner field present (should be null)");
  }
  if (output.dominantEntry !== undefined && output.dominantEntry !== null) {
    violations.push("B9: dominantEntry field present (should be null)");
  }
  
  return { valid: violations.length === 0, violations };
}

function assertValidOutput(output: any, gate: string): void {
  const { valid, violations } = validateConsultOutput(output, gate);
  if (!valid) {
    const err = new Error(`King Wen checkpoint failed [${gate}]: ${violations.join('; ')}`);
    (err as any).violations = violations;
    (err as any).gate = gate;
    throw err;
  }
}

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
  sovereign_assertion?: string;
  boundary_condition?: string;
  dissipator_warning?: string;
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
    phase_temporal: string;
    phase_polarity: string;
    phase_description: string;
    phase_bits: number;
    resolved_vector: Record<string, any>;
    expanded_vector: Record<string, any>;
    line_states: any[];
    yao_vocabulary: Record<string, string>;
    checklist: any[];
    sample_paths: any[];
    tts_speaker_hint: string;
    relevance_score: number;
  }>;
  tts_speaker_hint?: string;
  tts_category?: string;
  tts_action?: string;
  query_tokens?: string[];
  resolved_count?: number;
  expanded_count?: number;
  past_reflection?: string;
  present_reflection?: string;
  future_reflection?: string;
  temporal_phase?: number;
  temporal_substate?: string;
  expanded_state?: any[];
  resolved_state?: any[];
  runtime_consensus?: Record<string, any>;
  runtime_source?: string;
  answer_assumptions?: string[];
};

type InjectSite = {
  primary_pool: string;
  secondary_pool: string;
  porosity: number;
  reason: string;
};

import registryRaw from "./data/hexagram-registry.json";
import weightsRaw from "./data/emotional-weights.json";
import reflectionsRaw from "./data/temporal-reflections.json";
import injectSiteRaw from "./data/inject-site.json";
import shotgunRaw from "./data/collapse_full_128_output.json";
import voiceboxProfileRaw from "./data/voicebox_profile_payload.json";
import voiceboxTrainingRaw from "./data/voicebox_training_vector.json";

const registry: Record<string, any> = registryRaw as any;
const weights: Record<string, any> = weightsRaw as any;
const reflections: Record<string, any> = reflectionsRaw as any;
const injectSite: Record<string, InjectSite> = injectSiteRaw as any;
const SHOTGUN = shotgunRaw as { expanded: any[]; resolved: any[]; total_expanded: number; total_resolved: number } | null;
const VOICEBOX_PROFILE = voiceboxProfileRaw as { vector_rows: any[] };
const VOICEBOX_TRAINING = voiceboxTrainingRaw as { vector_rows: any[] };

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

const SPEAKER_MAP: Record<string, string> = {
  sovereign: "mars",
  boundary: "juno",
  dissipator: "saturn",
  transformer: "jupiter",
};

const ACTION_SPEAKER_MAP: Record<string, string> = {
  ASSERT: "atlas",
  YIELD: "viga",
  ADAPT: "echo",
  WAIT: "luna",
};

function chooseSpeaker(
  hexagramId: number | null,
  category: string,
  action: string,
  vector: Record<string, unknown>,
  porosity: number | null
): string {
  if (hexagramId && SPEAKER_MAP[String(registry[String(hexagramId)]?.category || category)]) {
    return SPEAKER_MAP[String(registry[String(hexagramId)]?.category || category)];
  }
  if (ACTION_SPEAKER_MAP[action]) return ACTION_SPEAKER_MAP[action];
  const vw = Number(vector.voiceWeight ?? 0);
  if (porosity !== null && porosity > 0.6 && vw < 0.6) return "thalia";
  if (vw > 0.85) return "mars";
  if (vw < 0.4) return "saturn";
  return "luna";
}

function getVoiceboxVector(hexagramId: number, phaseBits?: number): { vector: Record<string, number>; porosity: number } | null {
  // Try VOICEBOX_PROFILE first (per-hexagram, includes porosity from inject_site)
  if (VOICEBOX_PROFILE?.vector_rows) {
    const row = VOICEBOX_PROFILE.vector_rows.find((r: any) => r.hexagram_id === hexagramId);
    if (row && row.vector_mean) {
      return {
        vector: {
          voiceWeight: Number(row.vector_mean.voiceWeight ?? 0.5),
          coherence: Number(row.vector_mean.coherence ?? 0.5),
          chaos: Number(row.vector_mean.chaos ?? 0.3),
          whimsy: Number(row.vector_mean.whimsy ?? 0.2),
          darkTone: Number(row.vector_mean.darkTone ?? 0.2),
        },
        porosity: Number(row.inject_site?.porosity_norm ?? row.inject_site?.porosity ?? 0.5),
      };
    }
  }
  // Fallback to VOICEBOX_TRAINING
  if (VOICEBOX_TRAINING?.vector_rows) {
    const row = VOICEBOX_TRAINING.vector_rows.find((r: any) => r.hexagram_id === hexagramId);
    if (row && row.vector_mean) {
      return {
        vector: {
          voiceWeight: Number(row.vector_mean.voiceWeight ?? 0.5),
          coherence: Number(row.vector_mean.coherence ?? 0.5),
          chaos: Number(row.vector_mean.chaos ?? 0.3),
          whimsy: Number(row.vector_mean.whimsy ?? 0.2),
          darkTone: Number(row.vector_mean.darkTone ?? 0.2),
        },
        porosity: 0.5,
      };
    }
  }
  return null;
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

function buildReasonedOutput(
  top: { item: any; rec: any; weightsEntry: any; reflectionsEntry: any; inject: any; category: string; action: string; phaseTemporal: string; phasePolarity: string; phaseDescription: string; expandedVector: any; lineStates: any[]; relevance: number; checklistOverlap: number; lineDiversity: number } | null,
  ranked: any[],
  normalizedText: string,
  tokens: string[],
  emotionalInput: number,
  sessionId: string,
  expanded: any[],
  resolved: any[],
  question: string
): Pick<Payload, 'past_reflection' | 'present_reflection' | 'future_reflection' | 'unified_weave' | 'sovereign_assertion' | 'boundary_condition' | 'dissipator_warning' | 'temporal_phase' | 'temporal_substate' | 'expanded_state' | 'resolved_state' | 'runtime_consensus' | 'runtime_source' | 'answer_assumptions'> {
  const fallbackRec = registry[String(top?.item?.hexagram_id || 1)] || {};
  const symbols = top?.rec || fallbackRec;
  const item = top?.item || {};
  const reflectionsEntry = top?.reflectionsEntry || {};
  const lineStates = top?.lineStates || item.line_states || [];

  const pastReflection = String(reflectionsEntry.past || item.reflections_past || `Past echo from ${symbols.name || `hexagram #${symbols.id || 1}`}`);
  const presentReflection = String(reflectionsEntry.present || item.reflections_present || `Present voice of ${symbols.name || `hexagram #${symbols.id || 1}`}`);
  const futureReflection = String(reflectionsEntry.future || item.reflections_future || `Future signal from ${symbols.name || `hexagram #${symbols.id || 1}`}`);

  const dominantPhaseLabel = String(top?.phaseTemporal || 'present');
  const unifiedWeave = [
    `[${dominantPhaseLabel.toUpperCase()} VOICE LEADS]`,
    '',
    presentReflection,
    '',
    '[Echoes:]',
    `From what was: ${pastReflection.slice(0, 120)}`,
    `From what could be: ${futureReflection.slice(0, 120)}`,
    '',
    `Phase: ${top?.phaseDescription || dominantPhaseLabel}`,
    `Query: ${normalizedText}`,
    `Tokens: ${tokens.join(', ')}`,
    `Emotional input: ${emotionalInput}`,
    lineSummary(lineStates),
  ]
    .filter(Boolean)
    .join('\n');

  const action = String(top?.action || symbols.action || 'WAIT').toUpperCase();
  const resolvedAction = ['ASSERT', 'YIELD', 'ADAPT', 'WAIT'].includes(action) ? action : 'WAIT';
  const category = String(top?.category || symbols.category || 'transformer').toLowerCase();
  const resolvedCategory = ['sovereign', 'boundary', 'transformer', 'dissipator'].includes(category) ? category : 'transformer';

  const assumptions = [
    `Top-ranked state is treated as the leading standpoint, not a unique answer.`,
    `Resolution is all-or-nothing from the full 512-state shotgun blast.`,
    `Ranking uses question-aware relevance with non-negative effective margin.`,
    `Voice/porosity output is engine-derived from resolved state, not microphone-captured.`,
    `If no match is found, full expansion is returned with unresolved flag.`,
  ];
  if (question.trim()) {
    assumptions.push(`Query: "${question.trim().slice(0, 120)}"`);
  }

  return {
    past_reflection: pastReflection,
    present_reflection: presentReflection,
    future_reflection: futureReflection,
    unified_weave: unifiedWeave,
    sovereign_assertion: `[${resolvedAction}] ${symbols.name || `Hexagram #${symbols.id || 1}`} — ${dominantPhaseLabel} phase`,
    boundary_condition: `Boundary: ${resolvedCategory} | Action: ${resolvedAction} | Phase: ${top?.phaseDescription || dominantPhaseLabel}`,
    dissipator_warning: resolvedCategory === 'dissipator' ? `Energy drain risk in ${dominantPhaseLabel} phase` : 'Stable energy profile',
    temporal_phase: Number(item.phase_bits ?? 0),
    temporal_substate: String(top?.phasePolarity || item.phase_polarity || 'transition'),
    expanded_state: expanded,
    resolved_state: resolved,
    runtime_consensus: {
      top_id: top?.item?.hexagram_id ?? null,
      top_phase: top?.phaseTemporal ?? null,
      top_relevance: top?.relevance ?? null,
      query_tokens: tokens,
      resolved_count: resolved.length,
      expanded_count: expanded.length,
    },
    runtime_source: 'worker-shotgun-expanded',
    answer_assumptions: assumptions,
  };
}

function lineSummary(lineStates: any[]): string {
  if (!lineStates.length) return '';
  const dominant = lineStates.find((line: any) => Number(line.ternary_state ?? -1) === 2) || lineStates[lineStates.length - 1];
  return (
    'Lines:\n' +
    lineStates
      .map((line: any) => {
        const pos = Number(line.position);
        const yao = line.yao_label || line.yao_key || `ternary=${line.ternary_state}`;
        const mark = dominant && line.position === dominant.position ? ' ◀' : '';
        return `L${pos}: ${yao}${mark}`;
      })
      .join('\n')
  );
}

function consult(text: string, sessionId: string, emotionalInput: number, options?: { if_is?: string[]; if_is_not?: string[] }): Payload {
  if (!registry || !weights || !reflections || !SHOTGUN) {
    throw new Error("King Wen data not loaded.");
  }

  const normalizedText = (typeof text === "string" ? text.trim() : "").toLowerCase();
  const tokens = normalizedText ? normalizedText.split(/[^a-z0-9]+/).filter(Boolean) : [];

  const ifIs = (options?.if_is ?? []).filter(Boolean).map((s) => s.toLowerCase());
  const ifIsNot = (options?.if_is_not ?? []).filter(Boolean).map((s) => s.toLowerCase());

  const matchesFilter = (hex: Record<string, unknown>) => {
    const category = hex.category || (hex.hexagram_symbols as Record<string, unknown> | undefined)?.category || "";
    const action = hex.action || (hex.hexagram_symbols as Record<string, unknown> | undefined)?.action || "";
    const haystack = [hex.name, hex.binary, category, action].filter(Boolean).join(" ").toLowerCase();
    if (ifIs.length && !ifIs.some((needle) => haystack.includes(needle))) return false;
    if (ifIsNot.some((needle) => haystack.includes(needle))) return false;
    return true;
  };

  const keywordOverlap = (source: string, keywords: string[]) => {
    const haystack = source.toLowerCase();
    let score = 0;
    for (const k of keywords) {
      if (!k) continue;
      if (haystack.includes(k)) score += 1;
    }
    return score;
  };

  const normalizePorosity = (raw: any): number => {
    const value = Number(raw ?? 0.5);
    if (!Number.isFinite(value)) return 0.5;
    // Source integer scale 0-4 → float 0.0-1.0
    if (value >= 0 && value <= 4) return value / 4;
    if (value > 4 && value <= 100) return value / 100;
    return 0.5;
  };

  let expanded = SHOTGUN.expanded.filter(matchesFilter);
  let resolved = SHOTGUN.resolved.filter((item: any) => expanded.some((e: any) => e.hexagram_id === item.hexagram_id));
  if (!expanded.length) {
    expanded = SHOTGUN.expanded.slice();
    resolved = SHOTGUN.resolved.slice();
  }

  const ranked = resolved
    .map((item: any) => {
      const hexId = item.hexagram_id;
      const rec = registry[String(hexId)] || {};
      const hexSym = item.hexagram_symbols || {};
      const inject = item.inject_site || {};
      const lineStates = item.line_states || [];
      const yaoVocab = item.yao_vocabulary || {};
      const reflectionsEntry = reflections[String(hexId)] || {};
      const weightsEntry = weights[String(hexId)] || {};

      const category = rec.category || hexSym.category || "";
      const action = rec.action || hexSym.action || "";
      const reason = inject.reason || "";
      const vocabularyText = Object.values(yaoVocab).filter(Boolean).join(" ");
      const reflectionsText = [reflectionsEntry.past, reflectionsEntry.present, reflectionsEntry.future].filter(Boolean).join(" ");

      const textScore = keywordOverlap(normalizedText, [
        rec.name || "",
        category,
        action,
        reason,
        vocabularyText,
        reflectionsText,
      ]);
      const vectorQuality = Number(item.expanded_vector?.voiceWeight ?? weightsEntry.voiceWeight ?? 0);
      const porosity = normalizePorosity(inject.porosity);
      const resolvedVector = item.resolved_vector || item.expanded_vector || {};
      const resolvedQuality = Number(resolvedVector.voiceWeight ?? 0);
      const delta = resolvedQuality - vectorQuality;
      const phaseTiebreak = Number(item.phase_bits ?? 0) / 7;
      const checklistOverlap = keywordOverlap(normalizedText, [
        ...(item.checklist || []).flatMap((c: any) => Array.isArray(c) ? c : [String(c)]),
        item.phase_description || "",
      ]);
      const lineDiversity = new Set((lineStates || []).map((l: any) => l.ternary_state ?? l.yao_key ?? l.yao_label)).size;
      const relevance = Math.max(0, textScore + delta * 0.3 + porosity * 0.25 + resolvedQuality * 0.15 + phaseTiebreak * 0.05);

      return {
        item,
        rec,
        weightsEntry,
        reflectionsEntry,
        inject,
        category,
        action,
        relevance,
        resolvedVector,
        expandedVector: item.expanded_vector || {},
        phaseTemporal: item.phase_temporal || "",
        phasePolarity: item.phase_polarity || "",
        phaseDescription: item.phase_description || "",
        checklist: item.checklist || [],
        lineStates,
        yaoVocab,
        checklistOverlap,
        lineDiversity,
      };
    })
    .sort((a, b) => {
      const primary = b.relevance - a.relevance;
      if (Math.abs(primary) > 1e-9) return primary;
      const secondary = b.checklistOverlap - a.checklistOverlap;
      if (secondary !== 0) return secondary;
      return b.lineDiversity - a.lineDiversity;
    });

  const top = ranked[0] || null;
  const dominantId = top ? top.item.hexagram_id : (expanded[0]?.hexagram_id ?? 1);
  const dominantRec = top ? top.rec : registry[String(dominantId)] || {};
  const dominantCategory = top ? top.category : (dominantRec.category || "");
  const dominantAction = top ? top.action : (dominantRec.action || "");

  const pastRef = top ? (top.reflectionsEntry.past || top.item.reflections_past || "") : (reflections[String(dominantId)]?.past || "");
  const presentRef = top ? (top.reflectionsEntry.present || top.item.reflections_present || "") : (reflections[String(dominantId)]?.present || "");
  const futureRef = top ? (top.reflectionsEntry.future || top.item.reflections_future || "") : (reflections[String(dominantId)]?.future || "");

  const tongue: Tongue = {
    hexagram_id: dominantId,
    voice_weight: top ? Number(top.resolvedVector.voiceWeight ?? top.weightsEntry.voiceWeight ?? 0.5) : 0.5,
    coherence: top ? Number(top.resolvedVector.coherence ?? top.weightsEntry.coherence ?? 0.5) : 0.5,
    chaos: top ? Number(top.resolvedVector.chaos ?? top.weightsEntry.chaos ?? 0.3) : 0.3,
    whimsy: top ? Number(top.resolvedVector.whimsy ?? top.weightsEntry.whimsy ?? 0.2) : 0.2,
    dark_tone: top ? Number(top.resolvedVector.darkTone ?? top.weightsEntry.darkTone ?? 0.2) : 0.2,
    porosity: top ? Number(top.inject.porosity ?? 0.5) : 0.5,
    training_weight_vectors: top
      ? {
          voiceWeight: Number(top.resolvedVector.voiceWeight ?? top.weightsEntry.voiceWeight ?? 0.5),
          coherence: Number(top.resolvedVector.coherence ?? top.weightsEntry.coherence ?? 0.5),
          chaos: Number(top.resolvedVector.chaos ?? top.weightsEntry.chaos ?? 0.3),
          whimsy: Number(top.resolvedVector.whimsy ?? top.weightsEntry.whimsy ?? 0.2),
          darkTone: Number(top.resolvedVector.darkTone ?? top.weightsEntry.darkTone ?? 0.2),
        }
      : {
          voiceWeight: 0.5,
          coherence: 0.5,
          chaos: 0.3,
          whimsy: 0.2,
          darkTone: 0.2,
        },
    direction: classifyDirection(top ? (top.weightsEntry.trainingNotes || "") : ""),
    states: top
      ? {
          past: top.phaseTemporal === "past" ? top.phaseDescription : "",
          present: top.phaseTemporal === "present" ? top.phaseDescription : "",
          future: top.phaseTemporal === "future" ? top.phaseDescription : "",
        }
      : { past: "", present: "", future: "" },
    texts: {
      past: pastRef,
      present: presentRef,
      future: futureRef,
    },
  };

  const allHexagrams = ranked.map((rankedItem) => {
    const hexId = rankedItem.item.hexagram_id;
    const r2 = rankedItem.reflectionsEntry;
    const inject2 = rankedItem.inject;
    return {
      hexagram_id: hexId,
      name: rankedItem.rec.name || rankedItem.item.name || `Hexagram ${hexId}`,
      unicode: rankedItem.rec.unicode || rankedItem.item.hexagram_symbols?.unicode || "",
      binary: rankedItem.rec.binary || rankedItem.item.binary || rankedItem.item.hexagram_symbols?.binary || "",
      upper_trigram: rankedItem.rec.upper_trigram || rankedItem.item.hexagram_symbols?.upper_trigram || "",
      lower_trigram: rankedItem.rec.lower_trigram || rankedItem.item.hexagram_symbols?.lower_trigram || "",
      category: rankedItem.category,
      action: rankedItem.action,
      emotional_deltas: {
        voiceWeight: rankedItem.resolvedVector.voiceWeight ?? rankedItem.weightsEntry.voiceWeight ?? 0.5,
        coherence: rankedItem.resolvedVector.coherence ?? rankedItem.weightsEntry.coherence ?? 0.5,
        chaos: rankedItem.resolvedVector.chaos ?? rankedItem.weightsEntry.chaos ?? 0.3,
        whimsy: rankedItem.resolvedVector.whimsy ?? rankedItem.weightsEntry.whimsy ?? 0.2,
        darkTone: rankedItem.resolvedVector.darkTone ?? rankedItem.weightsEntry.darkTone ?? 0.2,
      },
      reflections: {
        past: r2.past || rankedItem.item.reflections_past || "",
        present: r2.present || rankedItem.item.reflections_present || "",
        future: r2.future || rankedItem.item.reflections_future || "",
      },
      inject_site: {
        ...inject2,
        porosity_norm: normalizePorosity(inject2?.porosity),
      },
      phase_temporal: rankedItem.phaseTemporal,
      phase_polarity: rankedItem.phasePolarity,
      phase_description: rankedItem.phaseDescription,
      phase_bits: rankedItem.item.phase_bits,
      resolved_vector: rankedItem.resolvedVector,
      expanded_vector: rankedItem.expandedVector,
      line_states: rankedItem.lineStates,
      yao_vocabulary: rankedItem.yaoVocab,
      checklist: rankedItem.checklist,
      sample_paths: rankedItem.item.sample_paths || [],
      tts_speaker_hint: chooseSpeaker(
        hexId,
        rankedItem.category,
        rankedItem.action,
        rankedItem.expandedVector || {},
        Number(inject2?.porosity ?? null)
      ),
      relevance_score: rankedItem.relevance,
      porosity_norm: normalizePorosity(inject2?.porosity),
      query_tokens: tokens,
    };
  });

  const reasoned = buildReasonedOutput(top, ranked, normalizedText, tokens, emotionalInput, sessionId, expanded, resolved, text);

  return {
    source: "worker-shotgun-expanded",
    emotional_input: emotionalInput,
    session_id: sessionId,
    total_hexagrams: allHexagrams.length,
    hexagram_sequence: allHexagrams.map((h) => h.name),
    all_hexagrams: allHexagrams,
    phase_temporal: top ? top.phaseTemporal : "all",
    phase_description: top ? top.phaseDescription : resolved.length ? `resolved from ${resolved.length} states` : "all 64 hexagrams returned; temporal resolution via /expand or local expand server",
    emotional_tongue: tongue,
    save_string: encodeTongue(tongue),
    tts_speaker_hint: chooseSpeaker(dominantId, dominantCategory, dominantAction, top?.expandedVector || {}, top ? Number(top.inject.porosity ?? null) : null),
    tts_category: dominantCategory,
    tts_action: dominantAction,
    query_tokens: tokens,
    resolved_count: resolved.length,
    expanded_count: expanded.length,
    ...reasoned,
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

    const traceId = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    const routeStart = Date.now();
    const routeKey = `${request.method} ${url.pathname}${url.search}`;

    function logRoute(status: number, extra: Record<string, unknown> = {}) {
      console.log(
        JSON.stringify({
          ts: Date.now(),
          trace_id: traceId,
          route: routeKey,
          status,
          ms: Date.now() - routeStart,
          ...extra,
        })
      );
    }

    if (url.pathname === "/health" && request.method === "GET") {
      logRoute(200);
      return Response.json({ status: "ok", service: "kingwen-oracle" });
    }

    if (url.pathname === "/message" && request.method === "GET") {
      logRoute(200, { path: "/message" });
      return new Response("King Wen Oracle", { status: 200 });
    }

    if (url.pathname === "/consult" && request.method === "POST") {
      try {
        const body = await request.json();
        const rawText =
          (typeof body.text === "string" && body.text.trim()) ||
          (typeof body.query === "string" && body.query.trim()) ||
          "";
        if (!rawText) {
          logRoute(400, { error: "missing_text", path: "/consult" });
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

        const ifIs = Array.isArray(body.if_is) ? body.if_is : Array.isArray(body.ifIs) ? body.ifIs : [];
        const ifIsNot = Array.isArray(body.if_is_not) ? body.if_is_not : Array.isArray(body.ifIsNot) ? body.ifIsNot : [];
        const result = consult(rawText, sessionId, emotionalInput, { if_is: ifIs, if_is_not: ifIsNot });
        // CHECKLIST ENFORCEMENT: validate consult output against Gates B3-B9, C1-C3
        assertValidOutput(result, "consult-endpoint");
        logRoute(200, {
          path: "/consult",
          session_id: sessionId,
          emotional_input: emotionalInput,
          total_hexagrams: result.total_hexagrams,
          dominant_id: result.all_hexagrams?.[0]?.hexagram_id ?? null,
        });
        return Response.json(result);
      } catch (err: any) {
        logRoute(500, { path: "/consult", error: err?.message || String(err) });
        return Response.json({ error: err?.message || String(err) }, { status: 500 });
      }
    }

    if (url.pathname === "/blueprint" && request.method === "POST") {
      try {
        const body = await request.json();
        const text = typeof body.text === "string" ? body.text.trim() : "";
        if (!text) {
          logRoute(400, { path: "/blueprint", error: "missing_text" });
          return Response.json({ error: "Missing text" }, { status: 400 });
        }
        const sessionId = typeof body.session_id === "string" ? body.session_id : "blueprint";
        const emotionalInput = typeof body.emotional_input === "number" ? body.emotional_input : 50;
        const result = consult(text, sessionId, emotionalInput, { if_is: [], if_is_not: [] });
        // CHECKLIST ENFORCEMENT: validate blueprint output against Gates B3-B9, C1-C3
        assertValidOutput(result, "blueprint-endpoint");
        logRoute(200, { path: "/blueprint", session_id: sessionId });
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
        logRoute(500, { path: "/blueprint", error: err?.message || String(err) });
        return Response.json({ error: err?.message || String(err) }, { status: 500 });
      }
    }

    if (url.pathname === "/random" && request.method === "GET") {
      const sessionId = String(Date.now());
      const result = consult("random", sessionId, 50, { if_is: [], if_is_not: [] });
      // CHECKLIST ENFORCEMENT: validate random output against Gates B3-B9, C1-C3
      assertValidOutput(result, "random-endpoint");
      logRoute(200, { path: "/random", session_id: sessionId });
      return Response.json(result);
    }

    if (url.pathname.startsWith("/v1/kingwen/avatar/") && request.method === "GET") {
      try {
        const sessionId = url.pathname.replace("/v1/kingwen/avatar/", "");
        const phase = (url.searchParams.get("phase") || "present").toLowerCase();
        const cacheKey = `avatar:${sessionId}:${phase}`;

        const cached = await env.KINGWEN_AVATAR_CACHE.get(cacheKey);
        if (cached) {
          logRoute(200, { path: url.pathname, session_id: sessionId, cache: "hit" });
          return new Response(cached, { headers: { "Content-Type": "application/json" } });
        }

        const payload = buildAvatarPayload(registry, weights, sessionId, phase);
        const body = JSON.stringify(payload);
        await env.KINGWEN_AVATAR_CACHE.put(cacheKey, body, { expirationTtl: 300 });
        logRoute(200, {
          path: url.pathname,
          session_id: sessionId,
          dominant_id: payload.dominant?.id ?? null,
          cache: "miss",
        });
        return new Response(body, { headers: { "Content-Type": "application/json" } });
      } catch (err: any) {
        logRoute(500, { path: url.pathname, error: err?.message || String(err) });
        return Response.json({ error: err?.message || String(err) }, { status: 500 });
      }
    }

    if (url.pathname === "/tts" && request.method === "POST") {
      try {
        const body = await request.json();
        const text = typeof body.text === "string" ? body.text.trim() : "";
        const sessionId =
          typeof body.session_id === "string" && body.session_id.trim()
            ? body.session_id.trim()
            : "openjarvis";
        let vector = body.vector || {};
        const porosityRaw =
          typeof body.porosity === "number" ? body.porosity : null;
        let porosity = porosityRaw;
        const trajectory =
          typeof body.trajectory === "string" ? body.trajectory : "";
        const agreeTemporal =
          typeof body.agree_temporal === "string" ? body.agree_temporal : "";
        const hexagramId = typeof body.hexagram_id === "number" ? body.hexagram_id : null;
        const category = typeof body.category === "string" ? body.category.trim() : "";
        const action = typeof body.action === "string" ? body.action.trim() : "";

        const explicitSpeaker =
          typeof body.speaker === "string" && body.speaker.trim()
            ? body.speaker.trim()
            : null;

        if (!text) {
          logRoute(400, { path: "/tts", error: "missing_text" });
          return Response.json({ error: "Missing text" }, { status: 400 });
        }

        // If hexagram_id provided but no vector, fetch real voicebox weights
        if (hexagramId !== null && Object.keys(vector).length === 0) {
          const vb = getVoiceboxVector(hexagramId);
          if (vb) {
            vector = vb.vector;
            // Use voicebox porosity if not explicitly provided
            if (porosity === null) {
              porosity = vb.porosity;
            }
          }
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
        const speaker = explicitSpeaker ?? chooseSpeaker(hexagramId, category, action, vector, porosity);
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
        if (hexagramId !== null) {
          headers.set("X-Kingwen-Hexagram", String(hexagramId));
        }

        logRoute(200, {
          path: "/tts",
          session_id: sessionId,
          compliance,
          violations,
          porosity,
          trajectory,
          agree_temporal: agreeTemporal || null,
          hexagram_id: hexagramId,
          vector_source: Object.keys(vector).length > 0 ? (hexagramId ? "voicebox" : "caller") : "none",
          audio_bytes: response instanceof Response ? response.headers.get("content-length") ?? "unknown" : "stream",
        });

        return new Response(response, { headers });
      } catch (err: any) {
        logRoute(500, { path: "/tts", error: err?.message || String(err) });
        return Response.json({ error: err?.message || String(err) }, { status: 500 });
      }
    }

    if (url.pathname === "/" && request.method === "GET") {
      try {
        const object = await env.kingwen_oracle_assets.get("index.html");
        if (!object) {
          return new Response("King Wen Oracle — no frontend asset", { status: 503 });
        }
        return new Response(object.body, {
          headers: { "Content-Type": "text/html", "Cache-Control": "no-cache" },
        });
      } catch {
        return new Response("King Wen Oracle", { status: 503 });
      }
    }

    if (url.pathname === "/widget" && request.method === "GET") {
      try {
        const object = await env.kingwen_oracle_assets.get("kingwen_512_oracle_widget.html");
        if (!object) {
          return new Response("Widget not found", { status: 404 });
        }
        return new Response(object.body, {
          headers: { "Content-Type": "text/html", "Cache-Control": "no-cache" },
        });
      } catch {
        return new Response("Widget unavailable", { status: 503 });
      }
    }

    if (url.pathname === "/favicon.ico" && request.method === "GET") {
      return new Response(null, { status: 204 });
    }

    if (url.pathname === "/__/routes" && request.method === "GET") {
      return Response.json({
        service: "kingwen-oracle",
        routes: [
          { method: "GET", path: "/" },
          { method: "GET", path: "/widget" },
          { method: "GET", path: "/health" },
          { method: "POST", path: "/consult" },
          { method: "POST", path: "/blueprint" },
          { method: "GET", path: "/random" },
          { method: "POST", path: "/tts" },
          { method: "GET", path: "/v1/kingwen/avatar/{session_id}" },
          { method: "POST", path: "/v1/kingwen/events" },
          { method: "GET", path: "/v1/kingwen/assets/{path}" },
          { method: "GET", path: "/ws" },
        ],
        bindings: {
          kv: "KINGWEN_AVATAR_CACHE",
          d1: "kingwen_oracle_db",
          r2: "kingwen_oracle_assets",
          do: "KINGWEN_SESSION",
          ai: "AI",
        },
        version: "2.0.0",
      });
    }

    if (url.pathname === "/v1/kingwen/events" && request.method === "POST") {
      try {
        const body = await request.json();
        const sessionId = typeof body.session_id === "string" ? body.session_id : "unknown";
        const eventType = typeof body.type === "string" ? body.type : "unknown";
        const payload = JSON.stringify(body.payload ?? {});
        await env.kingwen_oracle_db
          .prepare("INSERT INTO session_events (session_id, type, payload, created_at) VALUES (?, ?, ?, ?)")
          .bind(sessionId, eventType, payload, Date.now())
          .run();
        await env.kingwen_oracle_db
          .prepare("INSERT INTO consult_events (session_id, query, result, emotional_input, created_at) VALUES (?, ?, ?, ?, ?)")
          .bind(sessionId, "", payload, null, Date.now())
          .run();
        logRoute(200, { path: "/v1/kingwen/events", session_id: sessionId, event_type: eventType });
        return Response.json({ ok: true });
      } catch (err: any) {
        logRoute(500, { path: "/v1/kingwen/events", error: err?.message || String(err) });
        return Response.json({ error: err?.message || String(err) }, { status: 500 });
      }
    }

    if (url.pathname.startsWith("/v1/kingwen/assets/") && request.method === "GET") {
      try {
        const key = url.pathname.replace("/v1/kingwen/assets/", "");
        const object = await env.kingwen_oracle_assets.get(key);
        if (!object) {
          logRoute(404, { path: url.pathname, error: "asset_not_found" });
          return Response.json({ error: "Asset not found" }, { status: 404 });
        }
        const headers = new Headers();
        headers.set("Content-Type", object.httpMetadata?.contentType || "application/octet-stream");
        logRoute(200, { path: url.pathname, asset_key: key, size: object.size });
        return new Response(object.body, { headers });
      } catch (err: any) {
        logRoute(500, { path: url.pathname, error: err?.message || String(err) });
        return Response.json({ error: err?.message || String(err) }, { status: 500 });
      }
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

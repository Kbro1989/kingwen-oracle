/**
 * King Wen I Ching — Immutable Ternary Encoding Tables (TypeScript)
 * =================================================================
 * 3-bit trigrams × 3-bit trigrams × 3-bit phase = 9-bit encoding
 * 64 hexagrams × 8 phases = 512 total entries
 *
 * Generated from: kingwen_ternary_tables_complete.py @ 36d94eb
 * Port target: POG3 Sovereign Stack / Jarvis OS / King Wen Oracle
 * Bug fix: key scheme aligned to (phaseBits << 8) | hexagramId — verified against Python source
 */

// =============================================================================
// TYPES
// =============================================================================

export interface TrigramInfo {
  name: string;
  chinese: string;
  nature: string;
  attribute: string;
}

export interface PhaseInfo {
  temporal: string;
  polarity: string;
  description: string;
}

export interface HexagramBase {
  name: string;
  unicode: string;
  binaryBottomToTop: string;
  binaryTopToBottom: string;
  upperTrigram: string;
  lowerTrigram: string;
  upperIdx: number;
  lowerIdx: number;
  category: string;
  action: "ASSERT" | "YIELD" | "ADAPT" | "WAIT";
}

export interface EmotionalWeight {
  chaos: number;
  whimsy: number;
  darkTone: number;
  coherence: number;
  voiceWeight: number;
  trainingNotes: string;
}

export interface VoicePoolEntry {
  chaos: number;
  whimsy: number;
  darkTone: number;
  coherence: number;
  voiceWeight: number;
}

export interface PorosityLevel {
  label: string;
  window: readonly [number, number];
  description: string;
}

export interface InjectionSite {
  primaryPool: string;
  secondaryPool: string;
  porosity: number;
  reason: string;
}

export interface EncodingEntry {
  hexagramId: number;
  hexagramName: string;
  hexagramUnicode: string;
  upperTrigram: string;
  lowerTrigram: string;
  upperIdx: number;
  lowerIdx: number;
  phaseBits: number;
  phaseTemporal: string;
  phasePolarity: string;
  phaseDescription: string;
  phaseChangingLines: readonly number[];
  ternaryLinesTopToBottom: readonly number[];
  ternaryStr: string;
  category: string;
  action: string;
  chaos: number;
  whimsy: number;
  darkTone: number;
  coherence: number;
  voiceWeight: number;
  trainingNotes: string;
}

// =============================================================================
// IMMUTABLE TRIGRAM TABLES
// =============================================================================

export const TRIGRAM_INFO: Readonly<Record<string, TrigramInfo>> = {
  "000": { name: "Kun",  chinese: "坤", nature: "Earth",    attribute: "receptive" },
  "001": { name: "Gen",  chinese: "艮", nature: "Mountain", attribute: "still" },
  "010": { name: "Kan",  chinese: "坎", nature: "Water",    attribute: "abysmal" },
  "011": { name: "Xun",  chinese: "巽", nature: "Wind",     attribute: "gentle" },
  "100": { name: "Zhen", chinese: "震", nature: "Thunder",  attribute: "arousing" },
  "101": { name: "Li",   chinese: "離", nature: "Fire",     attribute: "clinging" },
  "110": { name: "Dui",  chinese: "兌", nature: "Lake",     attribute: "joyous" },
  "111": { name: "Qian", chinese: "乾", nature: "Heaven",   attribute: "creative" },
} as const;

export const TRIGRAM_TO_INDEX: Readonly<Record<string, number>> = {
  "000": 0, "001": 1, "010": 2, "011": 3,
  "100": 4, "101": 5, "110": 6, "111": 7,
} as const;

export const INDEX_TO_TRIGRAM: Readonly<Record<number, TrigramInfo>> = {
  0: TRIGRAM_INFO["000"], 1: TRIGRAM_INFO["001"],
  2: TRIGRAM_INFO["010"], 3: TRIGRAM_INFO["011"],
  4: TRIGRAM_INFO["100"], 5: TRIGRAM_INFO["101"],
  6: TRIGRAM_INFO["110"], 7: TRIGRAM_INFO["111"],
} as const;

// =============================================================================
// IMMUTABLE PHASE TABLES
// =============================================================================

export const PHASE_LINE_MAP: Readonly<Record<number, readonly number[]>> = {
  0b000: [],
  0b001: [1, 4],
  0b010: [2, 5],
  0b011: [1, 2, 4, 5],
  0b100: [3, 6],
  0b101: [1, 3, 4, 6],
  0b110: [2, 3, 5, 6],
  0b111: [1, 2, 3, 4, 5, 6],
} as const;

export const PHASE_INFO: Readonly<Record<number, PhaseInfo>> = {
  0b000: { temporal: "past",            polarity: "yin",      description: "completed, resolved, memory" },
  0b001: { temporal: "present",         polarity: "yang",     description: "active, manifest, now" },
  0b010: { temporal: "future",          polarity: "yao",      description: "potential, emerging, becoming" },
  0b011: { temporal: "transition",      polarity: "yin-yang", description: "changing, flux, threshold" },
  0b100: { temporal: "resolution",      polarity: "yang-yin", description: "settling, clarity, convergence" },
  0b101: { temporal: "dissolution",     polarity: "yin-yao",  description: "breaking, releasing, dispersal" },
  0b110: { temporal: "crystallization", polarity: "yang-yao", description: "forming, condensing, structure" },
  0b111: { temporal: "void",            polarity: "yao-yao",  description: "null, reset, origin" },
} as const;

// =============================================================================
// IMMUTABLE HEXAGRAM BASE DATA (64 entries)
// =============================================================================

export const HEXAGRAM_BASE: Readonly<Record<number, HexagramBase>> = {
  1:  { name: "The Creative",                    unicode: "䷀", binaryBottomToTop: "111111", binaryTopToBottom: "111111", upperTrigram: "Qian", upperIdx: 7, lowerTrigram: "Qian", lowerIdx: 7, category: "sovereign",    action: "ASSERT" },
  2:  { name: "The Receptive",                   unicode: "䷁", binaryBottomToTop: "000000", binaryTopToBottom: "000000", upperTrigram: "Kun",  upperIdx: 0, lowerTrigram: "Kun",  lowerIdx: 0, category: "transformer",  action: "YIELD" },
  3:  { name: "Difficulty at the Beginning",     unicode: "䷂", binaryBottomToTop: "010001", binaryTopToBottom: "100010", upperTrigram: "Zhen", upperIdx: 4, lowerTrigram: "Kan",  lowerIdx: 2, category: "dissipator",   action: "ADAPT" },
  4:  { name: "Youthful Folly",                  unicode: "䷃", binaryBottomToTop: "100010", binaryTopToBottom: "010001", upperTrigram: "Kan",  upperIdx: 2, lowerTrigram: "Gen",  lowerIdx: 1, category: "transformer",  action: "WAIT" },
  5:  { name: "Waiting",                         unicode: "䷄", binaryBottomToTop: "010111", binaryTopToBottom: "111010", upperTrigram: "Qian", upperIdx: 7, lowerTrigram: "Kan",  lowerIdx: 2, category: "dissipator",   action: "WAIT" },
  6:  { name: "Conflict",                        unicode: "䷅", binaryBottomToTop: "111010", binaryTopToBottom: "010111", upperTrigram: "Kan",  upperIdx: 2, lowerTrigram: "Qian", lowerIdx: 7, category: "transformer",  action: "ASSERT" },
  7:  { name: "The Army",                        unicode: "䷆", binaryBottomToTop: "000010", binaryTopToBottom: "010000", upperTrigram: "Kan",  upperIdx: 2, lowerTrigram: "Kun",  lowerIdx: 0, category: "sovereign",    action: "ASSERT" },
  8:  { name: "Holding Together",                unicode: "䷇", binaryBottomToTop: "010000", binaryTopToBottom: "000010", upperTrigram: "Kun",  upperIdx: 0, kin: 0, lowerTrigram: "Kan",  lowerIdx: 2, category: "transformer",  action: "YIELD" },
  9:  { name: "Taming Power of the Small",       unicode: "䷈", binaryBottomToTop: "110111", binaryTopToBottom: "111011", upperTrigram: "Qian", upperIdx: 7, lowerTrigram: "Xun",  lowerIdx: 3, category: "dissipator",   action: "ADAPT" },
  10: { name: "Treading",                        unicode: "䷉", binaryBottomToTop: "111011", binaryTopToBottom: "110111", upperTrigram: "Dui",  upperIdx: 6, lowerTrigram: "Qian", lowerIdx: 7, category: "sovereign",    action: "ADAPT" },
  11: { name: "Peace",                           unicode: "䷊", binaryBottomToTop: "000111", binaryTopToBottom: "111000", upperTrigram: "Qian", upperIdx: 7, lowerTrigram: "Kun",  lowerIdx: 0, category: "transformer",  action: "YIELD" },
  12: { name: "Standstill",                      unicode: "䷋", binaryBottomToTop: "111000", binaryTopToBottom: "000111", upperTrigram: "Kun",  upperIdx: 0, lowerTrigram: "Qian", lowerIdx: 7, category: "boundary",     action: "WAIT" },
  13: { name: "Fellowship with Men",             unicode: "䷌", binaryBottomToTop: "101111", binaryTopToBottom: "111101", upperTrigram: "Qian", upperIdx: 7, lowerTrigram: "Li",   lowerIdx: 5, category: "transformer",  action: "YIELD" },
  14: { name: "Possession in Great Measure",     unicode: "䷍", binaryBottomToTop: "111101", binaryTopToBottom: "101111", upperTrigram: "Li",   upperIdx: 5, lowerTrigram: "Qian", lowerIdx: 7, category: "sovereign",    action: "ASSERT" },
  15: { name: "Modesty",                         unicode: "䷎", binaryBottomToTop: "000100", binaryTopToBottom: "001000", upperTrigram: "Gen",  upperIdx: 1, lowerTrigram: "Kun",  lowerIdx: 0, category: "transformer",  action: "YIELD" },
  16: { name: "Enthusiasm",                      unicode: "䷏", binaryBottomToTop: "001000", binaryTopToBottom: "000100", upperTrigram: "Kun",  upperIdx: 0, lowerTrigram: "Zhen", lowerIdx: 4, category: "dissipator",   action: "ADAPT" },
  17: { name: "Following",                       unicode: "䷐", binaryBottomToTop: "100110", binaryTopToBottom: "011001", upperTrigram: "Dui",  upperIdx: 6, lowerTrigram: "Zhen", lowerIdx: 4, category: "transformer",  action: "YIELD" },
  18: { name: "Work on What Has Been Spoiled",   unicode: "䷑", binaryBottomToTop: "001100", binaryTopToBottom: "001100", upperTrigram: "Gen",  upperIdx: 1, lowerTrigram: "Xun",  lowerIdx: 3, category: "dissipator",   action: "ADAPT" },
  19: { name: "Approach",                        unicode: "䷒", binaryBottomToTop: "000011", binaryTopToBottom: "110000", upperTrigram: "Dui",  upperIdx: 6, lowerTrigram: "Kun",  lowerIdx: 0, category: "transformer",  action: "ASSERT" },
  20: { name: "Contemplation",                   unicode: "䷓", binaryBottomToTop: "110000", binaryTopToBottom: "000011", upperTrigram: "Xun",  upperIdx: 3, lowerTrigram: "Kun",  lowerIdx: 0, category: "boundary",     action: "WAIT" },
  21: { name: "Biting Through",                  unicode: "䷔", binaryBottomToTop: "101001", binaryTopToBottom: "100101", upperTrigram: "Li",   upperIdx: 5, lowerTrigram: "Zhen", lowerIdx: 4, category: "sovereign",    action: "ASSERT" },
  22: { name: "Grace",                           unicode: "䷕", binaryBottomToTop: "100101", binaryTopToBottom: "101001", upperTrigram: "Gen",  upperIdx: 1, lowerTrigram: "Li",   lowerIdx: 5, category: "transformer",  action: "YIELD" },
  23: { name: "Splitting Apart",                 unicode: "䷖", binaryBottomToTop: "000000", binaryTopToBottom: "000000", upperTrigram: "Gen",  upperIdx: 1, lowerTrigram: "Kun",  lowerIdx: 0, category: "boundary",     action: "WAIT" },
  24: { name: "Return",                          unicode: "䷗", binaryBottomToTop: "000001", binaryTopToBottom: "100000", upperTrigram: "Kun",  upperIdx: 0, lowerTrigram: "Zhen", lowerIdx: 4, category: "transformer",  action: "ADAPT" },
  25: { name: "Innocence",                       unicode: "䷘", binaryBottomToTop: "111001", binaryTopToBottom: "100111", upperTrigram: "Qian", upperIdx: 7, lowerTrigram: "Zhen", lowerIdx: 4, category: "sovereign",    action: "ASSERT" },
  26: { name: "Taming Power of the Great",       unicode: "䷙", binaryBottomToTop: "100111", binaryTopToBottom: "111001", upperTrigram: "Gen",  upperIdx: 1, lowerTrigram: "Qian", lowerIdx: 7, category: "sovereign",    action: "ASSERT" },
  27: { name: "The Corners of the Mouth",        unicode: "䷚", binaryBottomToTop: "100001", binaryTopToBottom: "100001", upperTrigram: "Gen",  upperIdx: 1, lowerTrigram: "Zhen", lowerIdx: 4, category: "transformer",  action: "YIELD" },
  28: { name: "Preponderance of the Great",      unicode: "䷛", binaryBottomToTop: "011110", binaryTopToBottom: "011110", upperTrigram: "Dui",  upperIdx: 6, lowerTrigram: "Xun",  lowerIdx: 3, category: "dissipator",   action: "ADAPT" },
  29: { name: "The Abysmal",                     unicode: "䷜", binaryBottomToTop: "010010", binaryTopToBottom: "010010", upperTrigram: "Kan",  upperIdx: 2, lowerTrigram: "Kan",  lowerIdx: 2, category: "boundary",     action: "WAIT" },
  30: { name: "The Clinging",                    unicode: "䷝", binaryBottomToTop: "101101", binaryTopToBottom: "101101", upperTrigram: "Li",   upperIdx: 5, lowerTrigram: "Li",   lowerIdx: 5, category: "transformer",  action: "YIELD" },
  31: { name: "Influence",                       unicode: "䷞", binaryBottomToTop: "001110", binaryTopToBottom: "011100", upperTrigram: "Dui",  upperIdx: 6, lowerTrigram: "Gen",  lowerIdx: 1, category: "transformer",  action: "YIELD" },
  32: { name: "Duration",                        unicode: "䷟", binaryBottomToTop: "001100", binaryTopToBottom: "001100", upperTrigram: "Zhen", upperIdx: 4, lowerTrigram: "Xun",  lowerIdx: 3, category: "transformer",  action: "ADAPT" },
  33: { name: "Retreat",                         unicode: "䷠", binaryBottomToTop: "111100", binaryTopToBottom: "001111", upperTrigram: "Qian", upperIdx: 7, lowerTrigram: "Gen",  lowerIdx: 1, category: "boundary",     action: "WAIT" },
  34: { name: "The Power of the Great",          unicode: "䷡", binaryBottomToTop: "001111", binaryTopToBottom: "111100", upperTrigram: "Zhen", upperIdx: 4, lowerTrigram: "Qian", lowerIdx: 7, category: "sovereign",    action: "ASSERT" },
  35: { name: "Progress",                        unicode: "䷢", binaryBottomToTop: "000101", binaryTopToBottom: "101000", upperTrigram: "Li",   upperIdx: 5, lowerTrigram: "Kun",  lowerIdx: 0, category: "transformer",  action: "ADAPT" },
  36: { name: "Darkening of the Light",          unicode: "䷣", binaryBottomToTop: "101000", binaryTopToBottom: "000101", upperTrigram: "Kun",  upperIdx: 0, lowerTrigram: "Li",   lowerIdx: 5, category: "boundary",     action: "WAIT" },
  37: { name: "The Family",                      unicode: "䷤", binaryBottomToTop: "110101", binaryTopToBottom: "101011", upperTrigram: "Xun",  upperIdx: 3, lowerTrigram: "Li",   lowerIdx: 5, category: "transformer",  action: "YIELD" },
  38: { name: "Opposition",                      unicode: "䷥", binaryBottomToTop: "101011", binaryTopToBottom: "110101", upperTrigram: "Li",   upperIdx: 5, lowerTrigram: "Dui",  lowerIdx: 6, category: "dissipator",   action: "ADAPT" },
  39: { name: "Obstruction",                     unicode: "䷦", binaryBottomToTop: "010100", binaryTopToBottom: "001010", upperTrigram: "Kan",  upperIdx: 2, lowerTrigram: "Gen",  lowerIdx: 1, category: "boundary",     action: "WAIT" },
  40: { name: "Deliverance",                     unicode: "䷧", binaryBottomToTop: "001010", binaryTopToBottom: "010100", upperTrigram: "Zhen", upperIdx: 4, lowerTrigram: "Kan",  lowerIdx: 2, category: "transformer",  action: "ADAPT" },
  41: { name: "Decrease",                        unicode: "䷨", binaryBottomToTop: "100011", binaryTopToBottom: "110001", upperTrigram: "Gen",  upperIdx: 1, lowerTrigram: "Dui",  lowerIdx: 6, category: "transformer",  action: "YIELD" },
  42: { name: "Increase",                        unicode: "䷩", binaryBottomToTop: "110001", binaryTopToBottom: "100011", upperTrigram: "Xun",  upperIdx: 3, lowerTrigram: "Zhen", lowerIdx: 4, category: "transformer",  action: "ASSERT" },
  43: { name: "Breakthrough",                    unicode: "䷪", binaryBottomToTop: "111110", binaryTopToBottom: "011111", upperTrigram: "Dui",  upperIdx: 6, lowerTrigram: "Qian", lowerIdx: 7, category: "sovereign",    action: "ASSERT" },
  44: { name: "Coming to Meet",                  unicode: "䷫", binaryBottomToTop: "011111", binaryTopToBottom: "111110", upperTrigram: "Qian", upperIdx: 7, lowerTrigram: "Xun",  lowerIdx: 3, category: "boundary",     action: "WAIT" },
  45: { name: "Gathering Together",              unicode: "䷬", binaryBottomToTop: "000110", binaryTopToBottom: "011000", upperTrigram: "Dui",  upperIdx: 6, lowerTrigram: "Kun",  lowerIdx: 0, category: "transformer",  action: "YIELD" },
  46: { name: "Pushing Upward",                  unicode: "䷭", binaryBottomToTop: "011000", binaryTopToBottom: "000110", upperTrigram: "Xun",  upperIdx: 3, lowerTrigram: "Zhen", lowerIdx: 4, category: "transformer",  action: "ADAPT" },
  47: { name: "Oppression",                      unicode: "䷮", binaryBottomToTop: "010110", binaryTopToBottom: "011010", upperTrigram: "Dui",  upperIdx: 6, lowerTrigram: "Kan",  lowerIdx: 2, category: "boundary",     action: "WAIT" },
  48: { name: "The Well",                        unicode: "䷯", binaryBottomToTop: "011010", binaryTopToBottom: "010110", upperTrigram: "Kan",  upperIdx: 2, lowerTrigram: "Xun",  lowerIdx: 3, category: "transformer",  action: "YIELD" },
  49: { name: "Revolution",                      unicode: "䷰", binaryBottomToTop: "101110", binaryTopToBottom: "011101", upperTrigram: "Dui",  upperIdx: 6, lowerTrigram: "Li",   lowerIdx: 5, category: "sovereign",    action: "ASSERT" },
  50: { name: "The Cauldron",                    unicode: "䷱", binaryBottomToTop: "011101", binaryTopToBottom: "101110", upperTrigram: "Li",   upperIdx: 5, lowerTrigram: "Xun",  lowerIdx: 3, category: "transformer",  action: "ADAPT" },
  51: { name: "The Arousing",                    unicode: "䷲", binaryBottomToTop: "001001", binaryTopToBottom: "100100", upperTrigram: "Zhen", upperIdx: 4, lowerTrigram: "Zhen", lowerIdx: 4, category: "sovereign",    action: "ASSERT" },
  52: { name: "Keeping Still",                   unicode: "䷳", binaryBottomToTop: "100100", binaryTopToBottom: "001001", upperTrigram: "Gen",  upperIdx: 1, lowerTrigram: "Gen",  lowerIdx: 1, category: "boundary",     action: "WAIT" },
  53: { name: "Development",                     unicode: "䷴", binaryBottomToTop: "001011", binaryTopToBottom: "110100", upperTrigram: "Xun",  upperIdx: 3, lowerTrigram: "Gen",  lowerIdx: 1, category: "transformer",  action: "ADAPT" },
  54: { name: "The Marrying Maiden",             unicode: "䷵", binaryBottomToTop: "110100", binaryTopToBottom: "001011", upperTrigram: "Zhen", upperIdx: 4, lowerTrigram: "Dui",  lowerIdx: 6, category: "dissipator",   action: "YIELD" },
  55: { name: "Abundance",                       unicode: "䷶", binaryBottomToTop: "001101", binaryTopToBottom: "101100", upperTrigram: "Zhen", upperIdx: 4, lowerTrigram: "Li",   lowerIdx: 5, category: "sovereign",    action: "ASSERT" },
  56: { name: "The Wanderer",                    unicode: "䷷", binaryBottomToTop: "101100", binaryTopToBottom: "001101", upperTrigram: "Li",   upperIdx: 5, lowerTrigram: "Gen",  lowerIdx: 1, category: "transformer",  action: "ADAPT" },
  57: { name: "The Gentle",                      unicode: "䷸", binaryBottomToTop: "011011", binaryTopToBottom: "011011", upperTrigram: "Xun",  upperIdx: 3, lowerTrigram: "Xun",  lowerIdx: 3, category: "transformer",  action: "YIELD" },
  58: { name: "The Joyous",                      unicode: "䷹", binaryBottomToTop: "110110", binaryTopToBottom: "110110", upperTrigram: "Dui",  upperIdx: 6, lowerTrigram: "Dui",  lowerIdx: 6, category: "transformer",  action: "YIELD" },
  59: { name: "Dispersion",                      unicode: "䷺", binaryBottomToTop: "010011", binaryTopToBottom: "110010", upperTrigram: "Xun",  upperIdx: 3, lowerTrigram: "Kan",  lowerIdx: 2, category: "dissipator",   action: "ADAPT" },
  60: { name: "Limitation",                      unicode: "䷻", binaryBottomToTop: "110010", binaryTopToBottom: "010011", upperTrigram: "Kan",  upperIdx: 2, lowerTrigram: "Dui",  lowerIdx: 6, category: "boundary",     action: "WAIT" },
  61: { name: "Inner Truth",                     unicode: "䷼", binaryBottomToTop: "110011", binaryTopToBottom: "110011", upperTrigram: "Dui",  upperIdx: 6, lowerTrigram: "Xun",  lowerIdx: 3, category: "transformer",  action: "YIELD" },
  62: { name: "Preponderance of the Small",      unicode: "䷽", binaryBottomToTop: "001000", binaryTopToBottom: "000100", upperTrigram: "Zhen", upperIdx: 4, lowerTrigram: "Gen",  lowerIdx: 1, category: "dissipator",   action: "WAIT" },
  63: { name: "After Completion",                unicode: "䷾", binaryBottomToTop: "010101", binaryTopToBottom: "101010", upperTrigram: "Kan",  upperIdx: 2, lowerTrigram: "Li",   lowerIdx: 5, category: "boundary",     action: "WAIT" },
  64: { name: "Before Completion",               unicode: "䷿", binaryBottomToTop: "101010", binaryTopToBottom: "010101", upperTrigram: "Li",   upperIdx: 5, lowerTrigram: "Kan",  lowerIdx: 2, category: "transformer",  action: "ADAPT" },
} as const;

// =============================================================================
// EMOTIONAL POOL + POROSITY + INJECTION SITES
// =============================================================================

export const EMOTIONAL_POOL: Readonly<Record<string, VoicePoolEntry>> = {
  "qwen_base":              { chaos: 0.1,  whimsy: 0.2,  darkTone: 0.05, coherence: 0.85, voiceWeight: 0.85 },
  "qwen_custom_voice":      { chaos: 0.1,  whimsy: 0.25, darkTone: 0.05, coherence: 0.9,  voiceWeight: 0.95 },
  "luxtts_cloned":          { chaos: 0.1,  whimsy: 0.2,  darkTone: 0.08, coherence: 0.88, voiceWeight: 0.88 },
  "chatterbox_turbo":       { chaos: 0.15, whimsy: 0.3,  darkTone: 0.1,  coherence: 0.8,  voiceWeight: 0.85 },
  "chatterbox_standard":    { chaos: 0.15, whimsy: 0.35, darkTone: 0.12, coherence: 0.78, voiceWeight: 0.82 },
  "tada_1b":                { chaos: 0.2,  whimsy: 0.3,  darkTone: 0.1,  coherence: 0.75, voiceWeight: 0.78 },
  "tada_3b":                { chaos: 0.15, whimsy: 0.25, darkTone: 0.08, coherence: 0.82, voiceWeight: 0.85 },
  "kokoro_82m":             { chaos: 0.2,  whimsy: 0.35, darkTone: 0.1,  coherence: 0.75, voiceWeight: 0.8 },
  "effect_robotic":         { chaos: 0.6,  whimsy: 0.1,  darkTone: 0.15, coherence: 0.7,  voiceWeight: 0.75 },
  "effect_radio":           { chaos: 0.15, whimsy: 0.1,  darkTone: 0.2,  coherence: 0.9,  voiceWeight: 0.82 },
  "effect_echo_chamber":    { chaos: 0.3,  whimsy: 0.5,  darkTone: 0.35, coherence: 0.6,  voiceWeight: 0.72 },
  "effect_deep_voice":      { chaos: 0.1,  whimsy: 0.15, darkTone: 0.55, coherence: 0.85, voiceWeight: 0.88 },
  "effect_chorus":          { chaos: 0.2,  whimsy: 0.6,  darkTone: 0.1,  coherence: 0.75, voiceWeight: 0.78 },
  "effect_reverb":          { chaos: 0.15, whimsy: 0.3,  darkTone: 0.4,  coherence: 0.65, voiceWeight: 0.75 },
  "effect_delay":           { chaos: 0.35, whimsy: 0.35, darkTone: 0.25, coherence: 0.6,  voiceWeight: 0.7 },
  "effect_compressor":      { chaos: 0.1,  whimsy: 0.1,  darkTone: 0.1,  coherence: 0.95, voiceWeight: 0.9 },
  "effect_gain_hot":        { chaos: 0.25, whimsy: 0.2,  darkTone: 0.15, coherence: 0.7,  voiceWeight: 0.92 },
  "effect_highpass":        { chaos: 0.1,  whimsy: 0.15, darkTone: 0.1,  coherence: 0.9,  voiceWeight: 0.85 },
  "effect_lowpass":         { chaos: 0.15, whimsy: 0.1,  darkTone: 0.5,  coherence: 0.7,  voiceWeight: 0.78 },
  "effect_pitch_up":        { chaos: 0.2,  whimsy: 0.7,  darkTone: 0.05, coherence: 0.7,  voiceWeight: 0.75 },
  "effect_pitch_down":      { chaos: 0.15, whimsy: 0.1,  darkTone: 0.6,  coherence: 0.8,  voiceWeight: 0.88 },
  "personality_compose":    { chaos: 0.3,  whimsy: 0.7,  darkTone: 0.15, coherence: 0.55, voiceWeight: 0.7 },
  "personality_rewrite":    { chaos: 0.15, whimsy: 0.3,  darkTone: 0.1,  coherence: 0.85, voiceWeight: 0.82 },
  "personality_authoritative": { chaos: 0.1, whimsy: 0.1, darkTone: 0.2, coherence: 0.95, voiceWeight: 0.95 },
  "personality_playful":    { chaos: 0.25, whimsy: 0.8,  darkTone: 0.05, coherence: 0.65, voiceWeight: 0.7 },
  "personality_dark":       { chaos: 0.3,  whimsy: 0.15, darkTone: 0.7,  coherence: 0.4,  voiceWeight: 0.55 },
  "personality_warm":       { chaos: 0.15, whimsy: 0.45, darkTone: 0.08, coherence: 0.88, voiceWeight: 0.82 },
  "voice_cloned":           { chaos: 0.15, whimsy: 0.25, darkTone: 0.1,  coherence: 0.85, voiceWeight: 0.88 },
  "voice_preset":           { chaos: 0.1,  whimsy: 0.2,  darkTone: 0.08, coherence: 0.9,  voiceWeight: 0.92 },
  "voice_designed":         { chaos: 0.2,  whimsy: 0.5,  darkTone: 0.15, coherence: 0.7,  voiceWeight: 0.75 },
  "size_0.6B":              { chaos: 0.2,  whimsy: 0.3,  darkTone: 0.12, coherence: 0.75, voiceWeight: 0.78 },
  "size_1.7B":              { chaos: 0.15, whimsy: 0.25, darkTone: 0.08, coherence: 0.82, voiceWeight: 0.88 },
  "size_3B":                { chaos: 0.12, whimsy: 0.2,  darkTone: 0.06, coherence: 0.88, voiceWeight: 0.92 },
  "size_4B":                { chaos: 0.1,  whimsy: 0.15, darkTone: 0.05, coherence: 0.92, voiceWeight: 0.95 },
  "lang_english":             { chaos: 0.15, whimsy: 0.3,  darkTone: 0.1,  coherence: 0.82, voiceWeight: 0.85 },
  "lang_chinese":             { chaos: 0.1,  whimsy: 0.2,  darkTone: 0.15, coherence: 0.88, voiceWeight: 0.9 },
  "lang_japanese":            { chaos: 0.2,  whimsy: 0.5,  darkTone: 0.1,  coherence: 0.75, voiceWeight: 0.78 },
  "lang_korean":              { chaos: 0.15, whimsy: 0.35, darkTone: 0.12, coherence: 0.8,  voiceWeight: 0.85 },
  "lang_german":              { chaos: 0.1,  whimsy: 0.15, darkTone: 0.2,  coherence: 0.92, voiceWeight: 0.9 },
  "lang_french":              { chaos: 0.2,  whimsy: 0.5,  darkTone: 0.1,  coherence: 0.75, voiceWeight: 0.82 },
  "lang_spanish":             { chaos: 0.2,  whimsy: 0.4,  darkTone: 0.1,  coherence: 0.78, voiceWeight: 0.85 },
  "voice_silent":             { chaos: 0.0,  whimsy: 0.0,  darkTone: 0.0,  coherence: 1.0,  voiceWeight: 0.0 },
  "voice_narrator":           { chaos: 0.1,  whimsy: 0.15, darkTone: 0.1,  coherence: 0.95, voiceWeight: 0.92 },
  "voice_character":          { chaos: 0.3,  whimsy: 0.6,  darkTone: 0.15, coherence: 0.6,  voiceWeight: 0.72 },
  "voice_announcer":          { chaos: 0.1,  whimsy: 0.1,  darkTone: 0.1,  coherence: 0.95, voiceWeight: 0.95 },
  "voice_whisper":            { chaos: 0.1,  whimsy: 0.2,  darkTone: 0.3,  coherence: 0.7,  voiceWeight: 0.6 },
  "voice_shout":              { chaos: 0.7,  whimsy: 0.3,  darkTone: 0.4,  coherence: 0.3,  voiceWeight: 0.95 },
  "voice_warmth":             { chaos: 0.15, whimsy: 0.45, darkTone: 0.08, coherence: 0.88, voiceWeight: 0.82 },
  "voice_clarity":            { chaos: 0.1,  whimsy: 0.1,  darkTone: 0.1,  coherence: 0.95, voiceWeight: 0.9 },
  "voice_edge":               { chaos: 0.35, whimsy: 0.25, darkTone: 0.3,  coherence: 0.55, voiceWeight: 0.68 },
  "voice_resonance":          { chaos: 0.1,  whimsy: 0.15, darkTone: 0.05, coherence: 0.93, voiceWeight: 0.88 },
  "voice_subtlety":           { chaos: 0.1,  whimsy: 0.2,  darkTone: 0.15, coherence: 0.85, voiceWeight: 0.78 },
  "voice_impact":             { chaos: 0.3,  whimsy: 0.2,  darkTone: 0.2,  coherence: 0.7,  voiceWeight: 0.9 },
  "voice_amplify":            { chaos: 0.2,  whimsy: 0.3,  darkTone: 0.1,  coherence: 0.7,  voiceWeight: 0.92 },
  "voice_distance":           { chaos: 0.15, whimsy: 0.1,  darkTone: 0.3,  coherence: 0.8,  voiceWeight: 0.7 },
  "voice_freedom":            { chaos: 0.2,  whimsy: 0.5,  darkTone: 0.05, coherence: 0.7,  voiceWeight: 0.82 },
  "voice_steady":             { chaos: 0.1,  whimsy: 0.1,  darkTone: 0.1,  coherence: 0.92, voiceWeight: 0.85 },
  "voice_forward":            { chaos: 0.2,  whimsy: 0.3,  darkTone: 0.05, coherence: 0.8,  voiceWeight: 0.88 },
  "voice_lift":               { chaos: 0.15, whimsy: 0.35, darkTone: 0.08, coherence: 0.82, voiceWeight: 0.85 },
  "voice_depth":              { chaos: 0.1,  whimsy: 0.15, darkTone: 0.5,  coherence: 0.85, voiceWeight: 0.88 },
  "voice_reflection":         { chaos: 0.1,  whimsy: 0.15, darkTone: 0.05, coherence: 0.93, voiceWeight: 0.88 },
  "voice_transparency":       { chaos: 0.1,  whimsy: 0.2,  darkTone: 0.05, coherence: 0.92, voiceWeight: 0.88 },
  "voice_sustain":            { chaos: 0.1,  whimsy: 0.1,  darkTone: 0.1,  coherence: 0.9,  voiceWeight: 0.85 },
  "voice_direction":          { chaos: 0.2,  whimsy: 0.25, darkTone: 0.1,  coherence: 0.8,  voiceWeight: 0.85 },
  "voice_natural":            { chaos: 0.15, whimsy: 0.25, darkTone: 0.1,  coherence: 0.85, voiceWeight: 0.85 },
  "voice_raw":                { chaos: 0.3,  whimsy: 0.4,  darkTone: 0.2,  coherence: 0.55, voiceWeight: 0.7 },
} as const;

export const POROSITY_LEVELS: Readonly<Record<number, PorosityLevel>> = {
  0: { label: "sealed",       window: [0.0, 0.05], description: "no bleed, rigid boundary" },
  1: { label: "porous_min",   window: [0.05, 0.2], description: "minimal exchange, tight control" },
  2: { label: "balanced",     window: [0.2, 0.5],  description: "equal input/output, standard flow" },
  3: { label: "porous_open",  window: [0.5, 0.8],  description: "high bleed, loose boundary" },
  4: { label: "porous_max",   window: [0.8, 1.0],  description: "full saturation, boundary collapse" },
} as const;

export const HEXAGRAM_INJECTION_SITE: Readonly<Record<number, InjectionSite>> = {
  1:  { primaryPool: "genesis_spark",      secondaryPool: "void_origin",         porosity: 1, reason: "pure yang creative origin" },
  2:  { primaryPool: "earthy_patience",    secondaryPool: "void_origin",         porosity: 1, reason: "pure yin receptive vastness" },
  3:  { primaryPool: "birth_chaos",        secondaryPool: "naive_curiosity",     porosity: 3, reason: "thunder below water, fragmented beginning" },
  4:  { primaryPool: "naive_curiosity",    secondaryPool: "gentle_restraint",    porosity: 2, reason: "mountain over water, learning boundary" },
  5:  { primaryPool: "gathered_force",     secondaryPool: "measured_restraint",  porosity: 1, reason: "water over heaven, disciplined patience" },
  6:  { primaryPool: "adversarial_sharp",  secondaryPool: "decisive_resolution", porosity: 4, reason: "heaven over water, forced truth" },
  7:  { primaryPool: "hierarchical_command", secondaryPool: "earthy_patience",   porosity: 0, reason: "earth over water, disciplined army" },
  8:  { primaryPool: "warm_cooperation",   secondaryPool: "harmonic_flow",       porosity: 2, reason: "water over earth, affinity union" },
  9:  { primaryPool: "gentle_restraint",   secondaryPool: "adaptive_following",    porosity: 2, reason: "wind over heaven, subtle influence" },
  10: { primaryPool: "cautious_confidence", secondaryPool: "advancing_clarity",  porosity: 2, reason: "heaven over lake, measured risk" },
  11: { primaryPool: "harmonic_flow",      secondaryPool: "earthy_patience",       porosity: 1, reason: "earth over heaven, ideal union" },
  12: { primaryPool: "stagnant_blockage",  secondaryPool: "hierarchical_command", porosity: 4, reason: "heaven over earth, great rejection" },
  13: { primaryPool: "allied_collective",  secondaryPool: "decisive_resolution",   porosity: 2, reason: "fire over heaven, fellowship" },
  14: { primaryPool: "abundant_wisdom",    secondaryPool: "genesis_spark",         porosity: 1, reason: "heaven over fire, great possession" },
  15: { primaryPool: "quiet_strength",     secondaryPool: "earthy_patience",       porosity: 1, reason: "mountain over earth, modesty" },
  16: { primaryPool: "collective_energy",  secondaryPool: "advancing_clarity",     porosity: 3, reason: "earth over thunder, enthusiasm" },
  17: { primaryPool: "adaptive_following", secondaryPool: "warm_cooperation",      porosity: 2, reason: "lake over thunder, following wave" },
  18: { primaryPool: "confronting_rot",    secondaryPool: "excess_weight",         porosity: 3, reason: "mountain over wind, decay repair" },
  19: { primaryPool: "seasonal_turning",   secondaryPool: "harmonic_flow",         porosity: 2, reason: "lake over earth, approaching season" },
  20: { primaryPool: "pattern_watching",   secondaryPool: "measured_restraint",    porosity: 1, reason: "earth over wind, contemplative watching" },
  21: { primaryPool: "decisive_cutting",   secondaryPool: "adversarial_sharp",     porosity: 4, reason: "fire over thunder, biting through" },
  22: { primaryPool: "ornamental_form",    secondaryPool: "soft_persistence",      porosity: 2, reason: "mountain over fire, graceful form" },
  23: { primaryPool: "collapsing_structure", secondaryPool: "inner_light_obscured", porosity: 4, reason: "mountain over earth, splitting apart" },
  24: { primaryPool: "renewal_light",      secondaryPool: "earthy_patience",       porosity: 2, reason: "earth over thunder, returning light" },
  25: { primaryPool: "spontaneous_nature", secondaryPool: "genesis_spark",         porosity: 1, reason: "heaven over thunder, innocence" },
  26: { primaryPool: "restrained_storage", secondaryPool: "quiet_strength",        porosity: 1, reason: "mountain over heaven, taming great power" },
  27: { primaryPool: "sustaining_nourishment", secondaryPool: "earthy_patience",   porosity: 2, reason: "mountain over thunder, nourishment" },
  28: { primaryPool: "excess_weight",      secondaryPool: "deep_test",             porosity: 4, reason: "lake over wind, great preponderance" },
  29: { primaryPool: "deep_test",          secondaryPool: "persistent_clarity",    porosity: 4, reason: "water over water, abysmal repetition" },
  30: { primaryPool: "persistent_clarity", secondaryPool: "attractive_pull",       porosity: 2, reason: "fire over fire, clinging illumination" },
  31: { primaryPool: "attractive_pull",    secondaryPool: "harmonic_flow",         porosity: 2, reason: "lake over mountain, influential pull" },
  32: { primaryPool: "enduring_rhythm",    secondaryPool: "gradual_patience",      porosity: 1, reason: "thunder over wind, duration" },
  33: { primaryPool: "strategic_withdrawal", secondaryPool: "earthy_patience",     porosity: 2, reason: "heaven over mountain, retreat" },
  34: { primaryPool: "unstoppable_momentum", secondaryPool: "genesis_spark",      porosity: 3, reason: "thunder over heaven, great power" },
  35: { primaryPool: "advancing_clarity",  secondaryPool: "seasonal_turning",      porosity: 2, reason: "fire over earth, progress" },
  36: { primaryPool: "inner_light_obscured", secondaryPool: "excess_weight",       porosity: 4, reason: "earth over fire, darkening" },
  37: { primaryPool: "structural_bonds",   secondaryPool: "warm_cooperation",    porosity: 1, reason: "wind over fire, family structure" },
  38: { primaryPool: "polar_opposition",   secondaryPool: "adversarial_sharp",     porosity: 3, reason: "fire over lake, opposition" },
  39: { primaryPool: "obstructed_path",    secondaryPool: "deep_test",             porosity: 4, reason: "water over mountain, blockage" },
  40: { primaryPool: "liberation_burst",   secondaryPool: "renewal_light",         porosity: 3, reason: "thunder over water, release" },
  41: { primaryPool: "measured_surrender", secondaryPool: "quiet_strength",        porosity: 2, reason: "mountain over lake, decrease" },
  42: { primaryPool: "expansive_growth",   secondaryPool: "collective_energy",     porosity: 2, reason: "wind over thunder, increase" },
  43: { primaryPool: "breakthrough_force", secondaryPool: "unstoppable_momentum",    porosity: 3, reason: "lake over heaven, decisive breakthrough" },
  44: { primaryPool: "tempting_encounter", secondaryPool: "attractive_pull",       porosity: 4, reason: "heaven over wind, dangerous meeting" },
  45: { primaryPool: "gathering_tribe",    secondaryPool: "allied_collective",     porosity: 2, reason: "lake over earth, collective gathering" },
  46: { primaryPool: "ascending_push",     secondaryPool: "advancing_clarity",       porosity: 2, reason: "wind over thunder, pushing upward" },
  47: { primaryPool: "exhausted_confine",  secondaryPool: "deep_test",               porosity: 4, reason: "lake over water, oppression" },
  48: { primaryPool: "communal_source",    secondaryPool: "warm_cooperation",        porosity: 2, reason: "water over wind, the well" },
  49: { primaryPool: "revolutionary_fire", secondaryPool: "decisive_cutting",        porosity: 4, reason: "lake over fire, revolution" },
  50: { primaryPool: "alchemical_vessel",  secondaryPool: "sustaining_nourishment",  porosity: 2, reason: "fire over wind, the cauldron" },
  51: { primaryPool: "shocking_arousal",   secondaryPool: "genesis_spark",         porosity: 3, reason: "thunder over thunder, shock" },
  52: { primaryPool: "mountain_stillness", secondaryPool: "quiet_strength",        porosity: 1, reason: "mountain over mountain, keeping still" },
  53: { primaryPool: "gradual_progress",   secondaryPool: "pattern_watching",        porosity: 2, reason: "wind over mountain, development" },
  54: { primaryPool: "unripe_union",       secondaryPool: "naive_curiosity",       porosity: 3, reason: "thunder over lake, marrying maiden" },
  55: { primaryPool: "peak_abundance",     secondaryPool: "abundant_wisdom",       porosity: 3, reason: "thunder over fire, abundance" },
  56: { primaryPool: "wandering_traveler", secondaryPool: "adaptive_following",    porosity: 2, reason: "fire over mountain, the wanderer" },
  57: { primaryPool: "permeating_gentle",  secondaryPool: "soft_persistence",        porosity: 2, reason: "wind over wind, gentle penetration" },
  58: { primaryPool: "open_joy",           secondaryPool: "warm_cooperation",        porosity: 2, reason: "lake over lake, joyous openness" },
  59: { primaryPool: "dispersing_fog",     secondaryPool: "liberation_burst",        porosity: 3, reason: "wind over water, dispersion" },
  60: { primaryPool: "hard_limit",         secondaryPool: "measured_restraint",      porosity: 1, reason: "water over lake, limitation" },
  61: { primaryPool: "inner_sincerity",    secondaryPool: "quiet_strength",          porosity: 2, reason: "lake over wind, inner truth" },
  62: { primaryPool: "small_preponderance", secondaryPool: "cautious_confidence",  porosity: 3, reason: "thunder over mountain, small excess" },
  63: { primaryPool: "completed_cycle",    secondaryPool: "harmonic_flow",           porosity: 1, reason: "water over fire, after completion" },
  64: { primaryPool: "incomplete_cycle",   secondaryPool: "birth_chaos",             porosity: 3, reason: "fire over water, before completion" },
} as const;

// =============================================================================
// IMMUTABLE EMOTIONAL WEIGHTS (64 hexagrams)
// =============================================================================

export const EMOTIONAL_WEIGHTS: Readonly<Record<number, EmotionalWeight>> = {
  1:  { chaos: 0.05, whimsy: 0.15, darkTone: 0.0,  coherence: 0.98, voiceWeight: 0.95, trainingNotes: "Pure yang — sovereign command voice. Absolute clarity, zero hesitation. The Creative speaks with the weight of genesis." },
  2:  { chaos: 0.05, whimsy: 0.1,  darkTone: 0.05, coherence: 0.95, voiceWeight: 0.85, trainingNotes: "Pure yin — receptive, yielding, vast. The Receptive holds space without forcing. Earth-tone patience." },
  3:  { chaos: 0.65, whimsy: 0.35, darkTone: 0.45, coherence: 0.35, voiceWeight: 0.55, trainingNotes: "Thunder below water — birth chaos. Difficulty at the Beginning is fragmented, stumbling, finding footing." },
  4:  { chaos: 0.3,  whimsy: 0.75, darkTone: 0.15, coherence: 0.65, voiceWeight: 0.7,  trainingNotes: "Mountain over water — the student. Youthful Folly is curious, naive, eager to learn. Playful but unfocused." },
  5:  { chaos: 0.1,  whimsy: 0.25, darkTone: 0.1,  coherence: 0.9,  voiceWeight: 0.8,  trainingNotes: "Water over heaven — patience as discipline. Waiting is not passive; it is the gathering of force before release." },
  6:  { chaos: 0.75, whimsy: 0.2,  darkTone: 0.6,  coherence: 0.3,  voiceWeight: 0.5,  trainingNotes: "Heaven over water — clash of wills. Conflict is sharp, adversarial, truth forced through opposition." },
  7:  { chaos: 0.08, whimsy: 0.08, darkTone: 0.25, coherence: 0.97, voiceWeight: 0.95, trainingNotes: "Earth over water — the army. Disciplined, hierarchical, unwavering. The commander speaks once and is obeyed." },
  8:  { chaos: 0.15, whimsy: 0.45, darkTone: 0.08, coherence: 0.88, voiceWeight: 0.82, trainingNotes: "Water over earth — union through affinity. Holding Together is cooperative, warm, finding common ground." },
  9:  { chaos: 0.35, whimsy: 0.55, darkTone: 0.15, coherence: 0.6,  voiceWeight: 0.68, trainingNotes: "Wind over heaven — gentle restraint. Taming Power of the Small is subtle influence, soft persistence." },
  10: { chaos: 0.25, whimsy: 0.3,  darkTone: 0.3,  coherence: 0.82, voiceWeight: 0.85, trainingNotes: "Heaven over lake — walking on thin ice. Treading is cautious confidence, measured risk, knowing the danger." },
  11: { chaos: 0.05, whimsy: 0.2,  darkTone: 0.0,  coherence: 0.95, voiceWeight: 0.88, trainingNotes: "Earth over heaven — ideal union. Peace is the harmonic flow of opposites in perfect balance." },
  12: { chaos: 0.7,  whimsy: 0.1,  darkTone: 0.5,  coherence: 0.25, voiceWeight: 0.4,  trainingNotes: "Heaven over earth — great rejection. Standstill is stagnant blockage, the wall between worlds." },
  13: { chaos: 0.2,  whimsy: 0.4,  darkTone: 0.15, coherence: 0.85, voiceWeight: 0.8,  trainingNotes: "Fire over heaven — fellowship. Fellowship with Men is allied collective, shared purpose, burning bright together." },
  14: { chaos: 0.1,  whimsy: 0.25, darkTone: 0.05, coherence: 0.92, voiceWeight: 0.9,  trainingNotes: "Heaven over fire — great possession. Abundant wisdom held with sovereign confidence." },
  15: { chaos: 0.1,  whimsy: 0.15, darkTone: 0.05, coherence: 0.93, voiceWeight: 0.85, trainingNotes: "Mountain over earth — modesty. Quiet strength requires no announcement. The mountain does not shout." },
  16: { chaos: 0.5,  whimsy: 0.6,  darkTone: 0.2,  coherence: 0.5,  voiceWeight: 0.65, trainingNotes: "Earth over thunder — enthusiasm. Collective energy, shared excitement, the drumbeat of gathering." },
  17: { chaos: 0.3,  whimsy: 0.5,  darkTone: 0.1,  coherence: 0.7,  voiceWeight: 0.72, trainingNotes: "Lake over thunder — following. Adaptive following is riding the wave, not controlling it." },
  18: { chaos: 0.55, whimsy: 0.25, darkTone: 0.4,  coherence: 0.4,  voiceWeight: 0.55, trainingNotes: "Mountain over wind — decay repair. Confronting rot is necessary surgery, painful but healing." },
  19: { chaos: 0.2,  whimsy: 0.35, darkTone: 0.08, coherence: 0.82, voiceWeight: 0.78, trainingNotes: "Lake over earth — approaching season. Seasonal turning, the first hint of change on the wind." },
  20: { chaos: 0.15, whimsy: 0.2,  darkTone: 0.1,  coherence: 0.9,  voiceWeight: 0.85, trainingNotes: "Earth over wind — contemplative watching. Pattern watching is patient observation without intervention." },
  21: { chaos: 0.6,  whimsy: 0.15, darkTone: 0.55, coherence: 0.45, voiceWeight: 0.6,  trainingNotes: "Fire over thunder — biting through. Decisive cutting, the lightning strike of judgment." },
  22: { chaos: 0.2,  whimsy: 0.55, darkTone: 0.1,  coherence: 0.75, voiceWeight: 0.72, trainingNotes: "Mountain over fire — graceful form. Ornamental form is beauty with structure, art that endures." },
  23: { chaos: 0.8,  whimsy: 0.05, darkTone: 0.7,  coherence: 0.15, voiceWeight: 0.3,  trainingNotes: "Mountain over earth — splitting apart. Collapsing structure, the inevitable fall, do not resist the avalanche." },
  24: { chaos: 0.25, whimsy: 0.3,  darkTone: 0.1,  coherence: 0.8,  voiceWeight: 0.75, trainingNotes: "Earth over thunder — returning light. Renewal light, the turning of the cycle, hope in the dark." },
  25: { chaos: 0.15, whimsy: 0.4,  darkTone: 0.05, coherence: 0.88, voiceWeight: 0.82, trainingNotes: "Heaven over thunder — innocence. Spontaneous nature, unburdened by strategy, the pure act." },
  26: { chaos: 0.12, whimsy: 0.12, darkTone: 0.2,  coherence: 0.95, voiceWeight: 0.92, trainingNotes: "Mountain over heaven — taming great power. Restrained storage, the volcano capped, force held in reserve." },
  27: { chaos: 0.2,  whimsy: 0.3,  darkTone: 0.15, coherence: 0.85, voiceWeight: 0.8,  trainingNotes: "Mountain over thunder — nourishment. Sustaining nourishment, feeding the self and others." },
  28: { chaos: 0.7,  whimsy: 0.2,  darkTone: 0.5,  coherence: 0.3,  voiceWeight: 0.45, trainingNotes: "Lake over wind — great preponderance. Excess weight, the beam that groans, the moment before snap." },
  29: { chaos: 0.85, whimsy: 0.1,  darkTone: 0.75, coherence: 0.2,  voiceWeight: 0.35, trainingNotes: "Water over water — abysmal repetition. Deep test, the dark mirror, facing the same abyss again." },
  30: { chaos: 0.2,  whimsy: 0.3,  darkTone: 0.25, coherence: 0.85, voiceWeight: 0.8,  trainingNotes: "Fire over fire — clinging illumination. Persistent clarity, the lamp that burns through the night." },
  31: { chaos: 0.3,  whimsy: 0.45, darkTone: 0.15, coherence: 0.75, voiceWeight: 0.78, trainingNotes: "Lake over mountain — influential pull. Attractive pull, the magnetism of genuine influence." },
  32: { chaos: 0.15, whimsy: 0.2,  darkTone: 0.12, coherence: 0.9,  voiceWeight: 0.88, trainingNotes: "Thunder over wind — duration. Enduring rhythm, the heartbeat that outlasts the storm." },
  33: { chaos: 0.35, whimsy: 0.15, darkTone: 0.35, coherence: 0.65, voiceWeight: 0.6,  trainingNotes: "Heaven over mountain — retreat. Strategic withdrawal is not defeat; it is the chess move that wins later." },
  34: { chaos: 0.45, whimsy: 0.35, darkTone: 0.3,  coherence: 0.55, voiceWeight: 0.7,  trainingNotes: "Thunder over heaven — great power. Unstoppable momentum, the charging bull, clear the path." },
  35: { chaos: 0.2,  whimsy: 0.3,  darkTone: 0.1,  coherence: 0.85, voiceWeight: 0.82, trainingNotes: "Fire over earth — progress. Advancing clarity, the sunrise that cannot be denied." },
  36: { chaos: 0.75, whimsy: 0.1,  darkTone: 0.65, coherence: 0.25, voiceWeight: 0.4,  trainingNotes: "Earth over fire — darkening. Inner light obscured, the eclipse, faith tested by shadow." },
  37: { chaos: 0.15, whimsy: 0.35, darkTone: 0.1,  coherence: 0.88, voiceWeight: 0.8,  trainingNotes: "Wind over fire — family structure. Structural bonds, the weave that holds through fire." },
  38: { chaos: 0.6,  whimsy: 0.25, darkTone: 0.5,  coherence: 0.4,  voiceWeight: 0.5,  trainingNotes: "Fire over lake — opposition. Polar opposition, the mirror that argues back." },
  39: { chaos: 0.7,  whimsy: 0.08, darkTone: 0.6,  coherence: 0.3,  voiceWeight: 0.42, trainingNotes: "Water over mountain — obstruction. Obstructed path, the boulder in the stream, find another way." },
  40: { chaos: 0.55, whimsy: 0.45, darkTone: 0.3,  coherence: 0.5,  voiceWeight: 0.6,  trainingNotes: "Thunder over water — deliverance. Liberation burst, the dam breaking, flood of relief." },
  41: { chaos: 0.25, whimsy: 0.2,  darkTone: 0.2,  coherence: 0.82, voiceWeight: 0.78, trainingNotes: "Mountain over lake — decrease. Measured surrender, the wise loss that enables greater gain." },
  42: { chaos: 0.2,  whimsy: 0.4,  darkTone: 0.08, coherence: 0.88, voiceWeight: 0.85, trainingNotes: "Wind over thunder — increase. Expansive growth, the seedling that becomes forest." },
  43: { chaos: 0.5,  whimsy: 0.2,  darkTone: 0.4,  coherence: 0.6,  voiceWeight: 0.72, trainingNotes: "Lake over heaven — breakthrough. Breakthrough force, the final push that shatters the barrier." },
  44: { chaos: 0.65, whimsy: 0.4,  darkTone: 0.5,  coherence: 0.35, voiceWeight: 0.48, trainingNotes: "Heaven over wind — coming to meet. Tempting encounter, the stranger at the gate, beware the flattering tongue." },
  45: { chaos: 0.2,  whimsy: 0.4,  darkTone: 0.05, coherence: 0.8,  voiceWeight: 0.8,  trainingNotes: "Lake over earth — gathering. Gathering Together is assembly, the king receiving his people, collective purpose." },
  46: { chaos: 0.25, whimsy: 0.3,  darkTone: 0.05, coherence: 0.82, voiceWeight: 0.82, trainingNotes: "Earth over wind — pushing upward. Pushing Upward is steady ascent, the tree growing from earth to heaven." },
  47: { chaos: 0.7,  whimsy: 0.05, darkTone: 0.6,  coherence: 0.2,  voiceWeight: 0.4,  trainingNotes: "Lake over water — oppression. Oppression is exhaustion, the well run dry, the spirit tested to breaking." },
  48: { chaos: 0.2,  whimsy: 0.25, darkTone: 0.15, coherence: 0.85, voiceWeight: 0.8,  trainingNotes: "Water over wind — the well. The Well is the source, community resource, the depth that never runs dry." },
  49: { chaos: 0.6,  whimsy: 0.3,  darkTone: 0.4,  coherence: 0.45, voiceWeight: 0.65, trainingNotes: "Lake over fire — revolution. Revolution is upheaval, the old order overthrown, transformation through fire." },
  50: { chaos: 0.2,  whimsy: 0.2,  darkTone: 0.1,  coherence: 0.88, voiceWeight: 0.88, trainingNotes: "Fire over wind — the cauldron. The Cauldron is transformation, cooking, the vessel that changes the nature of things." },
  51: { chaos: 0.55, whimsy: 0.25, darkTone: 0.35, coherence: 0.5,  voiceWeight: 0.7,  trainingNotes: "Thunder over thunder — the arousing. The Arousing is shock, sudden awakening, the thunder that jolts from sleep." },
  52: { chaos: 0.1,  whimsy: 0.05, darkTone: 0.2,  coherence: 0.92, voiceWeight: 0.85, trainingNotes: "Mountain over mountain — keeping still. Keeping Still is meditation, the pause between beats, absolute presence." },
  53: { chaos: 0.2,  whimsy: 0.2,  darkTone: 0.08, coherence: 0.87, voiceWeight: 0.8,  trainingNotes: "Wind over mountain — development. Development is gradual growth, the tree on the mountain, patience rewarded." },
  54: { chaos: 0.45, whimsy: 0.5,  darkTone: 0.25, coherence: 0.5,  voiceWeight: 0.6,  trainingNotes: "Thunder over lake — marrying maiden. The Marrying Maiden is union without proper foundation, risk in relationship." },
  55: { chaos: 0.5,  whimsy: 0.3,  darkTone: 0.2,  coherence: 0.6,  voiceWeight: 0.75, trainingNotes: "Thunder over fire — abundance. Abundance is fullness, the harvest, the peak of prosperity and its attendant danger." },
  56: { chaos: 0.45, whimsy: 0.35, darkTone: 0.3,  coherence: 0.55, voiceWeight: 0.65, trainingNotes: "Fire over mountain — the wanderer. The Wanderer is the stranger, the journey, finding home in movement." },
  57: { chaos: 0.15, whimsy: 0.2,  darkTone: 0.1,  coherence: 0.9,  voiceWeight: 0.85, trainingNotes: "Wind over wind — the gentle. The Gentle is persistence, the soft that overcomes the hard, penetration without force." },
  58: { chaos: 0.2,  whimsy: 0.6,  darkTone: 0.05, coherence: 0.8,  voiceWeight: 0.82, trainingNotes: "Lake over lake — the joyous. The Joyous is pleasure, openness, the lake that reflects heaven without distortion." },
  59: { chaos: 0.4,  whimsy: 0.3,  darkTone: 0.15, coherence: 0.65, voiceWeight: 0.7,  trainingNotes: "Wind over water — dispersion. Dispersion is dissolution, the scattering of what was gathered, wind over water." },
  60: { chaos: 0.15, whimsy: 0.1,  darkTone: 0.15, coherence: 0.9,  voiceWeight: 0.8,  trainingNotes: "Water over lake — limitation. Limitation is discipline, the dam that channels the flood, measured restraint." },
  61: { chaos: 0.1,  whimsy: 0.15, darkTone: 0.05, coherence: 0.93, voiceWeight: 0.88, trainingNotes: "Wind over lake — inner truth. Inner Truth is sincerity, the gentle wind over still water, resonance without words." },
  62: { chaos: 0.35, whimsy: 0.2,  darkTone: 0.25, coherence: 0.7,  voiceWeight: 0.68, trainingNotes: "Mountain over thunder — small preponderance. Preponderance of the Small is caution, the bird in flight, avoiding the heights." },
  63: { chaos: 0.15, whimsy: 0.1,  darkTone: 0.1,  coherence: 0.88, voiceWeight: 0.82, trainingNotes: "Water over fire — after completion. After Completion is the achieved state, the danger of complacency after success." },
  64: { chaos: 0.5,  whimsy: 0.25, darkTone: 0.3,  coherence: 0.45, voiceWeight: 0.6,  trainingNotes: "Fire over water — before completion. Before Completion is the unfinished, the chaos before order, the moment of becoming." },
} as const;

// =============================================================================
// FAST LOOKUP TABLES
// =============================================================================

/** Deterministic mapping: (hexagramId, phaseBits) → 9-bit encoding (0-511).
 *  Key format: (phaseBits << 8) | hexagramId  — verified against Python source.
 */
export const HEX_PHASE_TO_9BIT: Readonly<Map<number, number>> = new Map([
  [0x001, 504], [0x101, 505], [0x201, 506], [0x301, 507], [0x401, 508], [0x501, 509], [0x601, 510], [0x701, 511],
  [0x002, 0],   [0x102, 1],   [0x202, 2],   [0x302, 3],   [0x402, 4],   [0x502, 5],   [0x602, 6],   [0x702, 7],
  [0x003, 272], [0x103, 273], [0x203, 274], [0x303, 275], [0x403, 276], [0x503, 277], [0x603, 278], [0x703, 279],
  [0x004, 136], [0x104, 137], [0x204, 138], [0x304, 139], [0x404, 140], [0x504, 141], [0x604, 142], [0x704, 143],
  [0x005, 464], [0x105, 465], [0x205, 466], [0x305, 467], [0x405, 468], [0x505, 469], [0x605, 470], [0x705, 471],
  [0x006, 184], [0x106, 185], [0x206, 186], [0x306, 187], [0x406, 188], [0x506, 189], [0x606, 190], [0x706, 191],
  [0x007, 128], [0x107, 129], [0x207, 130], [0x307, 131], [0x407, 132], [0x507, 133], [0x607, 134], [0x707, 135],
  [0x008, 16],  [0x108, 17],  [0x208, 18],  [0x308, 19],  [0x408, 20],  [0x508, 21],  [0x608, 22],  [0x708, 23],
  [0x009, 472], [0x109, 473], [0x209, 474], [0x309, 475], [0x409, 476], [0x509, 477], [0x609, 478], [0x709, 479],
  [0x00a, 440], [0x10a, 441], [0x20a, 442], [0x30a, 443], [0x40a, 444], [0x50a, 445], [0x60a, 446], [0x70a, 447],
  [0x00b, 448], [0x10b, 449], [0x20b, 450], [0x30b, 451], [0x40b, 452], [0x50b, 453], [0x60b, 454], [0x70b, 455],
  [0x00c, 56],  [0x10c, 57],  [0x20c, 58],  [0x30c, 59],  [0x40c, 60],  [0x50c, 61],  [0x60c, 62],  [0x70c, 63],
  [0x00d, 488], [0x10d, 489], [0x20d, 490], [0x30d, 491], [0x40d, 492], [0x50d, 493], [0x60d, 494], [0x70d, 495],
  [0x00e, 376], [0x10e, 377], [0x20e, 378], [0x30e, 379], [0x40e, 380], [0x50e, 381], [0x60e, 382], [0x70e, 383],
  [0x00f, 32],  [0x10f, 33],  [0x20f, 34],  [0x30f, 35],  [0x40f, 36],  [0x50f, 37],  [0x60f, 38],  [0x70f, 39],
  [0x010, 64],  [0x110, 65],  [0x210, 66],  [0x310, 67],  [0x410, 68],  [0x510, 69],  [0x610, 70],  [0x710, 71],
  [0x011, 200], [0x111, 201], [0x211, 202], [0x311, 203], [0x411, 204], [0x511, 205], [0x611, 206], [0x711, 207],
  [0x012, 304], [0x112, 305], [0x212, 306], [0x312, 307], [0x412, 308], [0x512, 309], [0x612, 310], [0x712, 311],
  [0x013, 24],  [0x113, 25],  [0x213, 26],  [0x313, 27],  [0x413, 28],  [0x513, 29],  [0x613, 30],  [0x713, 31],
  [0x014, 384], [0x114, 385], [0x214, 386], [0x314, 387], [0x414, 388], [0x514, 389], [0x614, 390], [0x714, 391],
  [0x015, 328], [0x115, 329], [0x215, 330], [0x315, 331], [0x415, 332], [0x515, 333], [0x615, 334], [0x715, 335],
  [0x016, 296], [0x116, 297], [0x216, 298], [0x316, 299], [0x416, 300], [0x516, 301], [0x616, 302], [0x716, 303],
  [0x017, 256], [0x117, 257], [0x217, 258], [0x317, 259], [0x417, 260], [0x517, 261], [0x617, 262], [0x717, 263],
  [0x018, 8],   [0x118, 9],   [0x218, 10],  [0x318, 11],  [0x418, 12],  [0x518, 13],  [0x618, 14],  [0x718, 15],
  [0x019, 456], [0x119, 457], [0x219, 458], [0x319, 459], [0x419, 460], [0x519, 461], [0x619, 462], [0x719, 463],
  [0x01a, 312], [0x11a, 313], [0x21a, 314], [0x31a, 315], [0x41a, 316], [0x51a, 317], [0x61a, 318], [0x71a, 319],
  [0x01b, 264], [0x11b, 265], [0x21b, 266], [0x31b, 267], [0x41b, 268], [0x51b, 269], [0x61b, 270], [0x71b, 271],
  [0x01c, 240], [0x11c, 241], [0x21c, 242], [0x31c, 243], [0x41c, 244], [0x51c, 245], [0x61c, 246], [0x71c, 247],
  [0x01d, 144], [0x11d, 145], [0x21d, 146], [0x31d, 147], [0x41d, 148], [0x51d, 149], [0x61d, 150], [0x71d, 151],
  [0x01e, 360], [0x11e, 361], [0x21e, 362], [0x31e, 363], [0x41e, 364], [0x51e, 365], [0x61e, 366], [0x71e, 367],
  [0x01f, 224], [0x11f, 225], [0x21f, 226], [0x31f, 227], [0x41f, 228], [0x51f, 229], [0x61f, 230], [0x71f, 231],
  [0x020, 112], [0x120, 113], [0x220, 114], [0x320, 115], [0x420, 116], [0x520, 117], [0x620, 118], [0x720, 119],
  [0x021, 480], [0x121, 481], [0x221, 482], [0x321, 483], [0x421, 484], [0x521, 485], [0x621, 486], [0x721, 487],
  [0x022, 120], [0x122, 121], [0x222, 122], [0x322, 123], [0x422, 124], [0x522, 125], [0x622, 126], [0x722, 127],
  [0x023, 320], [0x123, 321], [0x223, 322], [0x323, 323], [0x423, 324], [0x523, 325], [0x623, 326], [0x723, 327],
  [0x024, 40],  [0x124, 41],  [0x224, 42],  [0x324, 43],  [0x424, 44],  [0x524, 45],  [0x624, 46],  [0x724, 47],
  [0x025, 424], [0x125, 425], [0x225, 426], [0x325, 427], [0x425, 428], [0x525, 429], [0x625, 430], [0x725, 431],
  [0x026, 344], [0x126, 345], [0x226, 346], [0x326, 347], [0x426, 348], [0x526, 349], [0x626, 350], [0x726, 351],
  [0x027, 80],  [0x127, 81],  [0x227, 82],  [0x327, 83],  [0x427, 84],  [0x527, 85],  [0x627, 86],  [0x727, 87],
  [0x028, 160], [0x128, 161], [0x228, 162], [0x328, 163], [0x428, 164], [0x528, 165], [0x628, 166], [0x728, 167],
  [0x029, 392], [0x129, 393], [0x229, 394], [0x329, 395], [0x429, 396], [0x529, 397], [0x629, 398], [0x729, 399],
  [0x02a, 280], [0x12a, 281], [0x22a, 282], [0x32a, 283], [0x42a, 284], [0x52a, 285], [0x62a, 286], [0x72a, 287],
  [0x02b, 248], [0x12b, 249], [0x22b, 250], [0x32b, 251], [0x42b, 252], [0x52b, 253], [0x62b, 254], [0x72b, 255],
  [0x02c, 496], [0x12c, 497], [0x22c, 498], [0x32c, 499], [0x42c, 500], [0x52c, 501], [0x62c, 502], [0x72c, 503],
  [0x02d, 192], [0x12d, 193], [0x22d, 194], [0x32d, 195], [0x42d, 196], [0x52d, 197], [0x62d, 198], [0x72d, 199],
  [0x02e, 48],  [0x12e, 49],  [0x22e, 50],  [0x32e, 51],  [0x42e, 52],  [0x52e, 53],  [0x62e, 54],  [0x72e, 55],
  [0x02f, 208], [0x12f, 209], [0x22f, 210], [0x32f, 211], [0x42f, 212], [0x52f, 213], [0x62f, 214], [0x72f, 215],
  [0x030, 176], [0x130, 177], [0x230, 178], [0x330, 179], [0x430, 180], [0x530, 181], [0x630, 182], [0x730, 183],
  [0x031, 232], [0x131, 233], [0x231, 234], [0x331, 235], [0x431, 236], [0x531, 237], [0x631, 238], [0x731, 239],
  [0x032, 368], [0x132, 369], [0x232, 370], [0x332, 371], [0x432, 372], [0x532, 373], [0x632, 374], [0x732, 375],
  [0x033, 72],  [0x133, 73],  [0x233, 74],  [0x333, 75],  [0x433, 76],  [0x533, 77],  [0x633, 78],  [0x733, 79],
  [0x034, 288], [0x134, 289], [0x234, 290], [0x334, 291], [0x434, 292], [0x534, 293], [0x634, 294], [0x734, 295],
  [0x035, 416], [0x135, 417], [0x235, 418], [0x335, 419], [0x435, 420], [0x535, 421], [0x635, 422], [0x735, 423],
  [0x036, 88],  [0x136, 89],  [0x236, 90],  [0x336, 91],  [0x436, 92],  [0x536, 93],  [0x636, 94],  [0x736, 95],
  [0x037, 352], [0x137, 353], [0x237, 354], [0x337, 355], [0x437, 356], [0x537, 357], [0x637, 358], [0x737, 359],
  [0x038, 104], [0x138, 105], [0x238, 106], [0x338, 107], [0x438, 108], [0x538, 109], [0x638, 110], [0x738, 111],
  [0x039, 432], [0x139, 433], [0x239, 434], [0x339, 435], [0x439, 436], [0x539, 437], [0x639, 438], [0x739, 439],
  [0x03a, 216], [0x13a, 217], [0x23a, 218], [0x33a, 219], [0x43a, 220], [0x53a, 221], [0x63a, 222], [0x73a, 223],
  [0x03b, 400], [0x13b, 401], [0x23b, 402], [0x33b, 403], [0x43b, 404], [0x53b, 405], [0x63b, 406], [0x73b, 407],
  [0x03c, 152], [0x13c, 153], [0x23c, 154], [0x33c, 155], [0x43c, 156], [0x53c, 157], [0x63c, 158], [0x73c, 159],
  [0x03d, 408], [0x13d, 409], [0x23d, 410], [0x33d, 411], [0x43d, 412], [0x53d, 413], [0x63d, 414], [0x73d, 415],
  [0x03e, 96],  [0x13e, 97],  [0x23e, 98],  [0x33e, 99],  [0x43e, 100], [0x53e, 101], [0x63e, 102], [0x73e, 103],
  [0x03f, 168], [0x13f, 169], [0x23f, 170], [0x33f, 171], [0x43f, 172], [0x53f, 173], [0x63f, 174], [0x73f, 175],
  [0x040, 336], [0x140, 337], [0x240, 338], [0x340, 339], [0x440, 340], [0x540, 341], [0x640, 342], [0x740, 343],
]);

/** Reverse lookup: 6-bit binary index → hexagram ID (King Wen sequence) */
export const BIT6_TO_HEXAGRAM: Readonly<Record<number, number>> = {
  0: 2,   1: 24,  2: 8,   3: 19,  4: 15,  5: 36,  6: 46,  7: 12,
  8: 16,  9: 51,  10: 39, 11: 54, 12: 62, 13: 56, 14: 32, 15: 34,
  16: 7,  17: 4,  18: 29, 19: 60, 20: 40, 21: 63, 22: 48, 23: 6,
  24: 45, 25: 17, 26: 47, 27: 58, 28: 31, 29: 49, 30: 28, 31: 43,
  32: 23, 33: 27, 34: 3,  35: 42, 36: 52, 37: 22, 38: 18, 39: 26,
  40: 35, 41: 21, 42: 64, 43: 38, 44: 55, 45: 30, 46: 50, 47: 14,
  48: 20, 49: 41, 50: 59, 51: 61, 52: 53, 53: 37, 54: 57, 55: 10,
  56: 11, 57: 25, 58: 5,  59: 9,  60: 33, 61: 13, 62: 44, 63: 1,
} as const;

// =============================================================================
// RUNTIME 512-ENTRY ENCODING TABLE BUILDER
// =============================================================================
// Rather than inlining 12,000+ lines of generated static data, the full 512-entry
// ENCODING_TABLE is deterministically materialized at module load from the
// immutable seed tables above. This preserves the Python source's semantics
// while keeping the artifact maintainable.

function buildEncodingTable(): Readonly<Record<number, EncodingEntry>> {
  const table: Record<number, EncodingEntry> = {};

  for (let hexId = 1; hexId <= 64; hexId++) {
    const base = HEXAGRAM_BASE[hexId];
    const emotion = EMOTIONAL_WEIGHTS[hexId];
    if (!base || !emotion) continue;

    for (let phase = 0; phase <= 7; phase++) {
      // BUG FIX: key scheme aligned to Python source — (phase << 8) | hexId
      const key = (phase << 8) | hexId;
      const encoding = HEX_PHASE_TO_9BIT.get(key);
      if (encoding === undefined) continue;

      const phaseInfo = PHASE_INFO[phase];
      const changingLines = PHASE_LINE_MAP[phase] ?? [];
      const baseBits = base.binaryTopToBottom.split("").map(Number);

      // Apply yao (2) to changing line positions (1-indexed → 0-indexed)
      const ternaryLines = baseBits.map((bit, idx) => {
        const lineNum = idx + 1; // 1-6, top-to-bottom in array order
        return changingLines.includes(lineNum) ? 2 : bit;
      });

      const ternaryStr = ternaryLines.join("");

      table[encoding] = {
        hexagramId: hexId,
        hexagramName: base.name,
        hexagramUnicode: base.unicode,
        upperTrigram: base.upperTrigram,
        lowerTrigram: base.lowerTrigram,
        upperIdx: base.upperIdx,
        lowerIdx: base.lowerIdx,
        phaseBits: phase,
        phaseTemporal: phaseInfo.temporal,
        phasePolarity: phaseInfo.polarity,
        phaseDescription: phaseInfo.description,
        phaseChangingLines: changingLines,
        ternaryLinesTopToBottom: ternaryLines,
        ternaryStr,
        category: base.category,
        action: base.action,
        chaos: emotion.chaos,
        whimsy: emotion.whimsy,
        darkTone: emotion.darkTone,
        coherence: emotion.coherence,
        voiceWeight: emotion.voiceWeight,
        trainingNotes: emotion.trainingNotes,
      };
    }
  }
  return Object.freeze(table);
}

/** The full 512-entry immutable encoding table. Access via `ENCODING_TABLE[0..511]`. */
export const ENCODING_TABLE: Readonly<Record<number, EncodingEntry>> = buildEncodingTable();

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

/** Decode a 9-bit value (0–511) to its full hexagram + phase + emotional entry. */
export function decode9bit(encoding: number): EncodingEntry {
  if (encoding < 0 || encoding > MAX_9BIT_VALUE) {
    throw new Error(`9-bit encoding must be 0-${MAX_9BIT_VALUE}, got ${encoding}`);
  }
  const entry = ENCODING_TABLE[encoding];
  if (!entry) throw new Error(`No entry for encoding ${encoding}`);
  return entry;
}

/** Encode a hexagram ID + phase bits to its canonical 9-bit value.
 *  BUG FIX: key scheme aligned to Python source — (phaseBits << 8) | hexagramId
 */
export function encodeHexPhase(hexagramId: number, phaseBits: number): number {
  const key = (phaseBits << 8) | hexagramId;
  const encoding = HEX_PHASE_TO_9BIT.get(key);
  if (encoding === undefined) {
    throw new Error(`Invalid hexagramId=${hexagramId}, phaseBits=${phaseBits}`);
  }
  return encoding;
}

/** Get the base ternary string for a hexagram (phase 0, no changing lines). */
export function getBaseTernary(hexagramId: number): string {
  const encoding = encodeHexPhase(hexagramId, 0b000);
  return ENCODING_TABLE[encoding].ternaryStr;
}

/** Get which lines are changing (yao) for a given hexagram + phase. */
export function getChangingLines(hexagramId: number, phaseBits: number): readonly number[] {
  const encoding = encodeHexPhase(hexagramId, phaseBits);
  return ENCODING_TABLE[encoding].phaseChangingLines;
}

/** Get the transformed binary after applying changing lines (yao → yin). */
export function getTransformedBinary(hexagramId: number, phaseBits: number): string {
  const encoding = encodeHexPhase(hexagramId, phaseBits);
  const ternary = ENCODING_TABLE[encoding].ternaryStr;
  return ternary.split("").map(t => t === "2" ? "0" : t).join("");
}

/** Convert 6-bit index to hexagram ID (King Wen sequence). */
export function getHexagramFrom6bit(bit6: number): number {
  if (!(bit6 in BIT6_TO_HEXAGRAM)) {
    throw new Error(`Invalid 6-bit index: ${bit6}`);
  }
  return BIT6_TO_HEXAGRAM[bit6];
}

/** Get emotional weights for a hexagram. */
export function getEmotionalWeights(hexagramId: number): EmotionalWeight {
  const w = EMOTIONAL_WEIGHTS[hexagramId];
  if (!w) throw new Error(`Invalid hexagramId: ${hexagramId}`);
  return w;
}

// =============================================================================
// CONSTANTS
// =============================================================================

export const TOTAL_HEXAGRAMS = 64 as const;
export const TOTAL_PHASES = 8 as const;
export const TOTAL_ENCODINGS = 512 as const;
export const MAX_9BIT_VALUE = 0x1FF as const;

// =============================================================================
// DEFAULT EXPORT
// =============================================================================

export default {
  TRIGRAM_INFO,
  TRIGRAM_TO_INDEX,
  INDEX_TO_TRIGRAM,
  PHASE_LINE_MAP,
  PHASE_INFO,
  HEXAGRAM_BASE,
  EMOTIONAL_POOL,
  POROSITY_LEVELS,
  HEXAGRAM_INJECTION_SITE,
  EMOTIONAL_WEIGHTS,
  ENCODING_TABLE,
  HEX_PHASE_TO_9BIT,
  BIT6_TO_HEXAGRAM,
  decode9bit,
  encodeHexPhase,
  getBaseTernary,
  getChangingLines,
  getTransformedBinary,
  getHexagramFrom6bit,
  getEmotionalWeights,
  TOTAL_HEXAGRAMS,
  TOTAL_PHASES,
  TOTAL_ENCODINGS,
  MAX_9BIT_VALUE,
};

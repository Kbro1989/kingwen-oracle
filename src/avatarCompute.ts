/**
 * Sovereign Avatar Coordinate Backend — Cloudflare Worker JS port
 *
 * Port of kingwen_mobius_sphere.py math into Worker-safe TypeScript.
 * No Python/PennyLane/NVIDIA dependency. Pure JS computation.
 *
 * Produces AvatarPayload-compatible output for OpenJarvis frontend.
 */

export interface HexagramNodeJSON {
  id: number;
  name: string;
  unicode: string;
  binary: string;
  x: number;
  y: number;
  z: number;
  radius: number;
  color: string;
  opacity: number;
  phase: string;
  voiceWeight: number;
  coherence: number;
  chaos: number;
  whimsy: number;
  darkTone: number;
  porosity: number;
  void_mask: boolean;
  hemisphere: string;
  mobius_gamma: {
    real: number;
    imag: number;
    magnitude: number;
    angle_deg: number;
  };
  riemann_coords: { x: number; y: number; z: number };
  latitude: number;
  longitude: number;
  live_bits: number;
  scale_factor: number;
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const VOID_HEXES = new Set([15, 20, 30, 40]);

const PHASE_ROTATION: Record<string, number> = {
  past: 0,
  present: 45,
  future: 90,
  transition: 135,
  resolution: 180,
  dissolution: 225,
  crystallization: 270,
  void: 315,
};

const WU_XING_COLORS: Record<string, string> = {
  wood: '#4ade80',
  fire: '#f87171',
  earth: '#fbbf24',
  metal: '#94a3b8',
  water: '#60a5fa',
  void: '#1e293b',
};

// ---------------------------------------------------------------------------
// Helpers — no global bindings
// ---------------------------------------------------------------------------

function formatBinary(id: number): string {
  return String(id - 1).padStart(6, '0');
}

function liveBitsFromBinary(bin: string): number {
  return (bin.match(/1/g) || []).length;
}

function hexName(registry: Record<string, any>, id: number): string {
  return registry[String(id)]?.name || `Hexagram ${id}`;
}

function hexUnicode(registry: Record<string, any>, id: number): string {
  return registry[String(id)]?.unicode || '';
}

function hexBinary(registry: Record<string, any>, id: number): string {
  return registry[String(id)]?.binary || formatBinary(id);
}

function weightLookup(weights: Record<string, any>, id: number) {
  const w = weights[String(id)] || {};
  return {
    voiceWeight: w.voiceWeight ?? 0.5,
    coherence: w.coherence ?? 0.5,
    chaos: w.chaos ?? 0.3,
    whimsy: w.whimsy ?? 0.2,
    darkTone: w.darkTone ?? 0.2,
    porosity: w.porosity ?? 0.5,
  };
}

// ---------------------------------------------------------------------------
// Math — Worker-safe, no external deps
// ---------------------------------------------------------------------------

function mobius(zReal: number, zImag: number): { real: number; imag: number; mag: number; theta: number } {
  const denomReal = zReal + 1;
  const denomImag = zImag;
  const denomMag2 = denomReal * denomReal + denomImag * denomImag;
  if (denomMag2 < 1e-12) {
    return { real: Infinity, imag: Infinity, mag: Infinity, theta: 0 };
  }
  const numReal = zReal - 1;
  const numImag = zImag;
  const real = (numReal * denomReal + numImag * denomImag) / denomMag2;
  const imag = (numImag * denomReal - numReal * denomImag) / denomMag2;
  const mag = Math.sqrt(real * real + imag * imag);
  const theta = Math.atan2(imag, real);
  return { real, imag, mag, theta };
}

function ternaryToComplex(upper: string, lower: string, bits: number): { real: number; imag: number } {
  const tri = (t: string) => [0, 1, 2].reduce((s, i) => s + parseInt(t[i], 10) * 3 ** i, 0) / 13;
  const scale = bits / 6;
  const real = 0.5 + tri(upper) * scale;
  const imag = (tri(lower) - 0.5) * scale;
  return { real, imag };
}

function stereographicProject(x: number, y: number, z: number): { x: number; y: number; z: number } {
  const r2 = x * x + y * y;
  const denom = 1 + r2;
  if (denom === 0) return { x: 0, y: 0, z: -1 };
  return {
    x: (2 * x) / denom,
    y: (2 * y) / denom,
    z: (1 - r2) / denom,
  };
}

function planeToSphere(real: number, imag: number): { x: number; y: number; z: number } {
  const r2 = real * real + imag * imag;
  const denom = 1 + r2;
  if (denom === 0) return { x: 0, y: 0, z: -1 };
  return {
    x: (2 * real) / denom,
    y: (2 * imag) / denom,
    z: (r2 - 1) / denom,
  };
}

// ---------------------------------------------------------------------------
// Node builder — data injected, no globals
// ---------------------------------------------------------------------------

export function hexagramToNode(
  registry: Record<string, any>,
  weights: Record<string, any>,
  id: number,
  phase = 'present'
): HexagramNodeJSON {
  const bin = hexBinary(registry, id);
  const bits = liveBitsFromBinary(bin);
  const upper = bin.slice(0, 3);
  const lower = bin.slice(3, 6);
  const isVoid = VOID_HEXES.has(id);
  const w = weightLookup(weights, id);

  if (isVoid) {
    return {
      id,
      name: hexName(registry, id),
      unicode: hexUnicode(registry, id),
      binary: bin,
      x: 0,
      y: 0,
      z: -1,
      radius: 0.3,
      color: WU_XING_COLORS.void,
      opacity: 0.4,
      phase,
      voiceWeight: 0,
      coherence: 0,
      chaos: 0,
      whimsy: 0,
      darkTone: 0,
      porosity: 0,
      void_mask: true,
      hemisphere: 'void',
      mobius_gamma: { real: 0, imag: 0, magnitude: Infinity, angle_deg: 0 },
      riemann_coords: { x: 0, y: 0, z: -1 },
      latitude: -90,
      longitude: 0,
      live_bits: bits,
      scale_factor: 0.3,
    };
  }

  const { real: zReal, imag: zImag } = ternaryToComplex(upper, lower, bits);
  const rotDeg = PHASE_ROTATION[phase] || 0;
  const rotRad = (rotDeg * Math.PI) / 180;
  const gammaRotReal = zReal * Math.cos(rotRad) - zImag * Math.sin(rotRad);
  const gammaRotImag = zReal * Math.sin(rotRad) + zImag * Math.cos(rotRad);
  const gamma = mobius(gammaRotReal, gammaRotImag);
  const sphere = planeToSphere(gamma.real, gamma.imag);
  const mag = gamma.mag;
  const hemisphere = mag < 0.95 ? 'north' : mag > 1.05 ? 'south' : 'equator';
  const baseRadius = 0.5 + (bits / 6) * 0.8;
  const radius = baseRadius * (0.8 + w.coherence * 0.4);
  const opacity = 0.6 + w.porosity * 0.3;

  const color = hemisphere === 'south' ? WU_XING_COLORS.water : WU_XING_COLORS.metal;

  return {
    id,
    name: hexName(registry, id),
    unicode: hexUnicode(registry, id),
    binary: bin,
    x: sphere.x,
    y: sphere.y,
    z: sphere.z,
    radius,
    color,
    opacity,
    phase,
    voiceWeight: w.voiceWeight,
    coherence: w.coherence,
    chaos: w.chaos,
    whimsy: w.whimsy,
    darkTone: w.darkTone,
    porosity: w.porosity,
    void_mask: false,
    hemisphere,
    mobius_gamma: {
      real: gamma.real,
      imag: gamma.imag,
      magnitude: mag,
      angle_deg: (gamma.theta * 180) / Math.PI,
    },
    riemann_coords: { x: sphere.x, y: sphere.y, z: sphere.z },
    latitude: (Math.asin(Math.max(-1, Math.min(1, sphere.z))) * 180) / Math.PI,
    longitude: (Math.atan2(sphere.y, sphere.x) * 180) / Math.PI,
    live_bits: bits,
    scale_factor: 1.2 + (bits / 6) * 1.4,
  };
}

export function buildAvatarPayload(
  registry: Record<string, any>,
  weights: Record<string, any>,
  sessionId: string,
  phase = 'present'
): {
  session_id: string;
  mode: string;
  state_signature: string;
  nodes: HexagramNodeJSON[];
  dominant: HexagramNodeJSON | null;
  transition_tone: null;
  timestamp: number;
  sphere: Record<string, any>;
  meta: Record<string, any>;
} {
  const ids = Array.from({ length: 64 }, (_, i) => i + 1);
  const nodes = ids.map((id) => hexagramToNode(registry, weights, id, phase));
  const sorted = [...nodes].sort((a, b) => b.voiceWeight - a.voiceWeight);
  const dominant = sorted[0] || nodes[0];
  return {
    session_id: sessionId,
    mode: 'human',
    state_signature: '',
    nodes,
    dominant,
    transition_tone: null,
    timestamp: Date.now(),
    sphere: {
      type: 'riemann',
      projection: 'stereographic_south_pole',
      mobiusTransform: '(z-1)/(z+1)',
      voidHexes: Array.from(VOID_HEXES),
      northHemisphereCount: nodes.filter((n) => n.hemisphere === 'north').length,
      southHemisphereCount: nodes.filter((n) => n.hemisphere === 'south').length,
      equatorCount: nodes.filter((n) => n.hemisphere === 'equator').length,
      voidCount: nodes.filter((n) => n.void_mask).length,
    },
    meta: {
      totalNodes: nodes.length,
      activeNodes: nodes.length - VOID_HEXES.size,
      voidNodes: VOID_HEXES.size,
      coordinateBackend: 'worker-avatar-compute',
      version: '1.0.0',
    },
  };
}

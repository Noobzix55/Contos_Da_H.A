/**
 * Áudio procedural sutil do arquivo Contos Da H.A.
 * Drone sombrio discreto, som de papel ao manusear pastas e carimbo abafado.
 */

let ctx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let droneGain: GainNode | null = null;
let droneNodes: AudioNode[] = [];
let muted = true;
let active = false;

function ensureContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.7;
      masterGain.connect(ctx.destination);
    } catch {
      return null;
    }
  }
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

function stopDroneNodes() {
  for (const node of droneNodes) {
    try {
      if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
        (node as OscillatorNode).stop();
      }
      node.disconnect();
    } catch {
      // ignora nós já finalizados
    }
  }
  droneNodes = [];
  droneGain = null;
}

export function startHubAmbience(): boolean {
  const ac = ensureContext();
  if (!ac || !masterGain) return false;
  muted = false;
  if (active && droneGain) {
    droneGain.gain.cancelScheduledValues(ac.currentTime);
    droneGain.gain.setTargetAtTime(0.085, ac.currentTime, 0.45);
    return true;
  }

  stopDroneNodes();
  const out = ac.createGain();
  out.gain.value = 0.0001;
  out.connect(masterGain);

  const filter = ac.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 240;
  filter.Q.value = 1.6;
  filter.connect(out);

  const freqs = [41.2, 61.74, 82.41];
  const oscs = freqs.map((f, i) => {
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = i === 1 ? 'triangle' : 'sine';
    osc.frequency.value = f;
    g.gain.value = i === 0 ? 0.55 : i === 1 ? 0.22 : 0.14;
    osc.connect(g);
    g.connect(filter);
    osc.start();
    return { osc, g };
  });

  // LFO lento para dar sensação de ar frio nos arquivos
  const lfo = ac.createOscillator();
  const lfoGain = ac.createGain();
  lfo.type = 'sine';
  lfo.frequency.value = 0.085;
  lfoGain.gain.value = 55;
  lfo.connect(lfoGain);
  lfoGain.connect(filter.frequency);
  lfo.start();

  // Sopro distante filtrado
  const noiseLen = ac.sampleRate * 2;
  const buf = ac.createBuffer(1, noiseLen, ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < noiseLen; i++) data[i] = Math.random() * 2 - 1;
  const noise = ac.createBufferSource();
  noise.buffer = buf;
  noise.loop = true;
  const nFilter = ac.createBiquadFilter();
  nFilter.type = 'bandpass';
  nFilter.frequency.value = 340;
  nFilter.Q.value = 0.9;
  const nGain = ac.createGain();
  nGain.gain.value = 0.08;
  noise.connect(nFilter);
  nFilter.connect(nGain);
  nGain.connect(out);
  noise.start();

  out.gain.setTargetAtTime(0.085, ac.currentTime, 0.9);
  droneGain = out;
  droneNodes = [
    ...oscs.flatMap((x) => [x.osc, x.g]),
    lfo,
    lfoGain,
    noise,
    nFilter,
    nGain,
    filter,
    out,
  ];
  active = true;
  return true;
}

export function stopHubAmbience() {
  active = false;
  if (!ctx || !droneGain) return;
  const now = ctx.currentTime;
  const target = droneGain;
  try {
    target.gain.cancelScheduledValues(now);
    target.gain.setTargetAtTime(0.0001, now, 0.18);
  } catch {
    // ignore
  }
  window.setTimeout(() => {
    if (!active && droneGain === target) stopDroneNodes();
  }, 550);
}

export function isHubMuted(): boolean {
  return muted;
}

export function toggleHubAmbience(): boolean {
  if (muted || !active) {
    startHubAmbience();
    return false;
  }
  muted = true;
  stopHubAmbience();
  return true;
}

/** Som discreto de folha sendo puxada da pasta */
export function playPaperRustle() {
  if (muted) return;
  const ac = ensureContext();
  if (!ac || !masterGain) return;
  const now = ac.currentTime;
  const len = Math.floor(ac.sampleRate * 0.13);
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    const env = Math.sin((i / len) * Math.PI);
    data[i] = (Math.random() * 2 - 1) * env;
  }
  const src = ac.createBufferSource();
  src.buffer = buf;
  const bp = ac.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(1400, now);
  bp.frequency.exponentialRampToValueAtTime(2400, now + 0.12);
  bp.Q.value = 1.1;
  const g = ac.createGain();
  g.gain.setValueAtTime(0.06, now);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
  src.connect(bp);
  bp.connect(g);
  g.connect(masterGain);
  src.start(now);
}

/** Batida surda de pasta lacrada ou arquivo aberto */
export function playStampThud() {
  if (muted) return;
  const ac = ensureContext();
  if (!ac || !masterGain) return;
  const now = ac.currentTime;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(112, now);
  osc.frequency.exponentialRampToValueAtTime(42, now + 0.16);
  g.gain.setValueAtTime(0.22, now);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
  osc.connect(g);
  g.connect(masterGain);
  osc.start(now);
  osc.stop(now + 0.19);
}

/** Som suave de gaveta metálica deslizando ao abrir */
export function playDrawerSlide() {
  if (muted) return;
  const ac = ensureContext();
  if (!ac || !masterGain) return;
  const now = ac.currentTime;
  const len = Math.floor(ac.sampleRate * 0.65);
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const env = Math.sin(p * Math.PI) * (0.7 + 0.3 * Math.sin(p * 34));
    data[i] = (Math.random() * 2 - 1) * env;
  }
  const src = ac.createBufferSource();
  src.buffer = buf;
  const bp = ac.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(320, now);
  bp.frequency.linearRampToValueAtTime(580, now + 0.55);
  bp.Q.value = 1.6;
  const g = ac.createGain();
  g.gain.setValueAtTime(0.16, now);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
  src.connect(bp);
  bp.connect(g);
  g.connect(masterGain);
  src.start(now);
}

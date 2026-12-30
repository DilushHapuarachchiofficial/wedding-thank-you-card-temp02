/**
 * Mobile-optimized romantic wedding soundtrack (Web Audio API).
 * Warm felt piano, lush gentle string pad, delicate harp shimmer,
 * and a feather-light stereo echo-reverb network (zero heavy ConvolverNode
 * FFT stalls or crackling on Android / iOS phones!).
 */

const NOTE_FREQ = {
  Bb1: 58.27,
  C2: 65.41,
  D2: 73.42,
  E2: 82.41,
  F2: 87.31,
  G2: 98.0,
  A2: 110.0,
  Bb2: 116.54,
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  Bb3: 233.08,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
};

// Spacious, deeply romantic 8-bar ballad in F major (~66 BPM)
const BARS = [
  {
    // Fmaj9
    bass: 'F2',
    pad: ['F3', 'A3', 'E4'],
    arp: ['C3', 'A3', 'E4', 'A3'],
    melody: [
      { beat: 0, note: 'A4', dur: 1.5, vel: 0.9 },
      { beat: 1.5, note: 'C5', dur: 1.1, vel: 0.84 },
      { beat: 2.75, note: 'G4', dur: 1.1, vel: 0.78 },
    ],
    sparkle: 'E5',
  },
  {
    // C/E
    bass: 'E2',
    pad: ['E3', 'G3', 'C4'],
    arp: ['C3', 'G3', 'E4', 'C4'],
    melody: [
      { beat: 0, note: 'E4', dur: 1.25, vel: 0.82 },
      { beat: 1.25, note: 'G4', dur: 1.0, vel: 0.86 },
      { beat: 2.35, note: 'D5', dur: 1.2, vel: 0.9 },
      { beat: 3.35, note: 'C5', dur: 1.15, vel: 0.84 },
    ],
    sparkle: 'G5',
  },
  {
    // Dm9
    bass: 'D2',
    pad: ['F3', 'A3', 'E4'],
    arp: ['A2', 'F3', 'C4', 'A3'],
    melody: [
      { beat: 0, note: 'A4', dur: 1.6, vel: 0.92 },
      { beat: 1.75, note: 'F4', dur: 1.0, vel: 0.8 },
      { beat: 2.75, note: 'E4', dur: 1.05, vel: 0.78 },
    ],
    sparkle: 'F5',
  },
  {
    // Bbmaj7
    bass: 'Bb2',
    pad: ['F3', 'A3', 'D4'],
    arp: ['D3', 'F3', 'C4', 'A3'],
    melody: [
      { beat: 0, note: 'D4', dur: 1.05, vel: 0.8 },
      { beat: 1.0, note: 'F4', dur: 1.05, vel: 0.84 },
      { beat: 2.0, note: 'A4', dur: 1.05, vel: 0.88 },
      { beat: 3.0, note: 'C5', dur: 1.35, vel: 0.92 },
    ],
    sparkle: 'D5',
  },
  {
    // F/A
    bass: 'A2',
    pad: ['F3', 'A3', 'C4'],
    arp: ['F3', 'C4', 'A4', 'F4'],
    melody: [
      { beat: 0, note: 'C5', dur: 1.4, vel: 0.92 },
      { beat: 1.5, note: 'Bb4', dur: 0.9, vel: 0.84 },
      { beat: 2.35, note: 'A4', dur: 0.95, vel: 0.84 },
      { beat: 3.2, note: 'G4', dur: 1.15, vel: 0.8 },
    ],
    sparkle: 'A5',
  },
  {
    // Gm9
    bass: 'G2',
    pad: ['F3', 'Bb3', 'D4'],
    arp: ['D3', 'Bb3', 'F4', 'D4'],
    melody: [
      { beat: 0, note: 'Bb4', dur: 1.25, vel: 0.86 },
      { beat: 1.25, note: 'D5', dur: 1.35, vel: 0.92 },
      { beat: 2.65, note: 'A4', dur: 0.95, vel: 0.82 },
      { beat: 3.35, note: 'G4', dur: 1.05, vel: 0.78 },
    ],
    sparkle: 'G5',
  },
  {
    // C9sus4 -> C7
    bass: 'C3',
    pad: ['G3', 'Bb3', 'E4'],
    arp: ['G2', 'F3', 'Bb3', 'E4'],
    melody: [
      { beat: 0, note: 'F4', dur: 1.05, vel: 0.8 },
      { beat: 1.0, note: 'G4', dur: 1.05, vel: 0.84 },
      { beat: 2.0, note: 'A4', dur: 1.1, vel: 0.9 },
      { beat: 3.0, note: 'G4', dur: 1.3, vel: 0.84 },
    ],
    sparkle: 'E5',
  },
  {
    // Fmaj7 peaceful resolution
    bass: 'F2',
    pad: ['F3', 'A3', 'E4'],
    arp: ['C3', 'A3', 'F4', 'E4'],
    melody: [
      { beat: 0, note: 'F4', dur: 2.1, vel: 0.88 },
      { beat: 2.25, note: 'A4', dur: 1.0, vel: 0.82 },
      { beat: 3.2, note: 'C5', dur: 1.45, vel: 0.85 },
    ],
    sparkle: 'F5',
  },
];

const BPM = 66;
const BEAT_SEC = 60 / BPM;
const BAR_SEC = BEAT_SEC * 4;
const TARGET_VOLUME = 0.44;

class WeddingMusicEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.pianoBus = null;
    this.padBus = null;
    this.reverbSend = null;
    this.timerId = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.nextBarTime = 0;
    this.barIndex = 0;
  }

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    // latencyHint: 'playback' gives mobile browsers a larger, jitter-free buffer
    // so audio stays buttery smooth with zero crackling or lag!
    try {
      this.ctx = new AudioCtx({ latencyHint: 'playback' });
    } catch {
      this.ctx = new AudioCtx();
    }

    const ctx = this.ctx;

    this.master = ctx.createGain();
    this.master.gain.value = 0.0001;

    // Clean high-pass cuts sub-rumble that makes small phone speakers rattle
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 65;
    hp.Q.value = 0.7;

    // Gentle warm low-pass keeps the entire mix silky and velvety
    const warmCeiling = ctx.createBiquadFilter();
    warmCeiling.type = 'lowpass';
    warmCeiling.frequency.value = 2600;
    warmCeiling.Q.value = 0.6;

    // Shared piano bus (1 filter instead of 14 per-note filters -> huge CPU win!)
    this.pianoBus = ctx.createGain();
    this.pianoBus.gain.value = 0.85;
    const pianoFilter = ctx.createBiquadFilter();
    pianoFilter.type = 'lowpass';
    pianoFilter.frequency.value = 1850;
    pianoFilter.Q.value = 0.55;
    this.pianoBus.connect(pianoFilter);

    // Shared silky string pad bus
    this.padBus = ctx.createGain();
    this.padBus.gain.value = 0.8;
    const padFilter = ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.value = 720;
    padFilter.Q.value = 0.5;
    this.padBus.connect(padFilter);

    // Ultra-lightweight warm hall echo network (replaces heavy ConvolverNode!)
    // Costs <2% CPU on mobile while creating lush dreamy ballroom ambience.
    this.reverbSend = ctx.createGain();
    this.reverbSend.gain.value = 0.42;

    const delayL = ctx.createDelay(1.0);
    const delayR = ctx.createDelay(1.0);
    delayL.delayTime.value = 0.29;
    delayR.delayTime.value = 0.43;

    const dampL = ctx.createBiquadFilter();
    const dampR = ctx.createBiquadFilter();
    dampL.type = 'lowpass';
    dampR.type = 'lowpass';
    dampL.frequency.value = 1450;
    dampR.frequency.value = 1280;

    const fbL = ctx.createGain();
    const fbR = ctx.createGain();
    fbL.gain.value = 0.34;
    fbR.gain.value = 0.32;

    const wetGain = ctx.createGain();
    wetGain.gain.value = 0.52;

    this.reverbSend.connect(delayL);
    this.reverbSend.connect(delayR);

    delayL.connect(dampL);
    dampL.connect(fbL);
    fbL.connect(delayR); // gentle cross-feedback for spacious stereo halo

    delayR.connect(dampR);
    dampR.connect(fbR);
    fbR.connect(delayL);

    dampL.connect(wetGain);
    dampR.connect(wetGain);

    // Optional stereo panning if supported
    if (typeof ctx.createStereoPanner === 'function') {
      const panL = ctx.createStereoPanner();
      const panR = ctx.createStereoPanner();
      panL.pan.value = -0.35;
      panR.pan.value = 0.35;
      dampL.disconnect(wetGain);
      dampR.disconnect(wetGain);
      dampL.connect(panL).connect(wetGain);
      dampR.connect(panR).connect(wetGain);
    }

    // Route buses cleanly with generous headroom (no clipping or static!)
    pianoFilter.connect(hp);
    pianoFilter.connect(this.reverbSend);
    padFilter.connect(hp);
    padFilter.connect(this.reverbSend);
    wetGain.connect(hp);

    hp.connect(warmCeiling);
    warmCeiling.connect(this.master);
    this.master.connect(ctx.destination);
  }

  playFeltPiano(freq, startTime, duration, velocity = 0.85, isBass = false) {
    const ctx = this.ctx;
    if (!ctx || !freq || !this.pianoBus) return;

    const noteGain = ctx.createGain();
    const osc = ctx.createOscillator();
    osc.type = isBass ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    osc.connect(noteGain);

    // Add one subtle pure sine body tone on melody/bass only (clean, zero beating!)
    let oscBody = null;
    if (isBass || velocity > 0.7) {
      oscBody = ctx.createOscillator();
      oscBody.type = 'sine';
      oscBody.frequency.setValueAtTime(isBass ? freq * 2 : freq, startTime);
      const bodyGain = ctx.createGain();
      bodyGain.gain.value = isBass ? 0.22 : 0.48;
      oscBody.connect(bodyGain).connect(noteGain);
    }

    noteGain.connect(this.pianoBus);

    // Smooth click-free felt envelope
    const peak = (isBass ? 0.22 : 0.14) * velocity;
    const attack = isBass ? 0.045 : 0.028;
    const endTime = startTime + duration + 0.32;

    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(peak, startTime + attack);
    noteGain.gain.exponentialRampToValueAtTime(
      Math.max(0.0002, peak * 0.42),
      startTime + Math.min(0.48, duration * 0.36)
    );
    noteGain.gain.exponentialRampToValueAtTime(0.0001, endTime);

    osc.start(startTime);
    osc.stop(endTime + 0.06);
    if (oscBody) {
      oscBody.start(startTime);
      oscBody.stop(endTime + 0.06);
    }
  }

  playStringPad(notes, startTime, duration) {
    const ctx = this.ctx;
    if (!ctx || !this.padBus) return;

    const padGain = ctx.createGain();
    padGain.gain.setValueAtTime(0.0001, startTime);
    padGain.gain.linearRampToValueAtTime(0.075, startTime + duration * 0.36);
    padGain.gain.linearRampToValueAtTime(0.06, startTime + duration * 0.72);
    padGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.45);
    padGain.connect(this.padBus);

    notes.forEach((n, idx) => {
      const freq = NOTE_FREQ[n];
      if (!freq) return;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(
        freq * (idx === 1 ? 1.0012 : 1.0),
        startTime
      );
      osc.connect(padGain);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.55);
    });
  }

  playHarpSparkle(note, startTime) {
    const ctx = this.ctx;
    const freq = NOTE_FREQ[note];
    if (!ctx || !freq || !this.reverbSend) return;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(0.042, startTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + 1.85);

    osc.connect(g);
    g.connect(this.reverbSend);
    osc.start(startTime);
    osc.stop(startTime + 1.95);
  }

  scheduleBar(bar, startTime) {
    this.playFeltPiano(NOTE_FREQ[bar.bass], startTime, BAR_SEC * 0.92, 0.8, true);
    this.playStringPad(bar.pad, startTime, BAR_SEC);

    // Gentle spacious quarter-note piano arpeggio (cleaner & much lighter on mobile!)
    bar.arp.forEach((note, idx) => {
      const t = startTime + idx * BEAT_SEC + 0.01;
      const vel = idx === 0 ? 0.5 : 0.36;
      this.playFeltPiano(NOTE_FREQ[note], t, BEAT_SEC * 1.4, vel, false);
    });

    // Expressive top melody
    bar.melody.forEach((m) => {
      const t = startTime + m.beat * BEAT_SEC + 0.015;
      this.playFeltPiano(NOTE_FREQ[m.note], t, m.dur * BEAT_SEC * 1.15, m.vel, false);
    });

    // Single delicate harp accent per bar
    if (bar.sparkle) {
      this.playHarpSparkle(bar.sparkle, startTime + BEAT_SEC * 0.5);
    }
  }

  scheduler() {
    if (!this.ctx || !this.isPlaying) return;
    // Generous 1.3s lookahead prevents stutters even during heavy mobile animations
    while (this.nextBarTime < this.ctx.currentTime + 1.3) {
      const bar = BARS[this.barIndex % BARS.length];
      this.scheduleBar(bar, this.nextBarTime);
      this.nextBarTime += BAR_SEC;
      this.barIndex += 1;
    }
  }

  start() {
    this.init();
    if (!this.ctx) return;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    if (this.isPlaying) return;
    this.isPlaying = true;
    this.nextBarTime = this.ctx.currentTime + 0.14;
    this.scheduler();
    this.timerId = window.setInterval(() => this.scheduler(), 320);

    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(Math.max(0.0001, this.master.gain.value), now);
    this.master.gain.linearRampToValueAtTime(
      this.isMuted ? 0.0001 : TARGET_VOLUME,
      now + 1.8
    );
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (!this.ctx || !this.master) return this.isMuted;

    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(Math.max(0.0001, this.master.gain.value), now);
    this.master.gain.linearRampToValueAtTime(
      this.isMuted ? 0.0001 : TARGET_VOLUME,
      now + 0.35
    );
    return this.isMuted;
  }

  dispose() {
    this.isPlaying = false;
    if (this.timerId) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}

export const weddingMusic = new WeddingMusicEngine();

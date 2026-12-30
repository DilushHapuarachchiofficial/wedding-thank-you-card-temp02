/**
 * Original synthesized romantic wedding soundtrack (Web Audio API).
 * Warm felt piano, ethereal string pad swell, delicate harp shimmer,
 * and a generated stereo concert-hall convolution reverb.
 *
 * 0 KB download, zero broken external links, seamless loop, starts cleanly
 * inside the user's tap gesture on desktop, Android, and iOS Safari.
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

// 8-bar romantic ballad in F major (4/4, ~66 BPM -> 3.63s per bar)
const BARS = [
  {
    // Fmaj9
    bass: 'F2',
    pad: ['F3', 'A3', 'C4', 'E4'],
    arp: ['C3', 'G3', 'A3', 'C4', 'E4', 'A3', 'G3', 'C4'],
    melody: [
      { beat: 0, note: 'A4', dur: 1.4, vel: 0.92 },
      { beat: 1.5, note: 'C5', dur: 1.0, vel: 0.84 },
      { beat: 2.5, note: 'G4', dur: 0.9, vel: 0.78 },
      { beat: 3.25, note: 'F4', dur: 1.2, vel: 0.8 },
    ],
    sparkle: ['E5', 'A5'],
  },
  {
    // C/E
    bass: 'E2',
    pad: ['E3', 'G3', 'C4', 'E4'],
    arp: ['C3', 'G3', 'C4', 'E4', 'G4', 'E4', 'C4', 'G3'],
    melody: [
      { beat: 0, note: 'E4', dur: 1.2, vel: 0.82 },
      { beat: 1.25, note: 'G4', dur: 0.9, vel: 0.86 },
      { beat: 2.25, note: 'D5', dur: 1.1, vel: 0.94 },
      { beat: 3.25, note: 'C5', dur: 1.3, vel: 0.86 },
    ],
    sparkle: ['G5'],
  },
  {
    // Dm9
    bass: 'D2',
    pad: ['F3', 'A3', 'C4', 'E4'],
    arp: ['A2', 'F3', 'A3', 'C4', 'E4', 'C4', 'A3', 'F3'],
    melody: [
      { beat: 0, note: 'A4', dur: 1.5, vel: 0.94 },
      { beat: 1.75, note: 'F4', dur: 0.85, vel: 0.8 },
      { beat: 2.5, note: 'E4', dur: 0.85, vel: 0.78 },
      { beat: 3.25, note: 'D4', dur: 1.4, vel: 0.82 },
    ],
    sparkle: ['F5', 'A5'],
  },
  {
    // Bbmaj7
    bass: 'Bb1',
    pad: ['F3', 'A3', 'Bb3', 'D4'],
    arp: ['F2', 'D3', 'F3', 'A3', 'C4', 'A3', 'F3', 'D3'],
    melody: [
      { beat: 0, note: 'D4', dur: 1.0, vel: 0.8 },
      { beat: 1.0, note: 'F4', dur: 1.0, vel: 0.84 },
      { beat: 2.0, note: 'A4', dur: 1.0, vel: 0.9 },
      { beat: 3.0, note: 'C5', dur: 1.4, vel: 0.94 },
    ],
    sparkle: ['D5', 'F5'],
  },
  {
    // F/A
    bass: 'A2',
    pad: ['F3', 'A3', 'C4', 'F4'],
    arp: ['F3', 'C4', 'F4', 'A4', 'C5', 'A4', 'F4', 'C4'],
    melody: [
      { beat: 0, note: 'C5', dur: 1.35, vel: 0.95 },
      { beat: 1.5, note: 'Bb4', dur: 0.8, vel: 0.85 },
      { beat: 2.25, note: 'A4', dur: 0.9, vel: 0.86 },
      { beat: 3.15, note: 'G4', dur: 1.2, vel: 0.8 },
    ],
    sparkle: ['A5'],
  },
  {
    // Gm9
    bass: 'G2',
    pad: ['F3', 'A3', 'Bb3', 'D4'],
    arp: ['D3', 'Bb3', 'D4', 'F4', 'A4', 'F4', 'D4', 'Bb3'],
    melody: [
      { beat: 0, note: 'Bb4', dur: 1.2, vel: 0.88 },
      { beat: 1.25, note: 'D5', dur: 1.25, vel: 0.94 },
      { beat: 2.5, note: 'A4', dur: 0.85, vel: 0.82 },
      { beat: 3.25, note: 'G4', dur: 1.1, vel: 0.78 },
    ],
    sparkle: ['G5'],
  },
  {
    // C9sus4 -> C7
    bass: 'C2',
    pad: ['G3', 'Bb3', 'D4', 'E4'],
    arp: ['G2', 'C3', 'F3', 'G3', 'Bb3', 'E4', 'G3', 'C4'],
    melody: [
      { beat: 0, note: 'F4', dur: 1.0, vel: 0.8 },
      { beat: 1.0, note: 'G4', dur: 1.0, vel: 0.86 },
      { beat: 2.0, note: 'A4', dur: 1.05, vel: 0.92 },
      { beat: 3.0, note: 'G4', dur: 1.35, vel: 0.85 },
    ],
    sparkle: ['E5'],
  },
  {
    // Fmaj7 peaceful resolution
    bass: 'F2',
    pad: ['F3', 'A3', 'C4', 'E4'],
    arp: ['C3', 'A3', 'C4', 'E4', 'F4', 'A4', 'E4', 'C4'],
    melody: [
      { beat: 0, note: 'F4', dur: 2.1, vel: 0.9 },
      { beat: 2.25, note: 'A4', dur: 0.9, vel: 0.82 },
      { beat: 3.15, note: 'C5', dur: 1.6, vel: 0.86 },
    ],
    sparkle: ['F5', 'C5'],
  },
];

const BPM = 66;
const BEAT_SEC = 60 / BPM;
const BAR_SEC = BEAT_SEC * 4;
const TARGET_VOLUME = 0.56;

function createHallImpulse(ctx, seconds = 3.1, decay = 2.6) {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * seconds);
  const impulse = ctx.createBuffer(2, length, sampleRate);

  for (let ch = 0; ch < 2; ch++) {
    const channelData = impulse.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length;
      const env = Math.pow(1 - t, decay);
      // Warm damped hall tail (low-pass smoothed stereo noise)
      const white = (Math.random() * 2 - 1) * env;
      lp = lp * 0.62 + white * 0.38;
      // Gentle pre-delay swell for natural ballroom space
      const swell = Math.min(1, i / (sampleRate * 0.03));
      channelData[i] = lp * swell * 0.55;
    }
  }
  return impulse;
}

class WeddingMusicEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.dryGain = null;
    this.reverbSend = null;
    this.convolver = null;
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

    this.ctx = new AudioCtx();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.0001;

    // Gentle warm mastering limiter/compressor
    const comp = this.ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 18;
    comp.ratio.value = 3;
    comp.attack.value = 0.025;
    comp.release.value = 0.25;

    this.dryGain = this.ctx.createGain();
    this.dryGain.gain.value = 0.72;

    this.reverbSend = this.ctx.createGain();
    this.reverbSend.gain.value = 0.48;

    this.convolver = this.ctx.createConvolver();
    this.convolver.buffer = createHallImpulse(this.ctx, 3.2, 2.5);

    const reverbTone = this.ctx.createBiquadFilter();
    reverbTone.type = 'lowpass';
    reverbTone.frequency.value = 2600;

    this.dryGain.connect(comp);
    this.reverbSend.connect(this.convolver);
    this.convolver.connect(reverbTone);
    reverbTone.connect(comp);
    comp.connect(this.master);
    this.master.connect(this.ctx.destination);
  }

  playFeltPiano(freq, startTime, duration, velocity = 0.85, isBass = false) {
    const ctx = this.ctx;
    if (!ctx || !freq) return;

    const noteGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(
      isBass ? 520 : 1950 * velocity + 480,
      startTime
    );
    filter.frequency.exponentialRampToValueAtTime(
      isBass ? 240 : 620,
      startTime + duration
    );

    // Warm dual slightly-detuned harmonics like a soft intimate felt piano
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const osc3 = ctx.createOscillator();

    osc1.type = 'triangle';
    osc2.type = 'sine';
    osc3.type = 'sine';

    osc1.frequency.setValueAtTime(freq, startTime);
    osc2.frequency.setValueAtTime(freq * 1.0014, startTime);
    osc3.frequency.setValueAtTime(freq * 2, startTime);

    const g1 = ctx.createGain();
    const g2 = ctx.createGain();
    const g3 = ctx.createGain();
    g1.gain.value = isBass ? 0.58 : 0.42;
    g2.gain.value = isBass ? 0.48 : 0.54;
    g3.gain.value = isBass ? 0.08 : 0.14;

    osc1.connect(g1).connect(filter);
    osc2.connect(g2).connect(filter);
    osc3.connect(g3).connect(filter);
    filter.connect(noteGain);

    noteGain.connect(this.dryGain);
    noteGain.connect(this.reverbSend);

    const peak = (isBass ? 0.18 : 0.135) * velocity;
    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(peak, startTime + (isBass ? 0.032 : 0.018));
    noteGain.gain.exponentialRampToValueAtTime(peak * 0.42, startTime + Math.min(0.45, duration * 0.32));
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.55);

    const stopAt = startTime + duration + 0.65;
    osc1.start(startTime);
    osc2.start(startTime);
    osc3.start(startTime);
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    osc3.stop(stopAt);
  }

  playStringPad(notes, startTime, duration) {
    const ctx = this.ctx;
    if (!ctx) return;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 820;

    const padGain = ctx.createGain();
    padGain.gain.setValueAtTime(0.0001, startTime);
    padGain.gain.linearRampToValueAtTime(0.055, startTime + duration * 0.35);
    padGain.gain.linearRampToValueAtTime(0.048, startTime + duration * 0.72);
    padGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.8);

    filter.connect(padGain);
    padGain.connect(this.reverbSend);
    padGain.connect(this.dryGain);

    notes.forEach((n, idx) => {
      const freq = NOTE_FREQ[n];
      if (!freq) return;
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
      // Soft lush ensemble detune
      osc.frequency.setValueAtTime(freq * (idx % 2 === 0 ? 0.9985 : 1.0015), startTime);
      osc.connect(filter);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.95);
    });
  }

  playHarpSparkle(note, startTime) {
    const ctx = this.ctx;
    const freq = NOTE_FREQ[note];
    if (!ctx || !freq) return;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(0.032, startTime + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + 2.4);

    osc.connect(g);
    g.connect(this.reverbSend);
    osc.start(startTime);
    osc.stop(startTime + 2.5);
  }

  scheduleBar(bar, startTime) {
    // Deep warm bass root
    this.playFeltPiano(NOTE_FREQ[bar.bass], startTime, BAR_SEC * 0.95, 0.78, true);

    // Silky background string swell
    this.playStringPad(bar.pad, startTime, BAR_SEC);

    // Flowing eighth-note piano arpeggio with subtle human rubato
    bar.arp.forEach((note, idx) => {
      const human = (Math.sin(idx * 2.1 + this.barIndex) * 0.012);
      const t = startTime + idx * (BEAT_SEC * 0.5) + human;
      const vel = idx % 4 === 0 ? 0.52 : 0.36 + (idx % 2) * 0.06;
      this.playFeltPiano(NOTE_FREQ[note], t, BEAT_SEC * 1.65, vel, false);
    });

    // Expressive top melody
    bar.melody.forEach((m) => {
      const t = startTime + m.beat * BEAT_SEC + 0.015;
      this.playFeltPiano(NOTE_FREQ[m.note], t, m.dur * BEAT_SEC * 1.25, m.vel, false);
    });

    // Delicate ethereal harp shimmer accents
    bar.sparkle.forEach((note, idx) => {
      this.playHarpSparkle(note, startTime + idx * BEAT_SEC * 1.75 + 0.12);
    });
  }

  scheduler() {
    if (!this.ctx || !this.isPlaying) return;
    while (this.nextBarTime < this.ctx.currentTime + 0.8) {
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
    this.nextBarTime = this.ctx.currentTime + 0.08;
    this.scheduler();
    this.timerId = window.setInterval(() => this.scheduler(), 220);

    // Lush slow fade-in synced with the petal scatter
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

(function (global) {
  'use strict';
  const PENTATONIC = [130.81, 146.83, 164.81, 196.00, 220.00, 261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25, 783.99, 880.00];
  class GuofengAudio {
    constructor() { this.ctx = null; this.enabled = false; this.master = null; this.lastBrushTime = 0; }
    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = global.AudioContext || global.webkitAudioContext;
        if (!AudioCtx) return false;
        this.ctx = new AudioCtx();
        this.master = this.ctx.createGain();
        this.master.gain.value = 0.28;
        this.master.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return true;
    }
    toggle() {
      if (!this.enabled) {
        if (!this.ensureContext()) return false;
        this.enabled = true;
        this.playChime(0);
      } else { this.enabled = false; }
      return this.enabled;
    }
    playPluck(normX = 0.5, intensity = 0.7) {
      if (!this.enabled || !this.ensureContext()) return;
      const now = this.ctx.currentTime;
      const idx = Math.max(0, Math.min(PENTATONIC.length - 1, Math.floor(normX * PENTATONIC.length)));
      const freq = PENTATONIC[idx];
      const osc1 = this.ctx.createOscillator(), osc2 = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter(), gain = this.ctx.createGain(), osc2Gain = this.ctx.createGain();
      osc1.type = 'triangle'; osc2.type = 'sine';
      osc1.frequency.setValueAtTime(freq * 0.992, now);
      osc1.frequency.exponentialRampToValueAtTime(freq, now + 0.08);
      osc2.frequency.setValueAtTime(freq * 2, now);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(Math.min(3600, freq * 6.5), now);
      filter.frequency.exponentialRampToValueAtTime(Math.max(240, freq * 1.4), now + 1.8);
      const peak = Math.min(0.42, 0.16 + intensity * 0.24);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 2.1);
      osc2Gain.gain.value = 0.25;
      osc1.connect(filter); osc2.connect(osc2Gain); osc2Gain.connect(filter); filter.connect(gain); gain.connect(this.master);
      osc1.start(now); osc2.start(now); osc1.stop(now + 2.2); osc2.stop(now + 2.2);
    }
    playBrushWhisper(normX, speed) {
      if (!this.enabled || !this.ensureContext()) return;
      const now = this.ctx.currentTime;
      if (now - this.lastBrushTime < 0.22 || speed < 24) return;
      this.lastBrushTime = now;
      const idx = 8 + Math.floor(Math.max(0, Math.min(0.99, normX)) * 7);
      const freq = PENTATONIC[Math.min(PENTATONIC.length - 1, idx)];
      const osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
      osc.type = 'sine'; osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.055, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.75);
      osc.connect(gain); gain.connect(this.master); osc.start(now); osc.stop(now + 0.8);
    }
    playChime(realmIndex = 0) {
      if (!this.enabled || !this.ensureContext()) return;
      const now = this.ctx.currentTime;
      const roots = [261.63, 293.66, 329.63, 196.00];
      const base = roots[realmIndex % roots.length];
      [{ ratio: 1.0, amp: 0.30, dur: 3.1 }, { ratio: 1.5, amp: 0.16, dur: 2.5 }, { ratio: 2.0, amp: 0.11, dur: 1.9 }, { ratio: 2.99, amp: 0.05, dur: 1.3 }].forEach((p, idx) => {
        const osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
        osc.type = idx === 0 ? 'sine' : 'triangle'; osc.frequency.setValueAtTime(base * p.ratio, now);
        gain.gain.setValueAtTime(0.0001, now); gain.gain.linearRampToValueAtTime(p.amp, now + 0.018); gain.gain.exponentialRampToValueAtTime(0.0006, now + p.dur);
        osc.connect(gain); gain.connect(this.master); osc.start(now); osc.stop(now + p.dur + 0.1);
      });
    }
    playBurst() {
      if (!this.enabled || !this.ensureContext()) return;
      const now = this.ctx.currentTime;
      [196.00, 293.66, 392.00, 523.25, 659.25].forEach((freq, i) => {
        const osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
        osc.type = i < 2 ? 'triangle' : 'sine';
        const start = now + i * 0.045;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.0001, start); gain.gain.linearRampToValueAtTime(0.18 - i * 0.02, start + 0.02); gain.gain.exponentialRampToValueAtTime(0.0006, start + 2.6);
        osc.connect(gain); gain.connect(this.master); osc.start(start); osc.stop(start + 2.7);
      });
    }
  }
  global.GuofengAudio = new GuofengAudio();
})(window);

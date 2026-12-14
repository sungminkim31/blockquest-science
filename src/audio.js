// Retro 8-bit Web Audio synthesizer (no external audio files needed)
class RetroAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensureCtx() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  tone(freq, duration = 0.12, type = 'square', volume = 0.12, delay = 0) {
    const ctx = this.ensureCtx();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  playHit() {
    this.tone(320, 0.08, 'square', 0.14, 0);
    this.tone(520, 0.12, 'square', 0.13, 0.06);
    this.tone(760, 0.14, 'triangle', 0.12, 0.12);
  }

  playCrit() {
    this.tone(440, 0.08, 'sawtooth', 0.16, 0);
    this.tone(660, 0.09, 'sawtooth', 0.16, 0.07);
    this.tone(880, 0.11, 'square', 0.16, 0.14);
    this.tone(1180, 0.2, 'triangle', 0.15, 0.21);
  }

  playHurt() {
    this.tone(220, 0.12, 'sawtooth', 0.15, 0);
    this.tone(145, 0.18, 'sawtooth', 0.14, 0.09);
  }

  playCraft() {
    this.tone(523, 0.08, 'triangle', 0.14, 0);
    this.tone(659, 0.08, 'triangle', 0.14, 0.08);
    this.tone(784, 0.18, 'square', 0.12, 0.16);
  }

  playHeal() {
    this.tone(392, 0.09, 'sine', 0.15, 0);
    this.tone(523, 0.11, 'sine', 0.15, 0.09);
    this.tone(659, 0.16, 'sine', 0.15, 0.18);
  }

  playVictory() {
    const notes = [523, 659, 784, 1046];
    notes.forEach((n, i) => {
      this.tone(n, i === 3 ? 0.35 : 0.12, 'square', 0.12, i * 0.11);
    });
  }

  playDefeat() {
    const notes = [330, 294, 247, 196];
    notes.forEach((n, i) => {
      this.tone(n, 0.18, 'sawtooth', 0.12, i * 0.14);
    });
  }

  playClick() {
    this.tone(600, 0.04, 'square', 0.07, 0);
  }
}

export const audio = new RetroAudio();

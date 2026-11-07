// Softie & Cute Sound Engine (Pure Web Audio API)
class SoftieSoundEngine {
  constructor() {
    this.ctx = null;
    this.isMuted = true; // default muted
  }

  init() {
    if (this.ctx) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    this.ctx = new AudioContext();
  }

  toggleSound() {
    if (!this.ctx) this.init();
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    this.isMuted = !this.isMuted;
    if (!this.isMuted) {
      this.playChime();
    }
    return !this.isMuted;
  }

  // Cute bubble pop
  playPop() {
    if (!this.ctx || this.isMuted) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(450, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(800, this.ctx.currentTime + 0.08);

    gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.09);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.1);
  }

  // Sweet music box / marimba chime
  playChime() {
    if (!this.ctx || this.isMuted) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();

    const freqs = [523.25, 659.25, 783.99]; // C5, E5, G5
    freqs.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, this.ctx.currentTime + (idx * 0.06));

      gain.gain.setValueAtTime(0.05, this.ctx.currentTime + (idx * 0.06));
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + (idx * 0.06) + 0.6);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(this.ctx.currentTime + (idx * 0.06));
      osc.stop(this.ctx.currentTime + (idx * 0.06) + 0.65);
    });
  }
}

export const softieSound = new SoftieSoundEngine();


// Pure Web Audio API futuristic sound synthesizer
// Completely self-contained - zero audio file downloads required

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = true;
  private droneOsc: OscillatorNode | null = null;
  private droneGain: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;

  public init() {
    if (this.ctx) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      // Master filter
      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = 'lowpass';
      this.filter.frequency.setValueAtTime(450, this.ctx.currentTime);

      // Drone oscillator
      this.droneOsc = this.ctx.createOscillator();
      this.droneOsc.type = 'sine';
      this.droneOsc.frequency.setValueAtTime(55, this.ctx.currentTime); // Low A

      // Drone gain
      this.droneGain = this.ctx.createGain();
      this.droneGain.gain.setValueAtTime(0, this.ctx.currentTime);

      this.droneOsc.connect(this.filter);
      this.filter.connect(this.droneGain);
      this.droneGain.connect(this.ctx.destination);

      this.droneOsc.start();
    } catch {
      // AudioContext not supported or restricted
    }
  }

  public toggleMute(): boolean {
    if (!this.ctx) {
      this.init();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    this.isMuted = !this.isMuted;

    if (this.droneGain && this.ctx) {
      const targetGain = this.isMuted ? 0 : 0.08;
      this.droneGain.gain.setTargetAtTime(targetGain, this.ctx.currentTime, 0.2);
    }

    if (!this.isMuted) {
      this.playChime(660, 'sine', 0.15, 0.05);
    }

    return !this.isMuted;
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public updateScrollAudio(velocity: number, progress: number) {
    if (this.isMuted || !this.ctx || !this.filter || !this.droneOsc) return;

    // Modulate filter and drone freq based on scroll velocity and progress
    const cutoff = Math.min(2200, 350 + Math.abs(velocity) * 1200 + progress * 600);
    this.filter.frequency.setTargetAtTime(cutoff, this.ctx.currentTime, 0.05);

    const freq = 55 + progress * 33 + Math.min(40, Math.abs(velocity) * 20);
    this.droneOsc.frequency.setTargetAtTime(freq, this.ctx.currentTime, 0.1);
  }

  public playChime(freq = 440, type: OscillatorType = 'sine', duration = 0.25, volume = 0.08) {
    if (this.isMuted || !this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(volume, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch {
      // Ignore audio glitch
    }
  }

  public playSectorSound(sectorIndex: number) {
    if (this.isMuted || !this.ctx) return;
    const baseFreqs = [220, 277.18, 329.63, 440, 554.37];
    const freq = baseFreqs[sectorIndex % baseFreqs.length] || 330;
    this.playChime(freq, 'triangle', 0.4, 0.07);
    setTimeout(() => {
      this.playChime(freq * 1.5, 'sine', 0.5, 0.04);
    }, 80);
  }

  public playPulseSound() {
    if (this.isMuted || !this.ctx) return;
    this.playChime(520, 'sine', 0.35, 0.1);
    setTimeout(() => {
      this.playChime(780, 'sine', 0.25, 0.06);
    }, 60);
  }
}

export const soundEngine = new AmbientAudioEngine();

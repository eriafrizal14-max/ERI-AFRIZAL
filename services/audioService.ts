// Simple Web Audio API wrapper to generate game sounds without external assets
class AudioService {
  private context: AudioContext | null = null;

  private getContext(): AudioContext | null {
    if (!this.context) {
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioContextClass) {
          this.context = new AudioContextClass();
        }
      } catch (e) {
        console.error("Web Audio API not supported", e);
      }
    }
    return this.context;
  }

  // Ensure context is running (browser requires user interaction first)
  public async resume() {
    const ctx = this.getContext();
    if (ctx && ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch (e) {
        console.warn("Could not resume audio context", e);
      }
    }
  }

  private playTone(
    freq: number, 
    type: OscillatorType, 
    duration: number, 
    startTimeOffset: number = 0, 
    volume: number = 0.1
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + startTimeOffset);

    // Envelope for smoother sound (avoid clicks)
    gain.gain.setValueAtTime(0, ctx.currentTime + startTimeOffset);
    gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + startTimeOffset + (duration * 0.1));
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + startTimeOffset + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime + startTimeOffset);
    osc.stop(ctx.currentTime + startTimeOffset + duration);
  }

  public playSelect() {
    this.resume();
    // High pitched short 'pop' - Sine wave
    this.playTone(800, 'sine', 0.1, 0, 0.1);
  }

  public playCorrect() {
    this.resume();
    // Happy major chord arpeggio (C Major)
    this.playTone(523.25, 'sine', 0.3, 0, 0.1);    // C5
    this.playTone(659.25, 'sine', 0.3, 0.1, 0.1);  // E5
    this.playTone(783.99, 'sine', 0.6, 0.2, 0.1);  // G5
  }

  public playIncorrect() {
    this.resume();
    // Low pitched 'thud' or error buzz - Sawtooth for dissonance
    this.playTone(150, 'sawtooth', 0.2, 0, 0.1);
    this.playTone(120, 'sawtooth', 0.4, 0.1, 0.1);
  }

  public playWin() {
    this.resume();
    // Fanfare sequence
    const now = 0;
    const vol = 0.1;
    this.playTone(523.25, 'triangle', 0.2, now, vol);       // C5
    this.playTone(523.25, 'triangle', 0.2, now + 0.2, vol); // C5
    this.playTone(523.25, 'triangle', 0.2, now + 0.4, vol); // C5
    this.playTone(783.99, 'triangle', 0.8, now + 0.6, vol); // G5
  }
}

export const audioService = new AudioService();

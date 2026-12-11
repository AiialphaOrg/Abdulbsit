// Pure instrumental soundtrack player (100% voice-free, instrumental music only)
class SoundManager {
  constructor() {
    this.isMuted = true;
    this.isInitialized = false;
    this.soundtrack = null;
    this.audioCtx = null;
    this.listeners = new Set();

    // Local clean instrumental soundtrack (zero voiceover, no talking)
    this.soundtrackUrl = '/audio/soundtrack.mp3';
  }

  init() {
    if (this.isInitialized) return;
    try {
      this.soundtrack = new Audio(this.soundtrackUrl);
      this.soundtrack.loop = true;
      this.soundtrack.volume = 0.5;
      this.soundtrack.preload = 'auto';

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.audioCtx = new AudioCtx();
      }

      this.isInitialized = true;
    } catch (e) {
      console.warn('Audio init error:', e);
    }
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    this.listeners.forEach((fn) => fn(!this.isMuted));
  }

  toggleSound() {
    this.init();
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }

    this.isMuted = !this.isMuted;
    if (!this.isMuted) {
      if (this.soundtrack) {
        this.soundtrack.currentTime = 0;
        this.soundtrack.play().catch((err) => {
          console.warn('Autoplay blocked or failed:', err);
        });
      }
      this.playSynthesizedBlip();
    } else {
      if (this.soundtrack) {
        this.soundtrack.pause();
      }
    }
    this.notify();
    return !this.isMuted;
  }

  playClick() {
    if (this.isMuted) return;
    this.playSynthesizedBlip();
  }

  playSynthesizedBlip() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = this.audioCtx || new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.04);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.04);
    } catch (e) {}
  }
}

export const soundManager = new SoundManager();

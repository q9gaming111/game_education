import { NUMBERS } from '../data/numbers';
import type { AnimalId, AnimalItem, LanguageMode } from '../types/game';
import { resolveAssetUrl } from '../utils/assetUrl';

export type SfxType = 'tap' | 'correct' | 'wrong' | 'pop' | 'star' | 'victory';

const AUDIO_ASSET_VERSION = 'v2';

function withVersion(url: string): string {
  const resolved = resolveAssetUrl(url);
  return resolved.includes('?') ? `${resolved}&${AUDIO_ASSET_VERSION}` : `${resolved}?${AUDIO_ASSET_VERSION}`;
}

class AudioEngine {
  private ctx: AudioContext | null = null;
  private bufferCache = new Map<string, AudioBuffer | null>();
  private animalManifest: Record<string, string> | null = null;
  private manifestPromise: Promise<Record<string, string>> | null = null;
  private voiceKeys: Set<string> | null = null;
  private voiceManifestPromise: Promise<Set<string>> | null = null;

  private activeAnimalSource: AudioBufferSourceNode | null = null;
  private activeAnimalOsc: OscillatorNode | null = null;
  private activeAnimalResolve: (() => void) | null = null;
  private animalSessionId = 0;

  private activeVoiceSource: AudioBufferSourceNode | null = null;
  private activeVoiceResolve: (() => void) | null = null;
  private voiceSessionId = 0;

  private soundEnabled = true;
  private bgmEnabled = false;
  private bgmTimer: number | null = null;
  private bgmStep = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public unlock(): void {
    const ctx = this.ensureContext();
    if (ctx) {
      try {
        const silent = ctx.createBuffer(1, 1, 22050);
        const src = ctx.createBufferSource();
        src.buffer = silent;
        src.connect(ctx.destination);
        src.start(0);
      } catch {
        // Ignore Safari unlock fallback errors
      }
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.getVoices();
      } catch {
        // Ignore
      }
    }
    void this.loadAnimalManifest();
    void this.loadVoiceManifest();
  }

  public setSoundEnabled(enabled: boolean): void {
    this.soundEnabled = enabled;
    if (!enabled) {
      this.stopAllActiveAudio();
    }
  }

  public setBgmEnabled(enabled: boolean): void {
    this.bgmEnabled = enabled;
    if (enabled && this.soundEnabled) {
      this.startBgmLoop();
    } else {
      this.stopBgmLoop();
    }
  }

  private async loadAnimalManifest(): Promise<Record<string, string>> {
    if (this.animalManifest) return this.animalManifest;
    if (!this.manifestPromise) {
      this.manifestPromise = fetch(withVersion('/assets/audio/animals/manifest.json'))
        .then((r) => (r.ok ? r.json() : {}))
        .then((json: Record<string, string>) => {
          this.animalManifest = json;
          return json;
        })
        .catch(() => {
          this.animalManifest = {};
          return {};
        });
    }
    return this.manifestPromise;
  }

  private async loadVoiceManifest(): Promise<Set<string>> {
    if (this.voiceKeys) return this.voiceKeys;
    if (!this.voiceManifestPromise) {
      this.voiceManifestPromise = fetch(withVersion('/assets/audio/voice/manifest.json'))
        .then((r) => (r.ok ? r.json() : {}))
        .then((json: { keys?: string[] }) => {
          const set = new Set<string>(Array.isArray(json.keys) ? json.keys : []);
          this.voiceKeys = set;
          return set;
        })
        .catch(() => {
          const empty = new Set<string>();
          this.voiceKeys = empty;
          return empty;
        });
    }
    return this.voiceManifestPromise;
  }

  private async loadAudioBuffer(url: string): Promise<AudioBuffer | null> {
    const versionedUrl = withVersion(url);
    if (this.bufferCache.has(versionedUrl)) {
      return this.bufferCache.get(versionedUrl) ?? null;
    }
    const ctx = this.ensureContext();
    if (!ctx) return null;
    try {
      const res = await fetch(versionedUrl);
      if (!res.ok) {
        this.bufferCache.set(versionedUrl, null);
        return null;
      }
      const arr = await res.arrayBuffer();
      const decoded = await ctx.decodeAudioData(arr);
      this.bufferCache.set(versionedUrl, decoded);
      return decoded;
    } catch {
      this.bufferCache.set(versionedUrl, null);
      return null;
    }
  }

  public stopAnimalSound(): void {
    this.animalSessionId += 1;
    if (this.activeAnimalSource) {
      try {
        this.activeAnimalSource.onended = null;
        this.activeAnimalSource.stop();
      } catch {
        // Ignore
      }
      this.activeAnimalSource = null;
    }
    if (this.activeAnimalOsc) {
      try {
        this.activeAnimalOsc.onended = null;
        this.activeAnimalOsc.stop();
      } catch {
        // Ignore
      }
      this.activeAnimalOsc = null;
    }
    if (this.activeAnimalResolve) {
      const done = this.activeAnimalResolve;
      this.activeAnimalResolve = null;
      done();
    }
  }

  public stopVoice(): void {
    this.voiceSessionId += 1;
    if (this.activeVoiceSource) {
      try {
        this.activeVoiceSource.onended = null;
        this.activeVoiceSource.stop();
      } catch {
        // Ignore
      }
      this.activeVoiceSource = null;
    }
    if (this.activeVoiceResolve) {
      const done = this.activeVoiceResolve;
      this.activeVoiceResolve = null;
      done();
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
  }

  public stopSpeech(): void {
    this.stopVoice();
  }

  public stopAllActiveAudio(): void {
    this.stopVoice();
    this.stopAnimalSound();
  }

  /**
   * Plays the animal's sound and resolves ONLY when the sound finishes playing
   * (or immediately if cancelled via stopAnimalSound).
   */
  public async playAnimalSound(animal: AnimalItem): Promise<void> {
    if (!this.soundEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.stopAnimalSound();
    const session = this.animalSessionId;

    const manifest = await this.loadAnimalManifest();
    if (session !== this.animalSessionId || !this.soundEnabled) return;

    const candidates = Array.from(
      new Set(
        [
          manifest[animal.id],
          animal.soundSrc,
          `/assets/audio/animals/${animal.id}.mp3`,
          `/assets/audio/animals/${animal.id}.wav`,
        ].filter(Boolean) as string[],
      ),
    );

    let buffer: AudioBuffer | null = null;
    for (const url of candidates) {
      buffer = await this.loadAudioBuffer(url);
      if (session !== this.animalSessionId || !this.soundEnabled) return;
      if (buffer) break;
    }

    if (buffer) {
      await new Promise<void>((resolve) => {
        if (session !== this.animalSessionId || !this.soundEnabled) {
          resolve();
          return;
        }
        const src = ctx.createBufferSource();
        const gain = ctx.createGain();
        src.buffer = buffer;
        src.connect(gain);
        gain.connect(ctx.destination);

        const now = ctx.currentTime;
        const playDuration = Math.min(buffer.duration, 2.4);
        gain.gain.setValueAtTime(0.88, now);
        if (playDuration > 0.35) {
          gain.gain.setValueAtTime(0.88, now + playDuration - 0.25);
          gain.gain.exponentialRampToValueAtTime(0.001, now + playDuration);
        }

        const finish = () => {
          if (this.activeAnimalSource === src) this.activeAnimalSource = null;
          if (this.activeAnimalResolve === finish) this.activeAnimalResolve = null;
          resolve();
        };

        this.activeAnimalSource = src;
        this.activeAnimalResolve = finish;
        src.onended = finish;
        src.start(now);
        src.stop(now + playDuration + 0.02);
      });
      return;
    }

    await this.playSynthAnimalFallback(animal.id, session);
  }

  private playSynthAnimalFallback(id: AnimalId, session: number): Promise<void> {
    return new Promise((resolve) => {
      if (session !== this.animalSessionId || !this.soundEnabled) {
        resolve();
        return;
      }
      const ctx = this.ensureContext();
      if (!ctx) {
        resolve();
        return;
      }
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      let dur = 0.52;
      if (id === 'cat') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(780, now + 0.22);
        osc.frequency.exponentialRampToValueAtTime(420, now + 0.55);
        gain.gain.setValueAtTime(0.25, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
        dur = 0.6;
      } else if (id === 'dog') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(280, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.18);
        gain.gain.setValueAtTime(0.28, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        dur = 0.26;
      } else if (id === 'bird' || id === 'dolphin' || id === 'parrot') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1600, now);
        osc.frequency.exponentialRampToValueAtTime(2500, now + 0.14);
        osc.frequency.exponentialRampToValueAtTime(1700, now + 0.28);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
        dur = 0.34;
      } else {
        osc.type = 'sawtooth';
        const isLow = id === 'cow' || id === 'lion' || id === 'tiger' || id === 'bear' || id === 'whale';
        osc.frequency.setValueAtTime(isLow ? 145 : 320, now);
        osc.frequency.exponentialRampToValueAtTime(isLow ? 110 : 460, now + 0.45);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
        dur = 0.52;
      }

      const finish = () => {
        if (this.activeAnimalOsc === osc) this.activeAnimalOsc = null;
        if (this.activeAnimalResolve === finish) this.activeAnimalResolve = null;
        resolve();
      };

      this.activeAnimalOsc = osc;
      this.activeAnimalResolve = finish;
      osc.onended = finish;
      osc.start(now);
      osc.stop(now + dur);
    });
  }

  private playBufferOnce(buffer: AudioBuffer, sessionId: number): Promise<void> {
    return new Promise((resolve) => {
      if (!this.soundEnabled || sessionId !== this.voiceSessionId) {
        resolve();
        return;
      }
      const ctx = this.ensureContext();
      if (!ctx) {
        resolve();
        return;
      }
      const src = ctx.createBufferSource();
      const gain = ctx.createGain();
      src.buffer = buffer;
      gain.gain.setValueAtTime(1.0, ctx.currentTime);
      src.connect(gain);
      gain.connect(ctx.destination);

      const finish = () => {
        if (this.activeVoiceSource === src) this.activeVoiceSource = null;
        if (this.activeVoiceResolve === finish) this.activeVoiceResolve = null;
        resolve();
      };

      this.activeVoiceSource = src;
      this.activeVoiceResolve = finish;
      src.onended = finish;
      src.start(ctx.currentTime);
    });
  }

  private async playVoiceClip(
    lang: 'vi' | 'en',
    voiceKey: string,
    fallbackText: string,
    sessionId: number,
  ): Promise<void> {
    if (!this.soundEnabled || sessionId !== this.voiceSessionId) return;
    const keys = await this.loadVoiceManifest();
    if (sessionId !== this.voiceSessionId || !this.soundEnabled) return;

    if (keys.size === 0 || keys.has(voiceKey)) {
      const url = `/assets/audio/voice/${lang}/${voiceKey}.mp3`;
      const buffer = await this.loadAudioBuffer(url);
      if (sessionId !== this.voiceSessionId || !this.soundEnabled) return;

      if (buffer) {
        await this.playBufferOnce(buffer, sessionId);
        return;
      }
    }

    await this.speakBrowserSingle(fallbackText, lang === 'vi' ? 'vi-VN' : 'en-US', sessionId);
  }

  public async speakKey(
    voiceKey: string,
    fallbackVi: string,
    fallbackEn: string,
    mode: LanguageMode,
  ): Promise<void> {
    if (!this.soundEnabled) return;
    this.stopVoice();
    const sessionId = this.voiceSessionId;

    if (mode === 'vi') {
      await this.playVoiceClip('vi', voiceKey, fallbackVi, sessionId);
    } else if (mode === 'en') {
      await this.playVoiceClip('en', voiceKey, fallbackEn, sessionId);
    } else {
      await this.playVoiceClip('vi', voiceKey, fallbackVi, sessionId);
      if (sessionId !== this.voiceSessionId) return;
      await new Promise((r) => window.setTimeout(r, 180));
      if (sessionId !== this.voiceSessionId) return;
      await this.playVoiceClip('en', voiceKey, fallbackEn, sessionId);
    }
  }

  private pickVoice(langPrefix: string): SpeechSynthesisVoice | null {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    const exact = voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix.toLowerCase()));
    return exact ?? null;
  }

  private speakBrowserSingle(
    text: string,
    lang: 'vi-VN' | 'en-US',
    sessionId: number,
  ): Promise<void> {
    return new Promise((resolve) => {
      if (
        typeof window === 'undefined' ||
        !('speechSynthesis' in window) ||
        sessionId !== this.voiceSessionId
      ) {
        resolve();
        return;
      }
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(guardTimer);
        if (this.activeVoiceResolve === done) this.activeVoiceResolve = null;
        resolve();
      };
      const guardTimer = window.setTimeout(done, 3500);
      this.activeVoiceResolve = done;

      try {
        const u = new SpeechSynthesisUtterance(text);
        u.lang = lang;
        u.rate = 0.9;
        u.pitch = 1.06;
        u.volume = 1;
        const voice = this.pickVoice(lang.slice(0, 2));
        if (voice) u.voice = voice;
        u.onend = done;
        u.onerror = done;
        window.speechSynthesis.speak(u);
      } catch {
        done();
      }
    });
  }

  public playCountNote(num: number): void {
    if (!this.soundEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const clamped = Math.max(1, Math.min(10, num));
    const freq = NUMBERS[clamped - 1]?.noteFreq ?? 330;
    this.playTone(freq, 0.28, 'triangle', 0.24);
    this.playTone(freq * 2, 0.16, 'sine', 0.08);
  }

  public playSfx(type: SfxType): void {
    if (!this.soundEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (type === 'tap') {
      this.playTone(540, 0.08, 'sine', 0.16, now);
    } else if (type === 'pop') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(860, now + 0.09);
      gain.gain.setValueAtTime(0.26, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.12);
    } else if (type === 'wrong') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(175, now + 0.18);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.24);
    } else if (type === 'correct') {
      [523.25, 659.25, 783.99].forEach((f, idx) => {
        this.playTone(f, 0.22, 'triangle', 0.24, now + idx * 0.08);
      });
    } else if (type === 'star') {
      [659.25, 880, 1046.5].forEach((f, idx) => {
        this.playTone(f, 0.2, 'sine', 0.2, now + idx * 0.07);
      });
    } else if (type === 'victory') {
      const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
      const offsets = [0, 0.11, 0.22, 0.34, 0.5, 0.62];
      notes.forEach((f, i) => {
        this.playTone(f, i === notes.length - 1 ? 0.55 : 0.2, 'triangle', 0.24, now + offsets[i]);
      });
    }
  }

  private playTone(
    freq: number,
    duration: number,
    wave: OscillatorType,
    volume: number,
    startTime?: number,
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = startTime ?? ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(volume, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + duration + 0.02);
  }

  private startBgmLoop(): void {
    if (this.bgmTimer !== null) return;
    const melody = [523.25, 659.25, 587.33, 783.99, 659.25, 523.25, 440.0, 587.33];
    this.bgmTimer = window.setInterval(() => {
      if (!this.soundEnabled || !this.bgmEnabled) return;
      const freq = melody[this.bgmStep % melody.length];
      this.bgmStep += 1;
      this.playTone(freq, 0.45, 'sine', 0.035);
    }, 680);
  }

  private stopBgmLoop(): void {
    if (this.bgmTimer !== null) {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }
}

export const audioEngine = new AudioEngine();

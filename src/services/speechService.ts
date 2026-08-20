/**
 * Web Speech API Service for Catalan Language Synthesis
 * Configured with robust macOS / Tauri desktop compatibility,
 * graceful fallback handling, and voice detection.
 */

export interface SpeechVoiceStatus {
  isAvailable: boolean;
  hasCatalanVoice: boolean;
  catalanVoiceName: string | null;
  allVoicesCount: number;
}

type VoiceStatusListener = (status: SpeechVoiceStatus) => void;

class SpeechService {
  private synth: SpeechSynthesis | null = null;
  private voices: SpeechSynthesisVoice[] = [];
  private catalanVoice: SpeechSynthesisVoice | null = null;
  private listeners: Set<VoiceStatusListener> = new Set();
  private rate: number = 0.9;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
      this.initVoices();
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = () => {
          this.initVoices();
        };
      }
    }
  }

  private initVoices() {
    if (!this.synth) return;
    this.voices = this.synth.getVoices();
    this.catalanVoice = this.findBestCatalanVoice();
    this.notifyListeners();
  }

  private findBestCatalanVoice(): SpeechSynthesisVoice | null {
    if (!this.voices || this.voices.length === 0) return null;

    // 1. Exact match for Catalan language tags
    const exactMatch = this.voices.find(
      (v) =>
        v.lang === 'ca-ES' ||
        v.lang === 'ca_ES' ||
        v.lang.toLowerCase() === 'ca' ||
        v.lang.startsWith('ca-')
    );
    if (exactMatch) return exactMatch;

    // 2. Name contains Catalan identifiers (e.g. "Jordi", "Montserrat", "Catalan")
    const nameMatch = this.voices.find((v) => {
      const name = v.name.toLowerCase();
      return name.includes('catalan') || name.includes('català') || name.includes('jordi') || name.includes('montserrat') || name.includes('pau');
    });
    if (nameMatch) return nameMatch;

    // 3. Spanish (Spain) voice as intelligible phonetic fallback for romance language
    const esEsMatch = this.voices.find((v) => v.lang === 'es-ES' || v.lang.startsWith('es-'));
    if (esEsMatch) return esEsMatch;

    return this.voices[0] || null;
  }

  public getVoiceStatus(): SpeechVoiceStatus {
    const isAvailable = !!this.synth;
    const hasCatalanVoice = !!(
      this.catalanVoice &&
      (this.catalanVoice.lang.toLowerCase().startsWith('ca') ||
        this.catalanVoice.name.toLowerCase().includes('catalan') ||
        this.catalanVoice.name.toLowerCase().includes('jordi') ||
        this.catalanVoice.name.toLowerCase().includes('montserrat'))
    );

    return {
      isAvailable,
      hasCatalanVoice,
      catalanVoiceName: this.catalanVoice ? this.catalanVoice.name : null,
      allVoicesCount: this.voices.length,
    };
  }

  public subscribe(listener: VoiceStatusListener): () => void {
    this.listeners.add(listener);
    listener(this.getVoiceStatus());
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notifyListeners() {
    const status = this.getVoiceStatus();
    this.listeners.forEach((l) => l(status));
  }

  public setRate(newRate: number) {
    this.rate = Math.max(0.5, Math.min(1.5, newRate));
  }

  public getRate(): number {
    return this.rate;
  }

  /**
   * Speak a Catalan phrase with speed control
   */
  public speak(
    text: string,
    options?: {
      slow?: boolean;
      onEnd?: () => void;
      onError?: (err: Error) => void;
    }
  ): boolean {
    if (!this.synth) {
      if (options?.onError) options.onError(new Error('SpeechSynthesis not supported on this platform.'));
      return false;
    }

    try {
      this.synth.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ca-ES';

      if (this.catalanVoice) {
        utterance.voice = this.catalanVoice;
      }

      utterance.rate = options?.slow ? 0.65 : this.rate;
      utterance.pitch = 1.0;

      if (options?.onEnd) {
        utterance.onend = () => options.onEnd?.();
      }

      if (options?.onError) {
        utterance.onerror = (e) => {
          if (e.error !== 'canceled') {
            options.onError?.(new Error(`Speech error: ${e.error}`));
          }
        };
      }

      this.synth.speak(utterance);
      return true;
    } catch (e) {
      console.warn('Speech synthesis playback error:', e);
      if (options?.onError) options.onError(e as Error);
      return false;
    }
  }

  public stop() {
    if (this.synth) {
      this.synth.cancel();
    }
  }
}

export const speechService = new SpeechService();

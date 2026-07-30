/**
 * Web Speech Synthesis API Service wrapper
 * Handles Text-to-Speech (TTS) reading AI responses aloud naturally
 */

class SpeechSynthesisService {
  constructor() {
    this.synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
    this.voices = [];
    this.selectedVoice = null;
    this.initialized = false;

    if (this.synth) {
      this.loadVoices();
      if (typeof window !== 'undefined' && window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = () => this.loadVoices();
      }
    }
  }

  isSupported() {
    return !!this.synth && typeof SpeechSynthesisUtterance !== 'undefined';
  }

  loadVoices() {
    if (!this.synth) return;
    this.voices = this.synth.getVoices() || [];
    if (this.voices.length > 0) {
      // Prioritize natural English voices
      this.selectedVoice =
        this.voices.find(
          (v) =>
            v.lang.startsWith('en') &&
            (v.name.includes('Natural') ||
              v.name.includes('Google') ||
              v.name.includes('Online') ||
              v.name.includes('Neural'))
        ) ||
        this.voices.find((v) => v.lang.startsWith('en-US')) ||
        this.voices.find((v) => v.lang.startsWith('en')) ||
        this.voices[0];
      this.initialized = true;
    }
  }

  cleanTextForSpeech(text) {
    if (!text) return '';

    return text
      // Remove code blocks
      .replace(/```[\s\S]*?```/g, ' Code snippet omitted. ')
      // Remove inline code backticks
      .replace(/`([^`]+)`/g, '$1')
      // Remove Markdown headers (# Header)
      .replace(/^#{1,6}\s+/gm, '')
      // Remove Markdown bold/italic (* or _)
      .replace(/[*_]{1,3}([^*_]+)[*_]{1,3}/g, '$1')
      // Remove Markdown links [text](url) -> text
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      // Remove Markdown tables
      .replace(/\|.*\|/g, '')
      // Clean extra spaces / newlines
      .replace(/\s+/g, ' ')
      .trim();
  }

  speak(text, { onStart, onEnd, onError } = {}) {
    if (!this.isSupported()) {
      if (onError) onError('Speech Synthesis is not supported in this browser.');
      return false;
    }

    // Always stop previous speech immediately before starting new speech
    this.cancel();

    const printableText = this.cleanTextForSpeech(text);
    if (!printableText) {
      if (onEnd) onEnd();
      return false;
    }

    // Re-verify voices if not loaded
    if (!this.selectedVoice) {
      this.loadVoices();
    }

    const utterance = new SpeechSynthesisUtterance(printableText);
    if (this.selectedVoice) {
      utterance.voice = this.selectedVoice;
    }

    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    utterance.onstart = () => {
      if (onStart) onStart();
    };

    utterance.onend = () => {
      if (onEnd) onEnd();
    };

    utterance.onerror = (err) => {
      // Ignore interrupted errors caused by cancel()
      if (err.error !== 'interrupted' && err.error !== 'canceled') {
        if (onError) onError(err);
      }
      if (onEnd) onEnd();
    };

    try {
      this.synth.speak(utterance);
      return true;
    } catch (err) {
      if (onError) onError(err);
      if (onEnd) onEnd();
      return false;
    }
  }

  cancel() {
    if (this.synth) {
      try {
        this.synth.cancel();
      } catch {
        // Ignore
      }
    }
  }

  isSpeaking() {
    return !!(this.synth && (this.synth.speaking || this.synth.pending));
  }
}

export const speechSynthesisService = new SpeechSynthesisService();
export default speechSynthesisService;

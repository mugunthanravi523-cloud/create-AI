/**
 * Web Speech Recognition API Service wrapper
 * Handles browser speech recognition (SpeechRecognition / webkitSpeechRecognition)
 */

class SpeechRecognitionService {
  constructor() {
    const SpeechRecognition =
      typeof window !== 'undefined' &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);

    this.RecognitionClass = SpeechRecognition || null;
    this.recognition = null;
    this.listening = false;
    this.onResultCallback = null;
    this.onStartCallback = null;
    this.onEndCallback = null;
    this.onErrorCallback = null;
  }

  isSupported() {
    return !!this.RecognitionClass;
  }

  init() {
    if (!this.isSupported()) return false;

    if (!this.recognition) {
      this.recognition = new this.RecognitionClass();
      this.recognition.continuous = true;
      this.recognition.interimResults = true;
      this.recognition.lang = 'en-US';

      this.recognition.onstart = () => {
        this.listening = true;
        if (this.onStartCallback) this.onStartCallback();
      };

      this.recognition.onresult = (event) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i];
          const transcriptChunk = result[0].transcript;
          if (result.isFinal) {
            finalTranscript += transcriptChunk;
          } else {
            interimTranscript += transcriptChunk;
          }
        }

        if (this.onResultCallback) {
          this.onResultCallback({
            interimText: interimTranscript,
            finalText: finalTranscript,
          });
        }
      };

      this.recognition.onerror = (event) => {
        let errorMessage = 'Speech recognition error occurred.';
        switch (event.error) {
          case 'not-allowed':
          case 'permission-denied':
            errorMessage = 'Microphone permission was denied. Please allow microphone access.';
            break;
          case 'no-speech':
            errorMessage = 'No speech was detected. Please try speaking again.';
            break;
          case 'network':
            errorMessage = 'Network error occurred during speech recognition.';
            break;
          case 'audio-capture':
            errorMessage = 'No microphone was found or microphone is busy.';
            break;
          case 'aborted':
            errorMessage = 'Speech recognition was stopped.';
            break;
          default:
            errorMessage = `Speech recognition error: ${event.error}`;
        }

        if (this.onErrorCallback) {
          this.onErrorCallback(errorMessage, event.error);
        }
      };

      this.recognition.onend = () => {
        this.listening = false;
        if (this.onEndCallback) this.onEndCallback();
      };
    }
    return true;
  }

  start({ onResult, onStart, onEnd, onError } = {}) {
    if (!this.init()) {
      if (onError) onError('Speech Recognition is not supported in this browser.', 'not-supported');
      return false;
    }

    if (this.listening) {
      this.stop();
    }

    this.onResultCallback = onResult;
    this.onStartCallback = onStart;
    this.onEndCallback = onEnd;
    this.onErrorCallback = onError;

    try {
      this.recognition.start();
      return true;
    } catch (err) {
      if (onError) onError('Failed to start speech recognition.', err);
      return false;
    }
  }

  stop() {
    if (this.recognition && this.listening) {
      try {
        this.recognition.stop();
      } catch {
        // Ignore if already stopping
      }
    }
    this.listening = false;
  }

  abort() {
    if (this.recognition && this.listening) {
      try {
        this.recognition.abort();
      } catch {
        // Ignore
      }
    }
    this.listening = false;
  }

  isListening() {
    return this.listening;
  }
}

export const speechRecognitionService = new SpeechRecognitionService();
export default speechRecognitionService;

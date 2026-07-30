import { GoogleGenAI } from '@google/genai';
import { GEMINI_CONFIG } from '../config/geminiConfig';

function cleanErrorMessage(err) {
  let raw = err?.message || String(err);
  try {
    const parsed = JSON.parse(raw);
    if (parsed?.error?.message) {
      raw = parsed.error.message;
      try {
        const nested = JSON.parse(raw);
        if (nested?.error?.message) {
          raw = nested.error.message;
        }
      } catch {
        // Ignore nested parse error
      }
    }
  } catch {
    
  }
  return raw.trim();
}

class GeminiService {
  constructor() {
    this.client = null;
    this.currentKey = null;
  }

  /**
   * Initializes or returns existing GoogleGenAI instance.
   */
  getClient() {
    const apiKey = GEMINI_CONFIG.getApiKey();
    if (!apiKey) {
      throw new Error(
        'Gemini API key is missing. Please set VITE_GEMINI_API_KEY in your .env file.'
      );
    }
    if (!this.client || this.currentKey !== apiKey) {
      this.client = new GoogleGenAI({ apiKey });
      this.currentKey = apiKey;
    }
    return this.client;
  }

  /**
   * Formats chat messages into Gemini API contents structure.
   */
  formatMessages(messages) {
    if (!Array.isArray(messages) || messages.length === 0) {
      return [];
    }

    const validMessages = messages.filter(
      (m) => m && typeof m.content === 'string' && m.content.trim() !== '' && !m.isStreaming
    );

    const formatted = [];
    for (const m of validMessages) {
      const role = m.sender === 'user' ? 'user' : 'model';
      if (formatted.length > 0 && formatted[formatted.length - 1].role === role) {
        formatted[formatted.length - 1].parts[0].text += `\n\n${m.content}`;
      } else {
        formatted.push({
          role,
          parts: [{ text: m.content }],
        });
      }
    }

    while (formatted.length > 0 && formatted[0].role !== 'user') {
      formatted.shift();
    }

    return formatted;
  }

  /**
   * Tries generating content with the configured model, automatically cycling through fallbacks on 404 or 429 rate limit.
   */
  async getStreamWithFallback(ai, contents, preferredModel) {
    const modelsToTry = Array.from(
      new Set([preferredModel, ...GEMINI_CONFIG.fallbackModels])
    );

    let lastErr = null;
    for (const modelName of modelsToTry) {
      try {
        const stream = await ai.models.generateContentStream({
          model: modelName,
          contents,
        });
        return stream;
      } catch (err) {
        lastErr = err;
        const errText = cleanErrorMessage(err);

        // Check if error is 404 (not found) or 429 / quota rate limit
        const isNotFound =
          errText.includes('404') ||
          errText.includes('NOT_FOUND') ||
          errText.includes('no longer available') ||
          errText.includes('not found');

        const isRateLimited =
          errText.includes('429') ||
          errText.includes('RESOURCE_EXHAUSTED') ||
          errText.includes('Quota') ||
          errText.includes('rate limit');

        if (isNotFound || isRateLimited) {
          console.warn(
            `Gemini model ${modelName} failed (${errText}). Retrying next model in fallback list...`
          );
          continue;
        }
        throw err;
      }
    }
    throw lastErr;
  }

  /**
   * Sends a message with streaming support and maintains conversation history.
   */
  async sendMessage(messages, options = {}, onChunk, onComplete, onError) {
    const { signal } = options;

    try {
      const apiKey = GEMINI_CONFIG.getApiKey();
      if (!apiKey) {
        const errorMsg =
          'Gemini API key is missing. Please add VITE_GEMINI_API_KEY=YOUR_KEY to your .env file.';
        if (onChunk) onChunk(errorMsg);
        if (onComplete) onComplete(errorMsg);
        if (onError) onError(new Error(errorMsg));
        return;
      }

      const ai = this.getClient();
      const contents = this.formatMessages(messages);

      if (contents.length === 0) {
        const errorMsg = 'No message provided to send to Gemini.';
        if (onChunk) onChunk(errorMsg);
        if (onComplete) onComplete(errorMsg);
        return;
      }

      const preferredModel = GEMINI_CONFIG.model;
      const responseStream = await this.getStreamWithFallback(ai, contents, preferredModel);

      let accumulatedText = '';

      for await (const chunk of responseStream) {
        if (signal && signal.aborted) {
          if (onError) onError(new Error('Generation cancelled.'));
          return;
        }

        const chunkText = chunk.text || '';
        if (chunkText) {
          accumulatedText += chunkText;
          if (onChunk) onChunk(accumulatedText);
        }
      }

      if (!accumulatedText.trim()) {
        accumulatedText =
          'No content generated. The response may have been filtered or empty.';
        if (onChunk) onChunk(accumulatedText);
      }

      if (onComplete) onComplete(accumulatedText);
    } catch (err) {
      if (err.name === 'AbortError' || (signal && signal.aborted)) {
        if (onError) onError(err);
        return;
      }

      const rawErrorMsg = cleanErrorMessage(err);
      let friendlyError = 'An error occurred while communicating with Gemini API.';

      if (
        rawErrorMsg.includes('API key') ||
        rawErrorMsg.includes('400') ||
        rawErrorMsg.includes('403') ||
        rawErrorMsg.includes('API_KEY_INVALID')
      ) {
        friendlyError =
          'Invalid API Key: Please verify that VITE_GEMINI_API_KEY in your .env file is correct.';
      } else if (
        rawErrorMsg.includes('429') ||
        rawErrorMsg.includes('RESOURCE_EXHAUSTED') ||
        rawErrorMsg.includes('Quota')
      ) {
        friendlyError =
          'Rate limit or quota exceeded across all models. Please wait a moment before sending another message or check your Google AI billing account.';
      } else if (
        rawErrorMsg.includes('fetch') ||
        rawErrorMsg.includes('network') ||
        rawErrorMsg.includes('Failed to fetch')
      ) {
        friendlyError =
          'Network error: Failed to connect to Gemini API. Please check your internet connection.';
      } else if (rawErrorMsg.length > 0) {
        friendlyError = `Gemini Error: ${rawErrorMsg}`;
      }

      console.error('Gemini API Error:', err);

      if (onChunk) onChunk(friendlyError);
      if (onComplete) onComplete(friendlyError);
      if (onError) onError(new Error(friendlyError));
    }
  }
}

export const geminiService = new GeminiService();
export default geminiService;

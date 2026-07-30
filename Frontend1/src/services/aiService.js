/**
 * AI Service facade pointing exclusively to Google Gemini API service.
 * Zen API logic has been completely removed.
 */
import geminiService from './geminiService';

export async function streamAIResponse(messages, options, onChunk, onComplete, onError) {
  return geminiService.sendMessage(messages, options, onChunk, onComplete, onError);
}

export default geminiService;

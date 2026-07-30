/**
 * Gemini API Configuration
 * Configurable from a single location.
 */

export const GEMINI_CONFIG = {
  model: import.meta.env.VITE_GEMINI_MODEL || 'gemini-3.6-flash',
  
  // Supported Gemini models list for fallback
  fallbackModels: [
    'gemini-3.6-flash',
    'gemini-3.5-flash',
    'gemini-flash-latest',
    'gemini-3.1-flash-lite',
    'gemini-2.0-flash',
  ],

  // API Key read from .env
  getApiKey: () => import.meta.env.VITE_GEMINI_API_KEY || '',
};

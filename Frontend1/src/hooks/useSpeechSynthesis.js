import { useState, useCallback, useEffect } from 'react';
import speechSynthesisService from '../services/voice/speechSynthesis';

export function useSpeechSynthesis() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const isSupported = speechSynthesisService.isSupported();

  const cancel = useCallback(() => {
    speechSynthesisService.cancel();
    setIsSpeaking(false);
  }, []);

  const speak = useCallback(
    (text, { onEnd } = {}) => {
      if (!text || !isSupported) return;

      setIsSpeaking(true);
      speechSynthesisService.speak(text, {
        onStart: () => setIsSpeaking(true),
        onEnd: () => {
          setIsSpeaking(false);
          if (onEnd) onEnd();
        },
        onError: () => {
          setIsSpeaking(false);
          if (onEnd) onEnd();
        },
      });
    },
    [isSupported]
  );

  useEffect(() => {
    return () => {
      speechSynthesisService.cancel();
    };
  }, []);

  return {
    isSpeaking,
    isSupported,
    speak,
    cancel,
  };
}

export default useSpeechSynthesis;

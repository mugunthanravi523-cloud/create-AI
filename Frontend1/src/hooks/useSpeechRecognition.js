import { useState, useEffect, useCallback, useRef } from 'react';
import speechRecognitionService from '../services/voice/speechRecognition';

export function useSpeechRecognition({ onFinalTranscript, onInterimTranscript } = {}) {
  const [isListening, setIsListening] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState('');
  const [finalTranscript, setFinalTranscript] = useState('');
  const [error, setError] = useState(null);

  const onFinalRef = useRef(onFinalTranscript);
  const onInterimRef = useRef(onInterimTranscript);

  useEffect(() => {
    onFinalRef.current = onFinalTranscript;
    onInterimRef.current = onInterimTranscript;
  }, [onFinalTranscript, onInterimTranscript]);

  const isSupported = speechRecognitionService.isSupported();

  const resetTranscript = useCallback(() => {
    setInterimTranscript('');
    setFinalTranscript('');
    setError(null);
  }, []);

  const startListening = useCallback(() => {
    setError(null);
    setInterimTranscript('');
    setFinalTranscript('');

    speechRecognitionService.start({
      onStart: () => {
        setIsListening(true);
      },
      onResult: ({ interimText, finalText }) => {
        if (interimText !== undefined) {
          setInterimTranscript(interimText);
          if (onInterimRef.current) {
            onInterimRef.current(interimText);
          }
        }
        if (finalText) {
          setFinalTranscript((prev) => {
            const next = prev ? `${prev} ${finalText}` : finalText;
            if (onFinalRef.current) {
              onFinalRef.current(next);
            }
            return next;
          });
        }
      },
      onEnd: () => {
        setIsListening(false);
      },
      onError: (errorMessage) => {
        setIsListening(false);
        setError(errorMessage);
      },
    });
  }, []);

  const stopListening = useCallback(() => {
    speechRecognitionService.stop();
    setIsListening(false);
  }, []);

  useEffect(() => {
    return () => {
      speechRecognitionService.abort();
    };
  }, []);

  return {
    isListening,
    interimTranscript,
    finalTranscript,
    error,
    isSupported,
    startListening,
    stopListening,
    resetTranscript,
  };
}

export default useSpeechRecognition;

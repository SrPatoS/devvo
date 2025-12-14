// import * as Speech from 'expo-speech';
import { useCallback, useEffect, useState } from 'react';

let Speech: any;
try {
  Speech = require('expo-speech');
} catch (error) {
  console.warn("ExpoSpeech module not found. Text-to-speech will be unavailable.");
}

export function useTextToSpeech(options: { language?: string } = { language: 'pt-BR' }) {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const [preferredVoice, setPreferredVoice] = useState<any>(null);

  useEffect(() => {
    if (!Speech) return;

    const findVoice = async () => {
      try {
        const voices = await Speech.getAvailableVoicesAsync();
        const ptVoices = voices.filter((v: any) => v.language.includes('pt-BR'));

        // Prioritize enhanced or Google voices for better quality
        const bestVoice = ptVoices.find((v: any) =>
          v.quality === 'Enhanced' ||
          v.name.includes('Google') ||
          v.name.includes('Luciana') ||
          v.name.includes('Joana')
        ) || ptVoices[0];

        if (bestVoice) {
          setPreferredVoice(bestVoice);
        }
      } catch (e) {
        console.log("Error fetching voices:", e);
      }
    };

    findVoice();

    // Check status periodically or cleanup
    return () => {
      try {
        Speech.stop();
      } catch (e) {
        // ignore
      }
    }
  }, []);

  const speak = useCallback((text: string) => {
    if (!Speech) {
      console.warn("Speech module missing");
      return;
    }

    try {
      Speech.speak(text, {
        language: options.language,
      });
      setIsSpeaking(true); // Manually set state assuming success
    } catch (e) {
      console.error("Failed to start speech:", e);
      setIsSpeaking(false);
    }
  }, [options.language]);

  const stop = useCallback(async () => {
    if (!Speech) return;
    try {
      await Speech.stop();
      setIsSpeaking(false);
    } catch (e) {
      console.error("Failed to stop speech:", e);
    }
  }, []);

  const toggle = useCallback(async (text: string) => {
    if (!Speech) return;
    try {
      const speaking = await Speech.isSpeakingAsync();
      if (speaking) {
        stop();
      } else {
        speak(text);
      }
    } catch (e) {
      console.error("Error toggling speech:", e);
      // Fallback if isSpeakingAsync fails: assume not speaking
      speak(text);
    }
  }, [speak, stop]);

  return { isSpeaking, speak, stop, toggle };
}

import { Audio } from "expo-av";
import React, { createContext, useContext, useEffect, useState } from "react";
import * as SplashScreen from "expo-splash-screen";

type SoundType = "click" | "success";

interface SoundContextType {
  playSound: (type: SoundType) => Promise<void>;
  isMuted: boolean;
  toggleMute: () => void;
}

const SoundContext = createContext<SoundContextType | undefined>(undefined);

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [sounds, setSounds] = useState<Record<SoundType, Audio.Sound | null>>({
    click: null,
    success: null,
  });
  const [isMuted, setIsMuted] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function loadSounds() {
      try {
        console.log("Loading sounds...");
        await Audio.setAudioModeAsync({
          playsInSilentModeIOS: true,
          shouldDuckAndroid: true,
          playThroughEarpieceAndroid: false,
        });

        const { sound: clickSound } = await Audio.Sound.createAsync(
            require("../assets/sounds/click.mp3")
        );
        const { sound: successSound } = await Audio.Sound.createAsync(
             require("../assets/sounds/success.mp3")
        );

        if (mounted) {
          console.log("Sounds loaded successfully");
          setSounds({
            click: clickSound,
            success: successSound,
          });
          setIsReady(true);
        }
      } catch (error) {
        console.warn("Error loading sounds", error);
        // Do not crash app if sounds fail
        if (mounted) setIsReady(true);
      }
    }

    loadSounds();

    return () => {
      mounted = false;
      // Unload sounds
      Object.values(sounds).forEach((sound) => {
        sound?.unloadAsync();
      });
    };
  }, []);

  const playSound = async (type: SoundType) => {
    if (isMuted) return;
    try {
      const sound = sounds[type];
      if (sound) {
        // Reset to start before playing to allow rapid input
        await sound.replayAsync();
      } else {
         console.warn(`Sound ${type} is not loaded.`);
      }
    } catch (error) {
      console.warn(`Error playing sound ${type}`, error);
    }
  };

  const toggleMute = () => setIsMuted((prev) => !prev);

  // You might want to hold splash screen until happy, or not. 
  // Sounds are enhancement, so we don't block UI for them.

  return (
    <SoundContext.Provider value={{ playSound, isMuted, toggleMute }}>
      {children}
    </SoundContext.Provider>
  );
}

export const useSounds = () => {
  const context = useContext(SoundContext);
  if (!context) {
    throw new Error("useSounds must be used within a SoundProvider");
  }
  return context;
};

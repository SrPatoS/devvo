import React from "react";
import { useAudioPlayer } from "expo-audio";
import { createContext, useContext, useState } from "react";

type SoundType = "click" | "success";

interface SoundContextType {
  playSound: (type: SoundType) => void;
  isMuted: boolean;
  toggleMute: () => void;
}

const SoundContext = createContext<SoundContextType | undefined>(undefined);

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const clickPlayer = useAudioPlayer(require("../assets/sounds/click.mp3"));
  const successPlayer = useAudioPlayer(require("../assets/sounds/success.mp3"));
  
  const [isMuted, setIsMuted] = useState(false);

  const playSound = (type: SoundType) => {
    if (isMuted) return;
    try {
        const player = type === 'click' ? clickPlayer : successPlayer;
        player.seekTo(0);
        player.play();
    } catch (error) {
      console.warn(`Error playing sound ${type}`, error);
    }
  };

  const toggleMute = () => setIsMuted((prev) => !prev);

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

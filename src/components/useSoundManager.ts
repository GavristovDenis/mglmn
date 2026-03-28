// hooks/useSoundManager.ts
import { useRef, useCallback } from "react";

interface PlayingSound {
  audio: HTMLAudioElement;
  repeat: boolean;
  src: string;
}

export const useSoundManager = () => {
  const soundsRef = useRef<Map<string, PlayingSound>>(new Map());

  // 🔊 Воспроизведение звука
  const playSound = useCallback((src: string, repeat = false, volume = 1) => {
    if (!src) return;
    if (soundsRef.current.has(src)) return;

    const audio = new Audio(src);
    audio.volume = 0;
    audio.loop = false;
    audio.preload = "auto";

    const sound: PlayingSound = { audio, repeat, src };
    soundsRef.current.set(src, sound);

    // Fade In
    let fadeVolume = 0;
    const fadeInterval = window.setInterval(() => {
      fadeVolume += 0.05;
      audio.volume = Math.min(fadeVolume, volume);
      if (fadeVolume >= volume) clearInterval(fadeInterval);
    }, 50);

    audio.play().catch((err) => {
      console.warn(`❌ Ошибка воспроизведения ${src}:`, err);
      soundsRef.current.delete(src);
    });

    audio.onended = () => {
      if (sound.repeat) {
        audio.currentTime = 0;
        audio.play().catch(() => soundsRef.current.delete(src));
      } else {
        soundsRef.current.delete(src);
      }
    };
  }, []);

  // 🔇 Остановка конкретного звука (с затуханием, если нужно)
  const stopSound = useCallback((src: string, fadeDuration = 1000) => {
    const sound = soundsRef.current.get(src);
    if (!sound) return;

    const { audio } = sound;
    const startVolume = audio.volume;
    const fadeStep = startVolume / Math.max(fadeDuration / 50, 1);

    const interval = window.setInterval(() => {
      const newVolume = audio.volume - fadeStep;
      if (newVolume <= 0) {
        clearInterval(interval);
        audio.pause();
        audio.src = "";
        audio.currentTime = 0;
        soundsRef.current.delete(src);
      } else {
        audio.volume = Math.max(0, newVolume);
      }
    }, 50);
  }, []);

  // ✂️ Остановка всех звуков с затуханием
  const cutAllSounds = useCallback((fadeDuration = 1000) => {
    Array.from(soundsRef.current.values()).forEach((sound) => {
      const { audio, src } = sound;
      const startVolume = audio.volume;
      const fadeStep = startVolume / Math.max(fadeDuration / 50, 1);

      const interval = window.setInterval(() => {
        const newVolume = audio.volume - fadeStep;
        if (newVolume <= 0) {
          clearInterval(interval);
          audio.pause();
          audio.src = "";
          audio.currentTime = 0;
          soundsRef.current.delete(src);
        } else {
          audio.volume = Math.max(0, newVolume);
        }
      }, 50);
    });
  }, []);

  // 🧹 МГНОВЕННАЯ очистка всех звуков — ПРОСТО и НАДЁЖНО
  const clearAllSounds = useCallback(() => {
    soundsRef.current.forEach((sound) => {
      // 🔧 Мгновенная остановка без затухания
      sound.audio.pause();
      sound.audio.src = ""; // 🔧 Критично для iOS
      sound.audio.currentTime = 0;
      sound.audio.volume = 0;
    });
    soundsRef.current.clear(); // 🔧 Очищаем карту
    console.log("✅ clearAllSounds: все звуки выключены");
  }, []);

  // 🔍 Проверка, играет ли звук
  const isPlaying = useCallback((src: string) => {
    const sound = soundsRef.current.get(src);
    return sound ? !sound.audio.paused && !sound.audio.ended : false;
  }, []);

  return {
    playSound,
    stopSound,
    cutAllSounds,
    clearAllSounds,
    isPlaying,
  };
};

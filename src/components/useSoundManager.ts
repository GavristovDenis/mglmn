// hooks/useSoundManager.ts
import { useRef, useCallback } from "react";

interface PlayingSound {
  audio: HTMLAudioElement;
  repeat: boolean;
  fadeInterval?: number;
  src: string;
}

export const useSoundManager = () => {
  const soundsRef = useRef<Map<string, PlayingSound>>(new Map());

  // 🔊 Воспроизведение звука с плавным появлением
  const playSound = useCallback((src: string, repeat = false, volume = 1) => {
    if (!src) return;

    // Если этот звук уже играет — не создаём дубликат
    if (soundsRef.current.has(src)) {
      console.log(`🔊 Звук уже играет: ${src}`);
      return;
    }

    console.log(`🔊 Запуск звука: ${src}`);
    const audio = new Audio(src);
    audio.volume = 0;
    audio.loop = false;

    const sound: PlayingSound = { audio, repeat, src };
    soundsRef.current.set(src, sound);

    // Fade In: плавное появление за 1 секунду
    let fadeVolume = 0;
    const fadeStep = 0.05;
    const fadeInterval = window.setInterval(() => {
      fadeVolume += fadeStep;
      audio.volume = Math.min(fadeVolume, volume);
      if (fadeVolume >= volume) {
        clearInterval(fadeInterval);
        sound.fadeInterval = undefined;
      }
    }, 50);

    audio.play().catch((err) => {
      console.warn(`❌ Не удалось воспроизвести звук ${src}:`, err);
      soundsRef.current.delete(src);
    });

    audio.onended = () => {
      console.log(`🔇 Звук завершён: ${src}`);
      if (sound.repeat) {
        audio.currentTime = 0;
        audio.play().catch(() => {
          soundsRef.current.delete(src);
        });
      } else {
        if (sound.fadeInterval) clearInterval(sound.fadeInterval);
        soundsRef.current.delete(src);
      }
    };
  }, []);

  // 🔇 Остановка конкретного звука с плавным затуханием
  const stopSound = useCallback((src: string, fadeDuration = 1000) => {
    const sound = soundsRef.current.get(src);
    if (!sound) {
      console.log(`⚠️ Звук не найден для остановки: ${src}`);
      return;
    }

    console.log(`🔇 Остановка звука с затуханием: ${src}`);
    const { audio, fadeInterval } = sound;

    if (fadeInterval) clearInterval(fadeInterval);

    const startVolume = audio.volume;
    const fadeStep = startVolume / (fadeDuration / 50);

    const interval = window.setInterval(() => {
      const newVolume = audio.volume - fadeStep;
      if (newVolume <= 0) {
        audio.pause();
        audio.currentTime = 0;
        clearInterval(interval);
        soundsRef.current.delete(src);
        console.log(`✅ Звук остановлен: ${src}`);
      } else {
        audio.volume = Math.max(0, newVolume);
      }
    }, 50);

    sound.fadeInterval = interval;
  }, []);

  // ✂️ Остановка ВСЕХ звуков с плавным затуханием
  const cutAllSounds = useCallback((fadeDuration = 1000) => {
    const playingSounds = Array.from(soundsRef.current.values());

    if (playingSounds.length === 0) {
      console.log("⚠️ Нет играющих звуков для cutAllSounds");
      return;
    }

    console.log(
      `✂️ cutAllSounds: останавливаем ${playingSounds.length} звуков`,
    );

    playingSounds.forEach((sound) => {
      const { audio, src, fadeInterval } = sound;

      if (fadeInterval) clearInterval(fadeInterval);

      const startVolume = audio.volume;
      const fadeStep = startVolume / (fadeDuration / 50);

      const interval = window.setInterval(() => {
        const newVolume = audio.volume - fadeStep;
        if (newVolume <= 0) {
          audio.pause();
          audio.currentTime = 0;
          clearInterval(interval);
          soundsRef.current.delete(src);
          console.log(`✅ Звук обрезан: ${src}`);
        } else {
          audio.volume = Math.max(0, newVolume);
        }
      }, 50);

      sound.fadeInterval = interval;
    });
  }, []);

  // 🧹 Полная очистка (для размонтирования)
  const clearAllSounds = useCallback(() => {
    console.log(`🧹 clearAllSounds: ${soundsRef.current.size} звуков`);
    soundsRef.current.forEach((sound) => {
      if (sound.fadeInterval) clearInterval(sound.fadeInterval);
      sound.audio.pause();
      sound.audio.currentTime = 0;
    });
    soundsRef.current.clear();
  }, []);

  const isPlaying = useCallback((src: string) => {
    return soundsRef.current.has(src);
  }, []);

  const getPlayingSounds = useCallback(() => {
    return Array.from(soundsRef.current.keys());
  }, []);

  return {
    playSound,
    stopSound,
    cutAllSounds,
    clearAllSounds,
    isPlaying,
    getPlayingSounds,
  };
};

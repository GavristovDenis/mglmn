// hooks/useSoundManager.ts
import { useRef, useCallback } from "react";

interface PlayingSound {
  audio: HTMLAudioElement;
  repeat: boolean;
  fadeInterval?: number;
  src: string;
  isFading?: boolean;
}

export const useSoundManager = () => {
  const soundsRef = useRef<Map<string, PlayingSound>>(new Map());

  // 🔊 Воспроизведение звука с плавным появлением
  const playSound = useCallback((src: string, repeat = false, volume = 1) => {
    if (!src) {
      console.warn("⚠️ playSound: пустой src");
      return;
    }

    if (soundsRef.current.has(src)) {
      console.log(`🔊 Звук уже играет: ${src}`);
      return;
    }

    console.log(`▶️ Запуск звука: ${src}`);
    const audio = new Audio(src);
    audio.volume = 0;
    audio.loop = false;
    audio.preload = "auto"; // 🔧 Важно для мобильных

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
        sound.isFading = false;
      }
    }, 50);

    // 🔧 Обработка воспроизведения с поддержкой мобильных
    audio
      .play()
      .then(() => {
        console.log(`✅ Звук воспроизводится: ${src}`);
      })
      .catch((err) => {
        console.warn(
          `❌ Ошибка воспроизведения ${src}:`,
          err.name,
          err.message,
        );
        // На мобильных часто бывает NotAllowedError — это нормально до первого клика
        if (err.name === "NotAllowedError") {
          console.log(
            "⚠️ Автоплей заблокирован — звук воспроизведётся после жеста пользователя",
          );
          // Пробуем воспроизвести при следующем клике на документе
          const unlockAudio = () => {
            audio
              .play()
              .catch(() => {})
              .finally(() => {
                document.removeEventListener("click", unlockAudio);
                document.removeEventListener("touchstart", unlockAudio);
              });
          };
          document.addEventListener("click", unlockAudio, { once: true });
          document.addEventListener("touchstart", unlockAudio, { once: true });
        }
        soundsRef.current.delete(src);
      });

    audio.onended = () => {
      console.log(`⏹️ Звук завершён: ${src}`);
      if (sound.repeat) {
        console.log(`🔁 Перезапуск: ${src}`);
        audio.currentTime = 0;
        audio.play().catch(() => {
          soundsRef.current.delete(src);
        });
      } else {
        if (sound.fadeInterval) clearInterval(sound.fadeInterval);
        soundsRef.current.delete(src);
        console.log(`🗑️ Удалён из списка: ${src}`);
      }
    };

    // 🔧 Обработка ошибок во время воспроизведения
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    audio.onerror = (e) => {
      console.error(`❌ Ошибка аудио ${src}:`, audio.error);
      if (sound.fadeInterval) clearInterval(sound.fadeInterval);
      soundsRef.current.delete(src);
    };
  }, []);

  // 🔇 Внутренняя функция остановки одного звука
  const _stopSingleSound = useCallback(
    (sound: PlayingSound, fadeDuration: number) => {
      const { audio, src, fadeInterval } = sound;

      // Очищаем предыдущий fade
      if (fadeInterval) {
        clearInterval(fadeInterval);
        sound.fadeInterval = undefined;
      }
      sound.isFading = true;

      const startVolume = audio.volume;

      // 🔧 Защита от деления на ноль и слишком быстрого затухания
      if (startVolume <= 0) {
        audio.pause();
        audio.src = ""; // 🔧 Полностью освобождаем ресурс
        audio.currentTime = 0;
        return;
      }

      const fadeStep = startVolume / Math.max(fadeDuration / 50, 1);

      const interval = window.setInterval(() => {
        const newVolume = audio.volume - fadeStep;
        if (newVolume <= 0) {
          clearInterval(interval);
          sound.fadeInterval = undefined;
          sound.isFading = false;

          // 🔧 Мобильная совместимость: пауза + сброс
          audio.pause();
          audio.src = ""; // 🔧 Критично для iOS
          audio.currentTime = 0;
          audio.volume = 0;

          console.log(`✅ Звук остановлен: ${src}`);
        } else {
          audio.volume = Math.max(0, newVolume);
        }
      }, 50);

      sound.fadeInterval = interval;
    },
    [],
  );

  // 🔇 Остановка конкретного звука с плавным затуханием
  const stopSound = useCallback(
    (src: string, fadeDuration = 1000) => {
      const sound = soundsRef.current.get(src);
      if (!sound) {
        console.log(`⚠️ stopSound: звук не найден ${src}`);
        return;
      }

      console.log(`🔇 Остановка с затуханием: ${src}`);
      _stopSingleSound(sound, fadeDuration);
    },
    [_stopSingleSound],
  );

  // ✂️ Остановка ВСЕХ звуков с плавным затуханием
  const cutAllSounds = useCallback(
    (fadeDuration = 1000) => {
      const playingSounds = Array.from(soundsRef.current.values());

      if (playingSounds.length === 0) {
        console.log("⚠️ cutAllSounds: нет играющих звуков");
        return;
      }

      console.log(`✂️ cutAllSounds: ${playingSounds.length} звуков`);

      // 🔧 Копируем в массив, чтобы избежать проблем с изменением Map во время итерации
      const soundsToStop = [...playingSounds];

      soundsToStop.forEach((sound) => {
        // Пропускаем, если уже затухает
        if (sound.isFading) {
          console.log(`⏭️ Пропущен (уже затухает): ${sound.src}`);
          return;
        }
        _stopSingleSound(sound, fadeDuration);
      });
    },
    [_stopSingleSound],
  );

  // 🧹 Полная очистка (для размонтирования) — МГНОВЕННАЯ
  const clearAllSounds = useCallback(() => {
    console.log(`🧹 clearAllSounds: ${soundsRef.current.size} звуков`);

    soundsRef.current.forEach((sound) => {
      // 🔧 Очищаем интервалы
      if (sound.fadeInterval) {
        clearInterval(sound.fadeInterval);
        sound.fadeInterval = undefined;
      }

      // 🔧 Мгновенная остановка для мобильных
      try {
        sound.audio.pause();
        sound.audio.src = ""; // 🔧 Критично для iOS
        sound.audio.currentTime = 0;
        sound.audio.volume = 0;
        console.log(`✅ Очищен: ${sound.src}`);
      } catch (err) {
        console.warn(`⚠️ Ошибка при очистке ${sound.src}:`, err);
      }
    });

    // 🔧 Полностью очищаем карту
    soundsRef.current.clear();
    console.log("✅ Все звуки очищены");
  }, []);

  // 🔍 Проверка, играет ли конкретный звук
  const isPlaying = useCallback((src: string) => {
    const sound = soundsRef.current.get(src);
    if (!sound) return false;

    // 🔧 Проверяем реальное состояние воспроизведения
    return !sound.audio.paused && !sound.audio.ended;
  }, []);

  // 🔍 Получить список играющих звуков
  const getPlayingSounds = useCallback(() => {
    return (
      Array.from(soundsRef.current.entries())
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        .filter(([_, sound]) => !sound.audio.paused && !sound.audio.ended)
        .map(([src]) => src)
    );
  }, []);

  // 🔍 Получить количество активных звуков (для отладки)
  const getActiveCount = useCallback(() => {
    return Array.from(soundsRef.current.values()).filter(
      (s) => !s.audio.paused && !s.audio.ended,
    ).length;
  }, []);

  return {
    playSound,
    stopSound,
    cutAllSounds,
    clearAllSounds,
    isPlaying,
    getPlayingSounds,
    getActiveCount,
  };
};

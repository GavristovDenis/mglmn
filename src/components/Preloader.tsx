// components/Preloader.tsx
import { useEffect, useState } from "react";

interface PreloaderProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  scenes: any[];
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ scenes, onComplete }) => {
  const [loadedCount, setLoadedCount] = useState(0);
  const [errorCount, setErrorCount] = useState(0);

  // 🔍 Собираем все изображения из сцен
  const images = scenes
    .flatMap((scene) => scene.img || [])
    .filter((img): img is string => typeof img === "string" && img.length > 0);

  // 🔊 Собираем все звуки из сцен
  const sounds = scenes
    .flatMap((scene) => {
      const list: string[] = [];
      if (scene.sound) list.push(scene.sound);
      if (scene.sounds?.length) list.push(...scene.sounds);
      return list;
    })
    .filter(
      (sound): sound is string => typeof sound === "string" && sound.length > 0,
    );

  // 🔀 Убираем дубликаты (один и тот же звук может быть в нескольких сценах)
  const uniqueImages = [...new Set(images)];
  const uniqueSounds = [...new Set(sounds)];
  const total = uniqueImages.length + uniqueSounds.length;

  useEffect(() => {
    if (total === 0) {
      onComplete();
      return;
    }

    let cancelled = false;
    let completed = 0;

    const checkComplete = () => {
      completed++;
      // ✅ Обновляем прогресс для любого типа файла
      setLoadedCount((p) => p + 1);

      if (!cancelled && completed >= total) {
        onComplete();
      }
    };

    // 🔹 Загрузка изображений
    uniqueImages.forEach((src) => {
      const img = new Image();
      img.onload = () => {
        if (!cancelled) checkComplete();
      };
      img.onerror = () => {
        if (!cancelled) {
          setErrorCount((p) => p + 1);
          console.warn(`⚠️ Не удалось загрузить изображение: ${src}`);
          checkComplete(); // ✅ Считаем как "завершено", чтобы не зависнуть
        }
      };
      img.src = src;
    });

    // 🔹 Загрузка звуков
    uniqueSounds.forEach((src) => {
      const audio = new Audio(src);

      // oncanplaythrough — звук готов к воспроизведению без буферизации
      audio.oncanplaythrough = () => {
        if (!cancelled) checkComplete();
      };

      // onloadeddata — альтернатива, если oncanplaythrough не срабатывает
      audio.onloadeddata = () => {
        if (!cancelled) checkComplete();
      };

      audio.onerror = () => {
        if (!cancelled) {
          setErrorCount((p) => p + 1);
          console.warn(`⚠️ Не удалось загрузить звук: ${src}`);
          checkComplete(); // ✅ Считаем как "завершено"
        }
      };

      // 🔧 Начинаем загрузку
      audio.preload = "auto";
      audio.load();
    });

    return () => {
      cancelled = true;
    };
  }, [total, onComplete]);

  const progress = total > 0 ? Math.round((loadedCount / total) * 100) : 100;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "#000",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
        color: "#fff",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <div
        style={{ fontSize: "20px", marginBottom: "24px", fontWeight: "500" }}
      >
        ЗАГРУЗКА
      </div>

      {/* Прогресс-бар */}
      <div
        style={{
          width: "240px",
          height: "3px",
          backgroundColor: "rgba(255,255,255,0.15)",
          borderRadius: "2px",
          overflow: "hidden",
          marginBottom: "12px",
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: "100%",
            backgroundColor: "#fff",
            transition: "width 0.2s ease",
          }}
        />
      </div>

      {/* Статус */}
      <div style={{ fontSize: "13px", opacity: 0.7 }}>
        {progress}% • {loadedCount}/{total}
        {uniqueSounds.length > 0 && ` • 🎵 ${uniqueSounds.length}`}
      </div>

      {/* Ошибки */}
      {errorCount > 0 && (
        <div style={{ fontSize: "11px", color: "#ff7675", marginTop: "8px" }}>
          ⚠️ {errorCount} файл не загрузился
        </div>
      )}
    </div>
  );
};

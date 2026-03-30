/* eslint-disable @typescript-eslint/no-explicit-any */
// components/Preloader.tsx
import { useEffect, useState } from "react";

interface PreloaderProps {
  scenes: any; // ← вместо images: string[]
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ scenes, onComplete }) => {
  const [loadedCount, setLoadedCount] = useState(0);
  const [errorCount, setErrorCount] = useState(0);

  // 🔍 Собираем все изображения из сцен (из поля img)
  const images = scenes
    .flatMap((scene: any) => scene.img || [])
    .filter(
      (img: any): img is string => typeof img === "string" && img.length > 0,
    );

  // 🔊 Добавляем звуки, если нужно
  const sounds = scenes
    .flatMap((scene: any) => {
      const list: string[] = [];
      if (scene.sound) list.push(scene.sound);
      if (scene.sounds?.length) list.push(...scene.sounds);
      return list;
    })
    .filter(
      (sound: any): sound is string =>
        typeof sound === "string" && sound.length > 0,
    );

  const total = images.length + sounds.length;

  useEffect(() => {
    if (total === 0) {
      onComplete();
      return;
    }

    let cancelled = false;
    let completed = 0;

    const checkComplete = () => {
      completed++;
      if (!cancelled && completed >= total) {
        onComplete();
      }
    };

    // 🔹 Загрузка изображений
    images.forEach((src: any) => {
      const img = new Image();
      img.onload = () => {
        if (!cancelled) {
          setLoadedCount((p) => p + 1);
          checkComplete();
        }
      };
      img.onerror = () => {
        if (!cancelled) {
          setErrorCount((p) => p + 1);
          console.warn(`⚠️ Не удалось загрузить изображение: ${src}`);
          checkComplete();
        }
      };
      img.src = src; // ✅ src — это уже готовый путь от сборщика
    });

    // 🔹 Загрузка звуков
    sounds.forEach((src: any) => {
      const audio = new Audio(src);
      audio.oncanplaythrough = () => {
        if (!cancelled) checkComplete();
      };
      audio.onerror = () => {
        if (!cancelled) {
          setErrorCount((p) => p + 1);
          console.warn(`⚠️ Не удалось загрузить звук: ${src}`);
          checkComplete();
        }
      };
      // 🔧 Начинаем загрузку (не воспроизведение!)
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

      <div style={{ fontSize: "13px", opacity: 0.7 }}>
        {progress}% • {loadedCount}/{total}
      </div>

      {errorCount > 0 && (
        <div style={{ fontSize: "11px", color: "#ff7675", marginTop: "8px" }}>
          ⚠️ {errorCount} файл не загрузился
        </div>
      )}
    </div>
  );
};

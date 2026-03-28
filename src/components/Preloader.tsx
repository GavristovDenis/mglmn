// components/Preloader.tsx
import { useEffect, useState } from "react";

interface PreloaderProps {
  images: string[];
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ images, onComplete }) => {
  const [loadedCount, setLoadedCount] = useState(0);
  const [errorCount, setErrorCount] = useState(0);
  const total = images.length;

  useEffect(() => {
    // Если нет изображений для загрузки — сразу завершаем
    if (total === 0) {
      onComplete();
      return;
    }

    let cancelled = false;

    images.forEach((src) => {
      const img = new Image();

      img.onload = () => {
        if (!cancelled) {
          setLoadedCount((prev) => {
            const newCount = prev + 1;
            // Завершаем, когда все изображения загружены или ошиблись
            if (newCount + errorCount >= total) {
              onComplete();
            }
            return newCount;
          });
        }
      };

      img.onerror = () => {
        if (!cancelled) {
          setErrorCount((prev) => {
            const newErrors = prev + 1;
            // Даже при ошибках завершаем загрузку, чтобы не зависнуть
            if (loadedCount + newErrors >= total) {
              onComplete();
            }
            return newErrors;
          });
          console.warn(`⚠️ Не удалось загрузить: ${src}`);
        }
      };

      // Запускаем загрузку
      img.src = src;
    });

    return () => {
      cancelled = true;
    };
  }, [images, onComplete, total, loadedCount, errorCount]);

  const progress = total > 0 ? Math.round((loadedCount / total) * 100) : 100;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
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

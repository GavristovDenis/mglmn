// components/EffectsOverlay.tsx
import { useEffect, useState } from "react";

interface EffectsOverlayProps {
  effects: string[];
  isFirstScene?: boolean;
  onFadeComplete?: () => void;
  children?: React.ReactNode;
}

export const EffectsOverlay: React.FC<EffectsOverlayProps> = ({
  effects,
  isFirstScene = false,
  onFadeComplete,
  children,
}) => {
  // Состояние для управления прозрачностью чёрного оверлея
  const [blackOverlayOpacity, setBlackOverlayOpacity] = useState(
    isFirstScene ? 1 : 0,
  );

  // Запускаем анимацию исчезновения чёрного фона для firstScene
  useEffect(() => {
    if (isFirstScene) {
      // Небольшая задержка для применения начального стиля
      const timer = setTimeout(() => {
        setBlackOverlayOpacity(0);
      }, 50);

      // Уведомляем родителя о завершении анимации (2 секунды)
      const completeTimer = setTimeout(() => {
        onFadeComplete?.();
      }, 2000);

      return () => {
        clearTimeout(timer);
        clearTimeout(completeTimer);
      };
    }
  }, [isFirstScene, onFadeComplete]);

  // Собираем классы эффектов
  const effectClasses = [
    effects.includes("psycho") ? "effect-vignette" : "",
    effects.includes("psycho") ? "effect-shake" : "",
    effects.includes("static") ? "effect-static" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      {/* Контейнер с эффектами */}
      <div
        className={effectClasses || undefined}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 0,
        }}
      >
        {children}
      </div>

      {/* Чёрный оверлей для firstScene с плавным исчезновением */}
      {isFirstScene && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "black",
            opacity: blackOverlayOpacity,
            transition: "opacity 2s ease-out",
            zIndex: 5,
            pointerEvents: "none",
          }}
        />
      )}
    </>
  );
};

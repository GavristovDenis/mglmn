// components/SceneBackground.tsx
import { useState, useEffect } from "react";
import { EffectsOverlay } from "./EffectsOverlay";

interface SceneBackgroundProps {
  images: string[];
  placeholder: string;
  transitionDuration?: string;
  intervalMs?: number;
  effects?: string[];
  isFirstScene?: boolean;
  onFadeComplete?: () => void;
}

export const SceneBackground: React.FC<SceneBackgroundProps> = ({
  images,
  placeholder,
  transitionDuration = "2s",
  intervalMs = 2000,
  effects = [],
  isFirstScene = false,
  onFadeComplete,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // ✅ useEffect для авто-смены изображений — на своём месте
  useEffect(() => {
    // Не запускаем интервал, если изображений мало или это firstScene (ждем появления)
    if (!images || images.length <= 1) return;

    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(
        () => {
          setCurrentIndex((prev) => (prev + 1) % images.length);
          setIsTransitioning(false);
        },
        parseFloat(transitionDuration) * 100,
      );
    }, intervalMs);

    return () => clearInterval(interval);
  }, [images?.length, intervalMs, transitionDuration]);

  // Одиночное изображение — без анимации смены
  if (!images || images.length <= 1) {
    return (
      <EffectsOverlay
        effects={effects}
        isFirstScene={isFirstScene}
        onFadeComplete={onFadeComplete}
      >
        <img
          src={images?.[0] || placeholder}
          alt="background"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 80%",
            zIndex: -1,
          }}
        />
      </EffectsOverlay>
    );
  }

  // Авто-смена с кроссфейдом
  const currentImg = images[currentIndex];
  const nextImg = images[(currentIndex + 1) % images.length];

  return (
    <EffectsOverlay
      effects={effects}
      isFirstScene={isFirstScene}
      onFadeComplete={onFadeComplete}
    >
      <img
        src={currentImg}
        alt={`background-${currentIndex}`}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 80%",
          opacity: isTransitioning ? 0 : 1,
          transition: `opacity ${transitionDuration} ease-in-out`,
          zIndex: -2,
          pointerEvents: "none",
        }}
      />

      <img
        src={nextImg}
        alt={`background-${(currentIndex + 1) % images.length}`}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 80%",
          opacity: isTransitioning ? 1 : 0,
          transition: `opacity ${transitionDuration} ease-in-out`,
          zIndex: -1,
          pointerEvents: "none",
        }}
      />
    </EffectsOverlay>
  );
};

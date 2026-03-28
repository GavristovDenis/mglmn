// components/NoiseCanvas.tsx
import { useEffect, useRef } from "react";

interface NoiseCanvasProps {
  brightness?: number; // 0.0 - 1.0: яркость шума (по умолчанию 0.3)
  density?: number; // 0.0 - 1.0: плотность пикселей (по умолчанию 0.5)
  opacity?: number; // 0.0 - 1.0: общая непрозрачность канваса (по умолчанию 1.0)
}

export const NoiseCanvas: React.FC<NoiseCanvasProps> = ({
  brightness = 0.3,
  density = 0.5,
  opacity = 1.0,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // 🔧 Настройка размера
    const resize = () => {
      const fullHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight,
        window.innerHeight,
      );
      const width = window.innerWidth;

      canvas.width = width;
      canvas.height = fullHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const observer = new MutationObserver(() => resize());
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    // 🎨 Генерация шума
    const drawNoise = () => {
      const w = canvas.width;
      const h = canvas.height;
      if (w === 0 || h === 0) return;

      const idata = ctx.createImageData(w, h);
      const buffer32 = new Uint32Array(idata.data.buffer);
      const len = buffer32.length;

      // 🔧 Преобразуем яркость в альфа-канал (0.0-1.0 → 0-255)
      const alpha = Math.round(brightness * 255);

      // 🎨 Формат: 0xAARRGGBB (Alpha, Red, Green, Blue)
      // Белый пиксель с нужной прозрачностью
      const noisePixel = (alpha << 24) | 0x00ffffff;

      for (let i = 0; i < len; i++) {
        // 🔧 Плотность: вероятность появления пикселя шума
        if (Math.random() < density) {
          buffer32[i] = noisePixel;
        }
      }
      ctx.putImageData(idata, 0, 0);
    };

    const interval = setInterval(drawNoise, 50);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", resize);
      observer.disconnect();
    };
  }, [brightness, density]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        minHeight: "100%",
        pointerEvents: "none",
        zIndex: 9999,
        opacity: opacity, // 🔧 Общая непрозрачность через CSS
        mixBlendMode: "overlay", // 🔧 Режим наложения для лучшего смешивания
        contain: "layout size style",
        willChange: "transform",
      }}
    />
  );
};

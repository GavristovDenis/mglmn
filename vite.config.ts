import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { ViteImageOptimizer } from "vite-plugin-image-optimizer";

export default defineConfig({
  plugins: [
    react(),
    ViteImageOptimizer({
      // 🎯 PNG: баланс качества и размера
      png: {
        quality: 85, // 80-90 = визуально lossless
        compressionLevel: 9, // максимальное сжатие без потерь
        adaptiveFiltering: true,
        palette: true, // уменьшить цветовую палитру
        colors: 256, // макс. цветов в палитре
      },
      // 🔄 Опционально: конвертация в современные форматы
      webp: {
        quality: 90,
        lossless: false,
      },
      // 📊 Логирование
      logStats: true,
      ansiColors: true,
      // 📦 Исключить уже оптимизированные файлы
      exclude: ["**/optimized/**"],
    }),
  ],
  build: {
    assetsInlineLimit: 0, // Не инлайнить изображения в JS
  },
});

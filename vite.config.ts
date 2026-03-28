// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    assetsInlineLimit: 0,
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          // ✅ Проверка: если имени нет — возвращаем дефолтное значение
          if (!assetInfo.name) {
            return "assets/[name]-[hash][extname]";
          }

          if (/\.(png|jpe?g|gif|svg|mp3)$/.test(assetInfo.name)) {
            return "assets/[name][extname]";
          }
          return "assets/[name]-[hash][extname]";
        },
      },
    },
  },
});

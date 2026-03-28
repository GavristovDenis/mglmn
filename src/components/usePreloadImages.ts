// hooks/usePreloadImages.ts (для Vite)
import { useMemo } from "react";

export const usePreloadImages = () => {
  const imageList = useMemo(() => {
    // Автоматически импортируем все изображения из assets
    const images = import.meta.glob("../assets/*.{png,jpg,jpeg,gif}", {
      eager: true,
      import: "default",
    });

    return Object.values(images) as string[];
  }, []);

  return imageList;
};

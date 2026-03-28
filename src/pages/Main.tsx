// Main.tsx
import { useState, useCallback, useRef, useEffect, useMemo } from "react";
import { TextBlock } from "../components/TextBlock";
import { SceneBackground } from "../components/SceneBackground";
import { Preloader } from "../components/Preloader";
import placeholder from "../assets/placeholder.png";
import { scenes } from "../scenes/scenes";

export const Main = () => {
  const [isPreloaded, setIsPreloaded] = useState(false);

  const preloadImages = useMemo(() => {
    const images = new Set<string>();
    scenes.forEach((scene) => {
      if (scene.img?.length) scene.img.forEach((img) => img && images.add(img));
      if (scene.sounds?.length)
        scene.sounds.forEach((sound) => sound && images.add(sound));
    });
    return Array.from(images);
  }, []);

  const initialScene = scenes.find((s) => s.id === "1_1");
  const [currentScene, setCurrentScene] = useState(initialScene);
  const [sceneHistory, setSceneHistory] = useState<string[]>([]);
  const [showText, setShowText] = useState(false);

  const [isTransitioning, setIsTransitioning] = useState(false);
  const [fadeOpacity, setFadeOpacity] = useState(0);

  const currentSceneRef = useRef(currentScene);

  useEffect(() => {
    currentSceneRef.current = currentScene;
  }, [currentScene]);

  useEffect(() => {
    if (isTransitioning) return;

    setShowText(false);
    if (currentScene?.effects?.includes("firstScene")) return;
    setShowText(true);
  }, [currentScene?.id, currentScene?.effects, isTransitioning]);

  const handleFadeComplete = useCallback(() => {
    if (!isTransitioning) setShowText(true);
  }, [isTransitioning]);

  // 🎬 Исправлено: двухэтапная анимация для плавного Fade Out
  const handleChangeScene = useCallback(
    (sceneId: string) => {
      if (isTransitioning) return;

      const currentSceneData = currentSceneRef.current;

      if (currentSceneData?.effects?.includes("lastScene")) {
        setIsTransitioning(true);
        setShowText(false);

        // ✅ Этап 1: Сначала рендерим оверлей с opacity 0
        setFadeOpacity(0);

        // ✅ Этап 2: В следующем тике меняем на opacity 1 (запускаем анимацию)
        requestAnimationFrame(() => {
          setFadeOpacity(1);
        });

        // После завершения Fade Out — меняем сцену и запускаем Fade In
        setTimeout(() => {
          const targetScene = scenes.find((s) => s.id === sceneId);
          if (targetScene) {
            if (currentSceneData?.id) {
              setSceneHistory((prev) => [...prev, currentSceneData.id]);
            }
            setCurrentScene(targetScene);

            // Fade In
            setFadeOpacity(0);

            setTimeout(() => {
              if (!targetScene.effects?.includes("firstScene")) {
                setShowText(true);
              }
              setIsTransitioning(false);
            }, 1500);
          } else {
            setIsTransitioning(false);
            console.error(`Сцена "${sceneId}" не найдена!`);
          }
        }, 3500);
      } else {
        // Обычный переход
        const currentId = currentSceneRef.current?.id;
        if (currentId) {
          setSceneHistory((prev) => [...prev, currentId]);
        }
        const targetScene = scenes.find((s) => s.id === sceneId);
        if (targetScene) {
          setCurrentScene(targetScene);
        } else {
          console.error(`Сцена "${sceneId}" не найдена!`);
        }
      }
    },
    [isTransitioning],
  );

  const handleRevert = useCallback(() => {
    if (sceneHistory.length === 0 || isTransitioning) return;
    const previousSceneId = sceneHistory[sceneHistory.length - 1];
    const previousScene = scenes.find((s) => s.id === previousSceneId);
    if (previousScene) {
      setSceneHistory((prev) => prev.slice(0, -1));
      setCurrentScene(previousScene);
    }
  }, [sceneHistory, isTransitioning]);

  if (!isPreloaded) {
    return (
      <Preloader
        images={preloadImages}
        onComplete={() => setIsPreloaded(true)}
      />
    );
  }

  if (!currentScene) return null;
  const canRevert =
    sceneHistory.length > 0 && !currentScene.nonRevertable && !isTransitioning;

  return (
    <div
      style={{
        position: "relative",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-end",
        overflow: "hidden",
      }}
    >
      <SceneBackground
        images={currentScene.img || []}
        placeholder={placeholder}
        transitionDuration="0.5s"
        intervalMs={500}
        effects={currentScene.effects}
        isFirstScene={currentScene.effects?.includes("firstScene")}
        onFadeComplete={handleFadeComplete}
      />

      {/* ✅ Оверлей рендерится всегда при isTransitioning, анимация работает корректно */}
      {isTransitioning && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "black",
            opacity: fadeOpacity,
            transition: "opacity 1.5s ease-in-out",
            zIndex: 100,
            pointerEvents: "none",
          }}
        />
      )}

      {showText && !isTransitioning ? (
        <TextBlock
          speaker={currentScene.speaker}
          message={currentScene.message}
          handleChangeScene={() => handleChangeScene(currentScene.nextScene)}
          handleRevert={canRevert ? handleRevert : undefined}
          nonRevertable={canRevert}
        />
      ) : null}
    </div>
  );
};

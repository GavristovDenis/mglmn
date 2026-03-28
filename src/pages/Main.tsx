// Main.tsx
import { useState, useCallback, useRef, useEffect, useMemo } from "react";
import { TextBlock } from "../components/TextBlock";
import { SceneBackground } from "../components/SceneBackground";
import { Preloader } from "../components/Preloader";
import placeholder from "../assets/placeholder.png";
import { scenes } from "../scenes/scenes";

export const Main = () => {
  // 🔄 Состояние предзагрузки
  const [isPreloaded, setIsPreloaded] = useState(false);

  const preloadImages = useMemo(() => {
    const images = new Set<string>();
    scenes.forEach((scene) => {
      if (scene.img && Array.isArray(scene.img)) {
        scene.img.forEach((img) => {
          if (img) images.add(img);
        });
      }
      // Добавляем звуки, если есть
      if (scene.sounds && Array.isArray(scene.sounds)) {
        scene.sounds.forEach((sound) => {
          if (sound) images.add(sound);
        });
      }
    });
    return Array.from(images);
  }, []);

  const initialScene = scenes.find((s) => s.id === "1_1");

  const [currentScene, setCurrentScene] = useState(initialScene);
  const [sceneHistory, setSceneHistory] = useState<string[]>([]);
  const [showText, setShowText] = useState(false);

  const currentSceneRef = useRef(currentScene);
  console.log(showText);

  useEffect(() => {
    currentSceneRef.current = currentScene;
  }, [currentScene]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShowText(false);
    if (currentScene?.effects?.includes("firstScene")) {
      return;
    }
    setShowText(true);
  }, [currentScene?.id, currentScene?.effects]);

  const handleFadeComplete = useCallback(() => {
    setShowText(true);
  }, []);

  const handleChangeScene = useCallback((sceneId: string) => {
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
  }, []);

  const handleRevert = useCallback(() => {
    if (sceneHistory.length === 0) return;
    const previousSceneId = sceneHistory[sceneHistory.length - 1];
    const previousScene = scenes.find((s) => s.id === previousSceneId);
    if (previousScene) {
      setSceneHistory((prev) => prev.slice(0, -1));
      setCurrentScene(previousScene);
    }
  }, [sceneHistory]);
  if (!isPreloaded) {
    return (
      <Preloader
        images={preloadImages}
        onComplete={() => setIsPreloaded(true)}
      />
    );
  }
  if (!currentScene) return null;
  const canRevert = sceneHistory.length > 0 && !currentScene.nonRevertable;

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

      {showText ? (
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

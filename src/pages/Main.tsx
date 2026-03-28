import { useState, useCallback, useRef, useEffect } from "react";
import { TextBlock } from "../components/TextBlock";
import { SceneBackground } from "../components/SceneBackground";
import placeholder from "../assets/placeholder.png";
import { scenes } from "../scenes/scenes";

export const Main = () => {
  const initialScene = scenes.find((s) => s.id === "1_1");

  const [currentScene, setCurrentScene] = useState(initialScene);
  const [sceneHistory, setSceneHistory] = useState<string[]>([]);
  const [showText, setShowText] = useState(false); // Управление видимостью текста

  const currentSceneRef = useRef(currentScene);
  console.log(showText);

  // ✅ useEffect для синхронизации ref — на своём месте
  useEffect(() => {
    currentSceneRef.current = currentScene;
  }, [currentScene]);

  // ✅ useEffect для сброса/показа текста — на своём месте
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShowText(false);

    // Если есть эффект firstScene — текст покажем после анимации
    if (currentScene?.effects?.includes("firstScene")) {
      return; // showText останется false, пока не сработает onFadeComplete
    }

    // Для обычных сцен — показываем текст сразу
    setShowText(true);
  }, [currentScene?.id, currentScene?.effects]);

  // ✅ Обработчик завершения fade-in (вызывается из EffectsOverlay)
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

// Main.tsx
import { useState, useCallback, useRef, useEffect } from "react";
import { TextBlock } from "../components/TextBlock";
import { Choice, type ChoiceOption } from "../components/Choice";
import { SceneBackground } from "../components/SceneBackground";
import { Preloader } from "../components/Preloader";
import { useSoundManager } from "../components/useSoundManager";
import placeholder from "../assets/placeholder.png";
import { scenes } from "../scenes/scenes";

export const Main = () => {
  const [isPreloaded, setIsPreloaded] = useState(false);

  const initialScene = scenes.find((s) => s.id === "1_1");
  const [currentScene, setCurrentScene] = useState(initialScene);
  const [sceneHistory, setSceneHistory] = useState<string[]>([]);
  const [showText, setShowText] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [fadeOpacity, setFadeOpacity] = useState(0);

  const { playSound, cutAllSounds, clearAllSounds } = useSoundManager();

  const currentSceneRef = useRef(currentScene);
  const previousSceneIdRef = useRef<string | null>(null);

  useEffect(() => {
    currentSceneRef.current = currentScene;
  }, [currentScene]);

  useEffect(() => {
    if (isTransitioning) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShowText(false);
    if (currentScene?.effects?.includes("firstScene")) return;
    setShowText(true);
  }, [currentScene?.id, currentScene?.effects, isTransitioning]);

  const handleFadeComplete = useCallback(() => {
    if (!isTransitioning) setShowText(true);
  }, [isTransitioning]);

  // 🎬 Управление звуками
  useEffect(() => {
    if (!currentScene) return;
    const currentId = currentScene.id;

    // ✂️ cutAllSounds (исправлено: было clearAllSounds)
    if (currentScene.cutAllSounds) {
      cutAllSounds();
    }

    // 🎵 Звук сцены
    if (currentScene.sound) {
      playSound(
        currentScene.sound,
        currentScene.soundRepeat ?? false,
        currentScene.soundVolume ?? 1,
      );
    }

    previousSceneIdRef.current = currentId;
  }, [
    currentScene?.id,
    currentScene?.cutAllSounds,
    currentScene?.sound,
    playSound,
    cutAllSounds,
  ]);

  useEffect(() => {
    return () => clearAllSounds();
  }, [clearAllSounds]);

  useEffect(() => {
    localStorage.clear();
    localStorage.setItem("stress", "0");
  }, []);

  // 🎬 Универсальная функция перехода (работает с nextScene и choices)
  const handleChangeScene = useCallback(
    (sceneId: string) => {
      if (isTransitioning) return;

      const currentSceneData = currentSceneRef.current;

      // 🎬 lastScene: плавный уход в чёрный
      if (currentSceneData?.effects?.includes("lastScene")) {
        setIsTransitioning(true);
        setShowText(false);
        setFadeOpacity(0);

        requestAnimationFrame(() => setFadeOpacity(1));

        setTimeout(() => {
          const targetScene = scenes.find((s) => s.id === sceneId);
          if (targetScene) {
            if (currentSceneData?.id) {
              setSceneHistory((prev) => [...prev, currentSceneData.id]);
            }
            setCurrentScene(targetScene);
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
        }, 1500);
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

  // 🔘 Обработчик выбора варианта
  const handleChoiceSelect = useCallback(
    (nextScene: string) => {
      handleChangeScene(nextScene);
    },
    [handleChangeScene],
  );

  if (!isPreloaded) {
    return (
      <Preloader scenes={scenes} onComplete={() => setIsPreloaded(true)} />
    );
  }

  if (!currentScene) return null;

  const canRevert =
    sceneHistory.length > 0 && !currentScene.nonRevertable && !isTransitioning;

  // 🎯 Определяем режим: есть choices или нет
  const hasChoices = currentScene.choices && currentScene.choices.length > 0;

  return (
    <div
      style={{
        position: "relative",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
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
      {/* 🖱️ Full-screen click: только для концовок */}
      {showText &&
        !isTransitioning &&
        currentScene.fullScreenClick &&
        currentScene.nextScene && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 50,
              cursor: "pointer",
            }}
            onClick={() => handleChangeScene(currentScene.nextScene!)}
          />
        )}
      {/* 📦 Контент — только если НЕ fullScreenClick */}
      {showText && !isTransitioning && !currentScene.fullScreenClick && (
        <div
          style={{
            position: "relative",
            zIndex: 1,
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-end",
            padding: "0 16px 24px",
            boxSizing: "border-box",
            gap: "16px",
            paddingBottom: "max(24px, env(safe-area-inset-bottom))",
          }}
        >
          {/* 🔀 Выбор */}
          {hasChoices && (
            <Choice
              options={currentScene.choices as ChoiceOption[]}
              onSelect={handleChoiceSelect}
              containerStyle={
                currentScene.id === "endingLinks"
                  ? { marginBottom: "5%" }
                  : undefined
              }
            />
          )}

          {/* 📝 Текст */}
          {!hasChoices && (
            <TextBlock
              speaker={currentScene.speaker}
              message={currentScene.message}
              handleChangeScene={() => {
                let targetId: string | undefined = currentScene.nextScene;

                if (currentScene.nextSceneFlag) {
                  const flagValue =
                    localStorage.getItem(currentScene.nextSceneFlag.flag) ===
                    "true";
                  targetId = flagValue
                    ? currentScene.nextSceneFlag.true
                    : currentScene.nextSceneFlag.false;
                }

                if (currentScene.nextSceneByStress) {
                  const stress = parseInt(
                    localStorage.getItem("stress") || "0",
                  );
                  const { threshold, above, below } =
                    currentScene.nextSceneByStress;
                  targetId = stress >= threshold ? above : below;
                }

                if (targetId) handleChangeScene(targetId);
              }}
              handleRevert={canRevert ? handleRevert : undefined}
              canRevert={canRevert}
              interactive={true}
            />
          )}
        </div>
      )}
    </div>
  );
};

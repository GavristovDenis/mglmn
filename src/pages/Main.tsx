// Main.tsx
import { useState, useCallback, useRef, useEffect, useMemo } from "react";
import { TextBlock } from "../components/TextBlock";
import { SceneBackground } from "../components/SceneBackground";
import { Preloader } from "../components/Preloader";
import { useSoundManager } from "../components/useSoundManager";
import placeholder from "../assets/placeholder.png";
import { scenes } from "../scenes/scenes";

export const Main = () => {
  const [isPreloaded, setIsPreloaded] = useState(false);

  const preloadImages = useMemo(() => {
    const images = new Set<string>();
    scenes.forEach((scene) => {
      if (scene.img?.length) scene.img.forEach((img) => img && images.add(img));
      if (scene.sound) images.add(scene.sound);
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

  // 🔊 Инициализация менеджера звуков
  const { playSound, cutAllSounds, clearAllSounds, getPlayingSounds } =
    useSoundManager();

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

  // 🎬 Управление звуками при смене сцены
  useEffect(() => {
    if (!currentScene) return;

    const currentId = currentScene.id;
    const prevId = previousSceneIdRef.current;

    // 🔧 Подробные логи для отладки на мобильных
    console.log("═══════════════════════════════════════");
    console.log(`🎬 Смена сцены: ${prevId ?? "null"} → ${currentId}`);
    console.log(
      `📱 Мобильное: ${/Mobi|Android|iPhone|iPad|iPod/.test(navigator.userAgent)}`,
    );
    console.log(
      `🔊 cutAllSounds: ${currentScene.cutAllSounds ? "✅ ДА" : "❌ НЕТ"}`,
    );
    console.log(`🎵 sound: ${currentScene.sound ? "✅ ЕСТЬ" : "❌ НЕТ"}`);
    console.log(
      `📋 Активные звуки ДО: ${getPlayingSounds().join(", ") || "нет"} `,
    );

    // ✂️ Если сцена требует cutAllSounds — останавливаем ВСЕ звуки с затуханием
    if (currentScene.cutAllSounds) {
      console.log("✂️ ВЫЗОВ cutAllSounds(1000)...");
      cutAllSounds(1000);
    }

    // 🎵 Если у сцены есть свой звук — воспроизводим
    if (currentScene.sound) {
      console.log(`🎵 Запуск звука: ${currentScene.sound}`);
      playSound(
        currentScene.sound,
        currentScene.soundRepeat ?? false,
        currentScene.soundVolume ?? 1,
      );
    }

    // 🔧 Проверяем результат через небольшую задержку
    setTimeout(() => {
      console.log(
        `📋 Активные звуки ПОСЛЕ: ${getPlayingSounds().join(", ") || "нет"}`,
      );
      console.log("═══════════════════════════════════════");
    }, 1200);

    previousSceneIdRef.current = currentId;
  }, [
    currentScene?.id,
    currentScene?.cutAllSounds,
    currentScene?.sound,
    playSound,
    cutAllSounds,
    getPlayingSounds,
  ]);

  // 🧹 Очистка при размонтировании
  useEffect(() => {
    return () => {
      console.log("🧹 Размонтирование Main, очистка звуков");
      clearAllSounds();
    };
  }, [clearAllSounds]);

  const handleChangeScene = useCallback(
    (sceneId: string) => {
      if (isTransitioning) return;

      const currentSceneData = currentSceneRef.current;

      if (currentSceneData?.effects?.includes("lastScene")) {
        setIsTransitioning(true);
        setShowText(false);
        setFadeOpacity(0);

        requestAnimationFrame(() => {
          setFadeOpacity(1);
        });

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

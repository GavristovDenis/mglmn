// pages/Intro.tsx
import { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import interferance from "../assets/sounds/interference.mp3";
import introSound from "../assets/sounds/intro.mp3";

export const Intro = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isLandscape, setIsLandscape] = useState(true);
  const [isFading, setIsFading] = useState(false);
  const navigate = useNavigate();

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioRefRadio = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio(introSound);
    audioRef.current.preload = "auto";
    audioRefRadio.current = new Audio(interferance);
    audioRefRadio.current.loop = true; // 🔁 Зацикливаем помехи
    audioRefRadio.current.volume = 0.3; // 🔊 Тише, чтобы не заглушал

    // Пытаемся воспроизвести (может не сработать без жеста пользователя)
    audioRefRadio.current.play().catch(() => {
      // Если autoplay заблокирован — попробуем при первом клике
      document.addEventListener(
        "click",
        () => {
          audioRefRadio.current?.play().catch(() => {});
        },
        { once: true },
      );
    });

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (audioRefRadio.current) {
        audioRefRadio.current.pause();
        audioRefRadio.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    const checkOrientation = () =>
      setIsLandscape(window.innerWidth > window.innerHeight);

    checkMobile();
    checkOrientation();

    window.addEventListener("resize", checkMobile);
    window.addEventListener("resize", checkOrientation);
    window.screen.orientation?.addEventListener("change", checkOrientation);

    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("resize", checkOrientation);
      window.screen.orientation?.removeEventListener(
        "change",
        checkOrientation,
      );
    };
  }, []);

  const showRotateHint = isMobile && !isLandscape;
  const canShowButton = !showRotateHint; // 🔘 Кнопка только если не просим повернуть

  const handleContinue = useCallback(() => {
    if (isFading) return;

    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch((err) => {
        console.warn("Не удалось воспроизвести звук:", err);
      });
    }
    if (audioRefRadio.current) {
      audioRefRadio.current.pause();
    }

    setIsFading(true);
    setTimeout(() => {
      navigate("/main");
    }, 3500);
  }, [isFading, navigate]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        height: "100dvh",
        minHeight: "-webkit-fill-available",
        backgroundColor: "#000",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 10000,
        color: "#fff",
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: "clamp(12px, 3vw, 20px)", // 🔧 Адаптивный отступ
        boxSizing: "border-box",
        paddingBottom:
          "max(clamp(12px, 3vw, 40px), env(safe-area-inset-bottom))",
        transition: "opacity 1.5s ease-in-out",
        opacity: isFading ? 0 : 1,
        pointerEvents: isFading ? "none" : "auto",
        overflow: "hidden", // 🔒 Запрещаем прокрутку
      }}
    >
      {/* Контент по центру — компактный для мобильных */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          maxWidth: "400px",
          padding: "0 8px",
          // 🔧 Уменьшаем отступы на мобильных в портрете
          ...(isMobile &&
            !isLandscape && {
              gap: "8px",
              padding: "0 4px",
            }),
        }}
      >
        {showRotateHint ? (
          // 🔄 Подсказка о повороте
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              animation: isFading ? "none" : "pulse 2s ease-in-out infinite",
              padding: "8px",
              textAlign: "center",
            }}
          >
            <svg
              width="64" // 🔧 Меньше на мобильных
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ marginBottom: "12px" }}
            >
              <path
                d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z"
                fill="rgba(255,255,255,0.9)"
              />
            </svg>

            <p
              style={{
                fontSize: "clamp(14px, 4vw, 16px)", // 🔧 Адаптивный шрифт
                opacity: 0.9,
                marginBottom: "2px",
                lineHeight: 1.3,
              }}
            >
              Поверните устройство
            </p>
            <p
              style={{
                fontSize: "clamp(12px, 3.5vw, 14px)",
                opacity: 0.5,
                lineHeight: 1.3,
              }}
            >
              для горизонтального режима
            </p>
          </div>
        ) : (
          // 👋 Приветственный экран
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: "100%",
              padding: "8px",
              // 🔧 Ещё компактнее на мобильных в портрете
              ...(isMobile &&
                !isLandscape && {
                  gap: "6px",
                }),
            }}
          >
            <svg
              width="clamp(56px, 15vw, 72px)" // 🔧 Адаптивная иконка
              height="clamp(36px, 10vw, 48px)"
              viewBox="0 0 72 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ marginBottom: "clamp(12px, 3vw, 24px)" }}
            >
              <rect
                x="2"
                y="2"
                width="68"
                height="44"
                rx="6"
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="2"
                fill="none"
              />
              <rect
                x="8"
                y="8"
                width="56"
                height="32"
                rx="2"
                fill="rgba(255,255,255,0.1)"
              />
            </svg>

            <h1
              style={{
                fontSize: "clamp(18px, 5vw, 22px)", // 🔧 Адаптивный заголовок
                fontWeight: "600",
                marginBottom: "clamp(6px, 2vw, 10px)",
                textAlign: "center",
                lineHeight: 1.2,
              }}
            >
              Добро пожаловать
            </h1>

            <p
              style={{
                fontSize: "clamp(12px, 3.5vw, 14px)", // 🔧 Адаптивный текст
                textAlign: "center",
                opacity: 0.6,
                marginBottom: "clamp(8px, 2.5vw, 24px)",
                lineHeight: 1.4,
              }}
            >
              Для оптимального опыта используйте горизонтальную ориентацию. При
              использовании VPN, пожалуйста, выключите и перезагрузите страницу.
            </p>

            <p
              style={{
                fontSize: "clamp(11px, 3vw, 13px)", // 🔧 Мелкий текст предупреждения
                textAlign: "center",
                opacity: 0.4,
                lineHeight: 1.4,
                maxWidth: "320px",
              }}
            >
              Новелла содержит сцены насилия, употребления табака и алкоголя.
              Нажимая "Продолжить", вы подтверждаете, что на момент прохождения
              вам есть 18 лет.
            </p>
          </div>
        )}
      </div>

      {/* 🔘 Кнопка — показываем только если можно продолжить */}
      {canShowButton && (
        <button
          onClick={handleContinue}
          disabled={isFading}
          style={{
            marginTop: "auto",
            marginBottom:
              "max(clamp(12px, 3vw, 20px), env(safe-area-inset-bottom))",
            padding: "clamp(10px, 2.5vw, 14px) clamp(24px, 6vw, 48px)",
            fontSize: "clamp(14px, 4vw, 16px)",
            fontWeight: "500",
            color: "#000",
            backgroundColor: isFading ? "#ccc" : "#fff",
            border: "none",
            borderRadius: "30px",
            cursor: isFading ? "not-allowed" : "pointer",
            transition: "transform 0.2s ease, background-color 0.2s ease",
            outline: "none",
            opacity: isFading ? 0.6 : 1,
            minHeight: "44px",
            minWidth: "120px",
            touchAction: "manipulation",
            // 🔧 Чуть меньше кнопка на мобильных
            ...(isMobile && {
              minWidth: "100px",
              padding: "12px 32px",
            }),
          }}
          onMouseOver={(e) => {
            if (!isFading) {
              (e.currentTarget as HTMLButtonElement).style.transform =
                "scale(1.05)";
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "#f0f0f0";
            }
          }}
          onMouseOut={(e) => {
            if (!isFading) {
              (e.currentTarget as HTMLButtonElement).style.transform =
                "scale(1)";
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "#fff";
            }
          }}
          onTouchStart={(e) => {
            if (!isFading) {
              (e.currentTarget as HTMLButtonElement).style.transform =
                "scale(0.98)";
            }
          }}
          onTouchEnd={(e) => {
            if (!isFading) {
              (e.currentTarget as HTMLButtonElement).style.transform =
                "scale(1.05)";
            }
          }}
        >
          Продолжить
        </button>
      )}

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.85; transform: scale(1.03); }
        }
        ::-webkit-scrollbar {
          width: 0;
          background: transparent;
        }
        /* 🔧 Предотвращаем зум при двойном тапе на мобильных */
        @media (pointer: coarse) {
          button {
            -webkit-tap-highlight-color: transparent;
          }
        }
      `}</style>
    </div>
  );
};

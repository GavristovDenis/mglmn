// pages/Intro.tsx
import { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import introSound from "../assets/sounds/intro.mp3";

export const Intro = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isLandscape, setIsLandscape] = useState(true);
  const [isFading, setIsFading] = useState(false);
  const navigate = useNavigate();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // 🔊 Инициализация звука
  useEffect(() => {
    audioRef.current = new Audio(introSound);
    audioRef.current.preload = "auto";
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // 📱 Детекция мобильного и ориентации
  useEffect(() => {
    const update = () => {
      setIsMobile(window.innerWidth < 768);
      setIsLandscape(window.innerWidth > window.innerHeight);
    };
    update();
    window.addEventListener("resize", update);
    window.screen.orientation?.addEventListener("change", update);
    return () => {
      window.removeEventListener("resize", update);
      window.screen.orientation?.removeEventListener("change", update);
    };
  }, []);

  const showRotateHint = isMobile && !isLandscape;

  const handleContinue = useCallback(() => {
    if (isFading) return;
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch(() => {});
    }
    setIsFading(true);
    setTimeout(() => navigate("/main"), 3500);
  }, [isFading, navigate]);

  // 🎨 Общие стили для текстов
  const textBase = {
    textAlign: "center" as const,
    margin: 0,
    width: "100%",
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        height: "100dvh",
        backgroundColor: "#000",
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        padding: "16px",
        boxSizing: "border-box",
        transition: "opacity 1.5s ease-in-out",
        opacity: isFading ? 0 : 1,
        pointerEvents: isFading ? "none" : "auto",
        overflow: "hidden",
        justifyContent: "space-evenly",
      }}
    >
      {/* 🔄 ПОРТРЕТНЫЙ РЕЖИМ: только иконка + текст */}
      {showRotateHint ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
            animation: "pulse 2s ease-in-out infinite",
            gap: "12px",
          }}
        >
          {/* Иконка поворота */}
          <svg
            width="64"
            height="64"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z"
              fill="rgba(255,255,255,0.9)"
            />
          </svg>

          {/* Текст */}
          <p
            style={{
              ...textBase,
              fontSize: "16px",
              opacity: 0.95,
              fontWeight: 500,
            }}
          >
            Поверните устройство
          </p>
          <p style={{ ...textBase, fontSize: "14px", opacity: 0.6 }}>
            для горизонтального режима
          </p>
        </div>
      ) : (
        /* 🖥️ ЛАНДШАФТ / ДЕСКТОП: полный контент */
        <>
          {/* Верх: иконка + заголовок */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "12px",
              padding: "8px 0",
            }}
          >
            <svg
              width={isMobile ? "56" : "72"}
              height={isMobile ? "36" : "48"}
              viewBox="0 0 72 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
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
                ...textBase,
                fontSize: isMobile ? "18px" : "22px",
                fontWeight: 600,
                lineHeight: 1.2,
              }}
            >
              Добро пожаловать
            </h1>
          </div>

          {/* Середина: текст */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: "8px",
              padding: "4px 0",
            }}
          >
            <p
              style={{
                ...textBase,
                fontSize: isMobile ? "13px" : "14px",
                opacity: 0.7,
                lineHeight: 1.4,
              }}
            >
              Новелла была разработана для прохождения на компьютере. На
              мобильных устройствах опыт прохождения может значительно
              отличаться ввиду технических ограничений.
              <br />
              При использовании VPN выключите и перезагрузите страницу.
            </p>

            {/* 18+ только на десктопе или широких экранах */}
            {!isMobile || window.innerWidth >= 400 ? (
              <p
                style={{
                  ...textBase,
                  fontSize: "11px",
                  opacity: 0.45,
                  lineHeight: 1.3,
                }}
              >
                Новелла содержит сцены 18+. Нажимая «Продолжить», вы
                подтверждаете свой возраст.
              </p>
            ) : null}
          </div>

          {/* Низ: кнопка */}
          <button
            onClick={handleContinue}
            disabled={isFading}
            style={{
              alignSelf: "center",
              padding: isMobile ? "11px 32px" : "12px 40px",
              fontSize: isMobile ? "14px" : "15px",
              fontWeight: 500,
              color: "#000",
              backgroundColor: isFading ? "#ccc" : "#fff",
              border: "none",
              borderRadius: "30px",
              cursor: isFading ? "not-allowed" : "pointer",
              opacity: isFading ? 0.6 : 1,
              transition: "transform 0.15s ease, background-color 0.15s ease",
              touchAction: "manipulation",
            }}
            onMouseOver={(e) => {
              if (!isFading)
                (e.currentTarget as HTMLButtonElement).style.transform =
                  "scale(1.04)";
            }}
            onMouseOut={(e) => {
              if (!isFading)
                (e.currentTarget as HTMLButtonElement).style.transform =
                  "scale(1)";
            }}
          >
            Продолжить
          </button>
        </>
      )}

      {/* Анимации */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.85; transform: scale(1.02); }
        }
        * { -webkit-tap-highlight-color: transparent; }
      `}</style>
    </div>
  );
};

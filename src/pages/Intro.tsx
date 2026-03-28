// pages/Intro.tsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const Intro = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isLandscape, setIsLandscape] = useState(true);
  const navigate = useNavigate();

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

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "#000",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 10000,
        color: "#fff",
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: "20px",
        boxSizing: "border-box",
      }}
    >
      {showRotateHint ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            animation: "pulse 2s ease-in-out infinite",
          }}
        >
          {/* ✅ Иконка поворота — корректная стрелка */}
          <svg
            width="80"
            height="80"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ marginBottom: "20px" }}
          >
            {/* Полная круговая стрелка поворота */}
            <path
              d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z"
              fill="rgba(255,255,255,0.9)"
            />
          </svg>

          <p
            style={{
              fontSize: "16px",
              textAlign: "center",
              opacity: 0.9,
              marginBottom: "4px",
            }}
          >
            Поверните устройство
          </p>
          <p
            style={{
              fontSize: "14px",
              textAlign: "center",
              opacity: 0.5,
            }}
          >
            для горизонтального режима
          </p>
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            maxWidth: "400px",
          }}
        >
          <svg
            width="72"
            height="48"
            viewBox="0 0 72 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ marginBottom: "24px" }}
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
              fontSize: "22px",
              fontWeight: "600",
              marginBottom: "10px",
              textAlign: "center",
            }}
          >
            Добро пожаловать
          </h1>
          <p
            style={{
              fontSize: "14px",
              textAlign: "center",
              opacity: 0.6,
              marginBottom: "24px",
              lineHeight: 1.5,
            }}
          >
            Для оптимального опыта используйте горизонтальную ориентацию
          </p>
        </div>
      )}

      {/* Кнопка "Продолжить" */}
      <button
        onClick={() => navigate("/main")}
        style={{
          position: "absolute",
          bottom: "40px",
          padding: "14px 48px",
          fontSize: "16px",
          fontWeight: "500",
          color: "#000",
          backgroundColor: "#fff",
          border: "none",
          borderRadius: "30px",
          cursor: "pointer",
          transition: "transform 0.2s ease, background-color 0.2s ease",
          outline: "none",
        }}
        onMouseOver={(e) => {
          (e.currentTarget as HTMLButtonElement).style.transform =
            "scale(1.05)";
          (e.currentTarget as HTMLButtonElement).style.backgroundColor =
            "#f0f0f0";
        }}
        onMouseOut={(e) => {
          (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
          (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#fff";
        }}
        onTouchStart={(e) => {
          (e.currentTarget as HTMLButtonElement).style.transform =
            "scale(0.98)";
        }}
        onTouchEnd={(e) => {
          (e.currentTarget as HTMLButtonElement).style.transform =
            "scale(1.05)";
        }}
      >
        Продолжить
      </button>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.85; transform: scale(1.03); }
        }
      `}</style>
    </div>
  );
};

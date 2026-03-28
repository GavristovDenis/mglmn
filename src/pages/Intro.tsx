// pages/Intro.tsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
export const Intro = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isLandscape, setIsLandscape] = useState(true);
  const navigate = useNavigate();
  // Определяем мобильное устройство и ориентацию
  useEffect(() => {
    // Проверка на мобильное устройство по ширине экрана
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Проверка ориентации
    const checkOrientation = () => {
      setIsLandscape(window.innerWidth > window.innerHeight);
    };

    // Инициализация
    checkMobile();
    checkOrientation();

    // Слушатели событий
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

  // Показываем подсказку только на мобильных в портретной ориентации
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

        padding: "20px",
        boxSizing: "border-box",
      }}
    >
      {/* Логотип или название игры (опционально) */}

      {/* Иконка поворота устройства */}
      {showRotateHint ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            animation: "pulse 2s ease-in-out infinite",
          }}
        >
          {/* SVG иконка поворота */}
          <svg
            width="120"
            height="120"
            viewBox="0 0 120 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ marginBottom: "24px" }}
          >
            {/* Рамка телефона */}
            <rect
              x="20"
              y="10"
              width="80"
              height="100"
              rx="8"
              stroke="rgba(255,255,255,0.6)"
              strokeWidth="2"
              fill="none"
            />
            {/* Экран */}
            <rect
              x="28"
              y="20"
              width="64"
              height="80"
              rx="2"
              fill="rgba(255,255,255,0.1)"
            />
            {/* Стрелка поворота */}
            <g transform="translate(60, 60)">
              <path
                d="M0 -25 A25 25 0 1 1 21.65 -12.5"
                stroke="#fff"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
              />
              <polygon
                points="25,-10 22,-15 22,-5"
                fill="#fff"
                transform="rotate(30)"
              />
            </g>
            {/* Текст "Поверните" */}
            <text
              x="60"
              y="110"
              textAnchor="middle"
              fill="#fff"
              fontSize="10"
              fontFamily="inherit"
            >
              ПОВЕРНИТЕ
            </text>
          </svg>

          <p
            style={{
              fontSize: "16px",
              textAlign: "center",
              opacity: 0.9,
              marginBottom: "8px",
            }}
          >
            Для лучшего опыта
          </p>
          <p
            style={{
              fontSize: "14px",
              textAlign: "center",
              opacity: 0.6,
            }}
          >
            переверните устройство
          </p>
        </div>
      ) : (
        /* Контент для десктопа или уже горизонтального режима */
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            maxWidth: "400px",
          }}
        >
          {/* Декоративная иконка */}
          <svg
            width="80"
            height="80"
            viewBox="0 0 80 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ marginBottom: "24px" }}
          >
            <rect
              x="10"
              y="20"
              width="60"
              height="40"
              rx="4"
              stroke="rgba(255,255,255,0.4)"
              strokeWidth="2"
              fill="none"
            />
            <rect
              x="18"
              y="28"
              width="44"
              height="24"
              rx="2"
              fill="rgba(255,255,255,0.1)"
            />
            <circle cx="40" cy="55" r="3" fill="rgba(255,255,255,0.4)" />
          </svg>

          <h1
            style={{
              fontSize: "24px",
              fontWeight: "600",
              marginBottom: "12px",
              textAlign: "center",
            }}
          >
            Добро пожаловать
          </h1>
          <p
            style={{
              fontSize: "14px",
              textAlign: "center",
              opacity: 0.7,
              marginBottom: "24px",
              lineHeight: 1.5,
            }}
          >
            Для оптимального отображения рекомендуется использовать устройство в
            горизонтальной ориентации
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

      {/* Анимация пульсации для подсказки */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.85; transform: scale(1.02); }
        }
      `}</style>
    </div>
  );
};

// components/Choice.tsx
import type { FC } from "react";

export interface ChoiceOption {
  label: string;

  // 🔗 Внутренний переход (как было)
  nextScene?: string;

  // 🌐 Внешняя ссылка (новое)
  url?: string;

  // 🔍 Условие видимости (опционально)
  condition?: () => boolean;

  // ⚡ Действие при выборе (опционально)
  onSelect?: () => void;
}

interface ChoiceProps {
  options: ChoiceOption[];
  onSelect: (nextScene: string) => void; // для внутренних переходов
}

export const Choice: FC<ChoiceProps> = ({ options, onSelect }) => {
  const handleClick = (choice: ChoiceOption) => {
    // ⚡ Выполняем дополнительное действие, если есть
    choice.onSelect?.();

    // 🌐 Если есть url — открываем в новой вкладке
    if (choice.url) {
      window.open(choice.url, "_blank", "noopener,noreferrer");
      return;
    }

    // 🔗 Если есть nextScene — переходим внутри приложения
    if (choice.nextScene) {
      onSelect(choice.nextScene);
    }
  };

  // 🔍 Фильтруем по условию видимости
  const visibleOptions = options.filter((opt) => {
    if (!opt.condition) return true;
    try {
      return opt.condition();
    } catch {
      return true;
    }
  });

  return (
    <div className="choice_container">
      {visibleOptions.map((choice, index) => (
        <div
          key={index}
          className="choice_option"
          onClick={() => handleClick(choice)}
          style={{
            cursor: choice.url || choice.nextScene ? "pointer" : "default",
            // 🎨 Визуально отличаем внешние ссылки (опционально)
            ...(choice.url && {
              position: "relative" as const,
            }),
          }}
        >
          {choice.label}
          {/* 🔗 Иконка внешней ссылки (опционально) */}
          {choice.url && (
            <span
              style={{ marginLeft: "6px", opacity: 0.6, fontSize: "0.9em" }}
            >
              ↗
            </span>
          )}
        </div>
      ))}
    </div>
  );
};

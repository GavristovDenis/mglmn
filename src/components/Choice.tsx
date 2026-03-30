// components/Choice.tsx
import type { FC } from "react";

export interface ChoiceOption {
  label: string;
  nextScene: string;

  // 🔍 Условие видимости: возвращает true = показать вариант
  // Получает доступ к любым данным (localStorage, состояние, и т.д.)
  condition?: () => boolean;

  // ⚡ Действие при выборе (опционально): выполняется ПЕРЕД переходом
  onSelect?: () => void;
}

interface ChoiceProps {
  options: ChoiceOption[];
  onSelect: (nextScene: string) => void;
}

export const Choice: FC<ChoiceProps> = ({
  options,
  onSelect: onGlobalSelect,
}) => {
  // 🔍 Фильтруем варианты по условию видимости
  const visibleOptions = options.filter((opt) => {
    // Если условия нет — показываем всегда
    if (!opt.condition) return true;
    try {
      return opt.condition();
    } catch (err) {
      console.warn(`⚠️ Ошибка в условии для "${opt.label}":`, err);
      return true; // Показываем при ошибке, чтобы не ломать игру
    }
  });

  // Если все варианты скрыты — показываем заглушку
  if (visibleOptions.length === 0) {
    return (
      <div className="choice_container">
        <div
          className="choice_option"
          style={{ opacity: 0.5, cursor: "default" }}
        >
          Все варианты исчерпаны
        </div>
      </div>
    );
  }

  return (
    <div className="choice_container">
      {visibleOptions.map((choice, index) => (
        <div
          key={index}
          className="choice_option"
          onClick={() => {
            // ⚡ Выполняем действие выбора, если есть
            choice.onSelect?.();
            // 🔄 Переходим к следующей сцене
            onGlobalSelect(choice.nextScene);
          }}
          style={{ cursor: "pointer" }}
        >
          {choice.label}
        </div>
      ))}
    </div>
  );
};

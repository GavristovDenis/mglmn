// components/Choice.tsx
import type { FC } from "react";

export interface ChoiceOption {
  label: string;
  nextScene?: string;
  url?: string;
  condition?: () => boolean;
  onSelect?: () => void;
}

interface ChoiceProps {
  options: ChoiceOption[];
  onSelect: (nextScene: string) => void;
  containerStyle?: React.CSSProperties; // ← только для переопределения
}

export const Choice: FC<ChoiceProps> = ({
  options,
  onSelect,
  containerStyle,
}) => {
  const handleClick = (choice: ChoiceOption) => {
    choice.onSelect?.();
    if (choice.url) {
      window.open(choice.url, "_blank", "noopener,noreferrer");
      return;
    }
    if (choice.nextScene) {
      onSelect(choice.nextScene);
    }
  };

  const visibleOptions = options.filter((opt) => {
    if (!opt.condition) return true;
    try {
      return opt.condition();
    } catch {
      return true;
    }
  });

  return (
    <div
      className="choice_container"
      style={containerStyle} // ← только кастомные стили, базовые из CSS
    >
      {visibleOptions.map((choice, index) => (
        <div
          key={index}
          className="choice_option"
          onClick={() => handleClick(choice)}
        >
          {choice.label}
          {choice.url && <span className="choice_external_icon">↗</span>}
        </div>
      ))}
    </div>
  );
};

// components/TextBlock.tsx
import type { FC, MouseEventHandler } from "react";

interface TextBlockProps {
  speaker: string;
  message: string;
  handleChangeScene?: () => void;
  handleRevert?: () => void;
  canRevert?: boolean;
  interactive?: boolean; // ← новый проп: можно ли кликать по блоку
}

export const TextBlock: FC<TextBlockProps> = ({
  speaker,
  message,
  handleChangeScene,
  handleRevert,
  canRevert = false,
  interactive = true,
}) => {
  const handleClick: MouseEventHandler<HTMLDivElement> = (e) => {
    if (!interactive || !handleChangeScene) return;
    e.stopPropagation();
    handleChangeScene();
  };

  const handleRevertClick: MouseEventHandler<HTMLDivElement> = (e) => {
    if (!handleRevert) return;
    e.stopPropagation();
    handleRevert();
  };

  return (
    <>
      {canRevert && handleRevert && (
        <div
          className="message_back_button"
          onClick={handleRevertClick}
          style={{ cursor: "pointer" }}
        >
          {"<"}
        </div>
      )}
      <div
        className="message_container"
        onClick={handleClick}
        style={{ cursor: interactive ? "pointer" : "default" }}
      >
        <div className="message_speaker">{speaker}</div>
        <div className="message_box">{message}</div>
      </div>
    </>
  );
};

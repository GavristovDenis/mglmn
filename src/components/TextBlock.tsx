import type { FC } from "react";

interface textBlockProps {
  speaker: string;
  message: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  handleChangeScene: any;
  nonRevertable: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  handleRevert: any;
}
export const TextBlock: FC<textBlockProps> = ({
  speaker,
  message,
  handleChangeScene,
  nonRevertable,
  handleRevert,
}) => {
  return (
    <>
      {!nonRevertable ? null : (
        <div className="message_back_button" onClick={handleRevert}>
          {"<"}
        </div>
      )}
      <div className="message_container">
        <div className="message_speaker">{speaker}</div>
        <div className="message_box" onClick={handleChangeScene}>
          {message}
        </div>
      </div>
    </>
  );
};

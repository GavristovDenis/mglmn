import type { FC } from "react";
interface choiseProps {
  options: string[];
}
export const Choice: FC<choiseProps> = ({ options }) => {
  return (
    <div className="choice_container">
      {options.map((i, index) => {
        return (
          <div className="choice_option" key={index}>
            {i}
          </div>
        );
      })}
    </div>
  );
};

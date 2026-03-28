// scenes/scenes.js

// 🖼️ Импорт изображений
import img1_1 from "../assets/1_1.png";
import img1_2 from "../assets/1_2.png";
// import img1_3 from "../assets/1_3.png";
// import img1_4 from "../assets/1_4.png";
import img1_5 from "../assets/1_5.png";
import img1_6 from "../assets/1_6.png";
import img1_7 from "../assets/1_7.png";
import img1_8 from "../assets/1_8.png";
import img1_9 from "../assets/1_9.png";
import img1_10 from "../assets/1_10.png";
import img1_11 from "../assets/1_11.png";
import img1_12 from "../assets/1_12.png";
import img2_1 from "../assets/2_1.png";
// 🔊 Импорт звуков (если нужны)
import soundPolice from "../assets/sounds/police.mp3";
import psychoSound from "../assets/sounds/psycho.mp3";

export const scenes = [
  {
    id: "1_1",
    speaker: "***",
    message:
      "*Он проснулся. В носу стоял запах крови и гари. Похоже, это был ресторан*",
    img: [img1_1],
    nextScene: "1_2",
    effects: ["firstScene"],
    nonRevertable: true,
  },
  {
    id: "1_2",
    speaker: "***",
    message: "*Голова адски болела*",
    img: [img1_2],
    nextScene: "1_3",
  },
  {
    id: "1_3",
    speaker: "***",
    message:
      "*Он протер глаза и ужаснулся, испачкав лицо кровью. В нос ударил запах железа. Что-то острое уперлось в ладонь*",
    // img: [img1_3],
    nextScene: "1_4",
  },
  {
    id: "1_4",
    speaker: "***",
    message: "*Это был не его зуб*",
    // img: [img1_4],
    nextScene: "1_5",
  },
  {
    id: "1_5",
    speaker: "***",
    message:
      "*И к горлу подступил ком страха и тошноты. Он не узнавал ее лица*",
    img: [img1_5],
    nextScene: "1_6",
    effects: ["psycho"],
    soundRepeat: false,
    soundVolume: 0.8,
    sound: psychoSound,
  },
  {
    id: "1_6",
    speaker: "Олег",
    message: "Это… что? Г-где я?",
    img: [img1_6],
    nextScene: "1_7",
    effects: ["psycho"],
  },
  {
    id: "1_7",
    speaker: "***",
    message:
      "*В памяти тремя короткими кадрами всплыла его собственная ярость, но словно он был в чужом теле*",
    img: [img1_7, img1_8, img1_9],
    nextScene: "1_10",
    effects: ["psycho", "static"],
  },
  {
    id: "1_10",
    speaker: "Олег",
    message: "Я… я это… нет, не может этого…",
    img: [img1_10],
    nextScene: "1_11",
  },
  {
    id: "1_11",
    speaker: "Олег",
    message: "…",
    img: [img1_11],
    nextScene: "1_12",
  },
  {
    id: "1_12",
    speaker: "***",
    message: "*Послышались звуки сирен полицейских машин*",
    img: [img1_12],
    sound: soundPolice,
    soundRepeat: false,
    soundVolume: 0.8,
    nextScene: "2_1",
    effects: ["lastScene"],
  },
  {
    id: "2_1",
    speaker: "Олег",
    message:
      "Доброе утро, очередной ужасный день. Не рад тебя видеть. Впрочем, как и ты меня. И какой же треш мне снится последнее время, лучше б вовсе не спал. Всю неделю просыпаюсь ещё более уставшим, чем засыпал. Хотя бы на работу сегодня идти не надо",
    img: [img2_1],
    sounds: [soundPolice],
    nextScene: "2_2",
    effects: ["firstScene"],
    nonRevertable: true,
    cutAllSounds: true,
    clearAllSounds: true,
  },
];
// export const scenes = [
//   {
//     id: "1_1",
//     img: bg1_1,
//     speaker: "Персонаж 1",
//     message: "Начало истории",
//     choices: [
//       { label: "Пойти налево", nextScene: "1_2" },
//       { label: "Пойти направо", nextScene: "1_3" },
//       { label: "Остаться", nextScene: "1_4" },
//     ],
//   },
//   // ...
// ];

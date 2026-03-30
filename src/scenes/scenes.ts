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
import img2_2 from "../assets/2_2.png";
import img2_3_1 from "../assets/2_3_1.png";
// import img2_3_2 from "../assets/2_3_2.png";
import img2_3_3 from "../assets/2_3_3.png";
import img2_3_4 from "../assets/2_3_4.png";
import img2_3_5 from "../assets/2_3_5.png";
import img2_4_1 from "../assets/2_4_1.png";
import img2_4_2 from "../assets/2_4_2.png";
import img2_4_3 from "../assets/2_4_3.png";
import img2_4_4 from "../assets/2_4_4.png";
import img2_4_5 from "../assets/2_4_5.png";
import img2_4_6 from "../assets/2_4_6.png";
import img2_4_7 from "../assets/2_4_7.png";
import img2_4_8 from "../assets/2_4_8.png";
import img2_4_9 from "../assets/2_4_9.png";
import img2_4_10 from "../assets/2_4_10.png";
import img2_5_1 from "../assets/2_5_1.png";
import img2_5_2 from "../assets/2_5_2.png";
import img2_5_3 from "../assets/2_5_3.png";
import img2_5_4 from "../assets/2_5_4.png";
import img2_5_5 from "../assets/2_5_5.png";
import img2_5_7 from "../assets/2_5_7.png";
// 🔊 Импорт звуков (если нужны)
import soundPolice from "../assets/sounds/police.mp3";
import psychoSound from "../assets/sounds/psycho.mp3";
import balconySound from "../assets/sounds/balcony.mp3";
import soundCigarette from "../assets/sounds/cigarette.mp3";
import soundPhone from "../assets/sounds/phone.mp3";
import smsSound from "../assets/sounds/sms.mp3";
import soundSendMessage from "../assets/sounds/sendMessage.mp3";
import soundCut from "../assets/sounds/cut.mp3";
import soundGlassBreak from "../assets/sounds/glassBreak.mp3";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const isVisited = (key: any) => localStorage.getItem(key) === "true";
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
    nextScene: "2_0",
    effects: ["lastScene"],
  },
  {
    id: "2_0",
    speaker: "Олег",
    message: "...",
    img: [img2_1],
    nextScene: "2_1",
    effects: ["firstScene"],
    nonRevertable: true,
    cutAllSounds: true,
    clearAllSounds: true,
  },
  {
    id: "2_1",
    speaker: "Олег",
    message:
      "Доброе утро, очередной ужасный день. Не рад тебя видеть. Впрочем, как и ты меня. И какой же треш мне снится последнее время, лучше б вовсе не спал. Всю неделю просыпаюсь ещё более уставшим, чем засыпал. Хотя бы на работу сегодня идти не надо",
    img: [img2_1],
    sounds: [soundPolice],
    nextScene: "2_2",
  },
  {
    id: "2_2",
    speaker: "Олег",
    message:
      "Доброе утро, очередной ужасный день. Не рад тебя видеть. Впрочем, как и ты меня. И какой же треш мне снится последнее время, лучше б вовсе не спал. Всю неделю просыпаюсь ещё более уставшим, чем засыпал. Хотя бы на работу сегодня идти не надо",
    img: [img2_2],
    choices: [
      {
        label: "Балкон",
        nextScene: "2_3_1",
        condition: () => !isVisited("balconyVisit"),
        onSelect: () => localStorage.setItem("balconyVisit", "true"),
      },
      {
        label: "Рабочий стол",
        nextScene: "2_4_1",
        condition: () => !isVisited("tableVisit"),
        onSelect: () => localStorage.setItem("tableVisit", "true"),
      },
      {
        label: "Ванная",
        nextScene: "2_5_1",
        condition: () => isVisited("balconyVisit") && isVisited("tableVisit"),
      },
    ],
  },
  {
    id: "2_3_1",
    speaker: "Олег",
    message:
      "Ужасно на улице... Впрочем, как и всегда. Не помню когда в последний раз меня радовала погода",
    img: [img2_3_1],
    sound: balconySound,
    nextScene: "2_3_2",
    nonRevertable: true,
  },
  {
    id: "2_3_2",
    speaker: "***",
    message: "Головная боль дает о себе знать, а холодный ветер усиливается",
    img: [img2_3_1],
    nextScene: "2_3_3",
  },
  {
    id: "2_3_3",
    speaker: "Олег",
    message: "Бля, последняя...я так реально с ума сойду",
    img: [img2_3_3],
    nextScene: "2_3_3*",
  },
  {
    id: "2_3_3*",
    speaker: "Олег",
    message: "Бля, последняя...я так реально с ума сойду",
    img: [img2_3_3],
    choices: [
      {
        label: "Оставить на всякий случай",
        nextScene: "2_3_5",
        onSelect: () => localStorage.setItem("hasCigarette", "true"),
      },
      {
        label: "Выкурить сигарету",
        nextScene: "2_3_4",
        onSelect: () => {
          const current = localStorage.getItem("stress");
          const stressValue = current ? parseInt(current) : 0;
          localStorage.setItem("stress", JSON.stringify(stressValue - 1));
        },
      },
    ],
  },
  {
    id: "2_3_4",
    speaker: "Олег",
    message: "...",
    sound: soundCigarette,
    img: [img2_3_4],
    nextScene: "2_2",
    effects: ["lastScene"],
  },
  {
    id: "2_3_5",
    speaker: "Олег",
    message: "Фух, мразь какая, а не ветер, пойду обратно",
    img: [img2_3_5],
    nextScene: "2_2",
    effects: ["lastScene"],
  },
  {
    id: "2_4_1",
    speaker: "Олег",
    message:
      "Помнится, я дал себе слово навести порядок до конца недели. Пару месяцев назад. Этот беспорядок одновременно раздражает и вызывает чувство чего-то родного. Чтож, торжественно обещаю разобраться здесь до конца недели! Хоть что-то стабильно...",
    img: [img2_4_1],
    nextScene: "2_4_1*",
  },
  {
    id: "2_4_1*",
    speaker: "Олег",
    message:
      "Помнится, я дал себе слово навести порядок до конца недели. Пару месяцев назад. Этот беспорядок одновременно раздражает и вызывает чувство чего-то родного. Чтож, торжественно обещаю разобраться здесь до конца недели! Хоть что-то стабильно...",
    img: [img2_4_1],
    choices: [
      {
        label: "Адрес друга",
        nextScene: "2_4_2",
        onSelect: () => localStorage.setItem("checkFriendAdress", "true"),
      },
      {
        label: "Рисунок Первой",
        nextScene: "2_4_3",
        onSelect: () => {
          const current = localStorage.getItem("stress");
          const stressValue = current ? parseInt(current) : 0;
          localStorage.setItem("stress", JSON.stringify(stressValue + 1));
        },
      },
      {
        label: "Фото девушки",
        nextScene: "2_4_4",
      },
    ],
  },
  {
    id: "2_4_2",
    speaker: "Олег",
    message:
      "Мы дружим уже несколько лет, а я до сих пор не могу запомнить его адрес. хорошо, что я хотя бы свой адрес запомнить смог, иначе курьерам пришлось бы ориентироваться на мои голодные крики из окна",
    img: [img2_4_2],
    nonRevertable: true,
    nextScene: "2_4_5",
  },
  {
    id: "2_4_3",
    speaker: "Олег",
    message:
      "И приснится же такая жуть. и почему адреса друзей и важные даты я запомнить не в состоянии, зато эту картину мой мозг приговорил к пожизненному заключению в моей памяти. лучше б я так месячные отчеты по памяти рисовал, хоть заработал бы…",
    img: [img2_4_3],
    nonRevertable: true,
    nextScene: "2_4_5",
  },
  {
    id: "2_4_4",
    speaker: "Олег",
    message:
      "Единственная причина, по которой я ещё не впал в тотальную депрессию - это фото. Не помню, когда в последний раз влюблялся, Наверное ещё в школе. Жаль она даже внимание на меня не обратит. но и любоваться собой запретить не сможет, во всём на искать плюсы.",
    img: [img2_4_4],
    nonRevertable: true,
    nextScene: "2_4_4(1)",
  },
  {
    id: "2_4_4(1)",
    speaker: "Олег",
    message:
      "Ощущаю какое-то тепло от этого фото. Может, я когда-нибудь настолько заряжусь, что смогу заговорить с ней. Ведь чтобы написать ей одно сообщение мне понадобилось всего-то каких-то три месяца. Боже, какой я жалкий…",
    img: [img2_4_4],
    nextScene: "2_4_5",
  },
  {
    id: "2_4_5",
    speaker: "Олег",
    message: "Это… да ну! Не может быть, черт…",
    sound: soundPhone,
    nonRevertable: true,
    img: [img2_4_5],
    nextScene: "2_4_5*",
  },
  {
    id: "2_4_5*",
    speaker: "Олег",
    message: "Это… да ну! Не может быть, черт…",
    nonRevertable: true,
    img: [img2_4_5],
    choices: [
      {
        label: "Я совершенно не готов *сбросить вызов*",
        nextScene: "2_4_6",
        onSelect: () => {
          const current = localStorage.getItem("stress");
          const stressValue = current ? parseInt(current) : 0;
          localStorage.setItem("stress", JSON.stringify(stressValue + 1));
        },
      },
      {
        label: "Так, спокойно *успокоиться и принять вызов*",
        nextScene: "2_4_7",
      },
    ],
  },
  {
    id: "2_4_6",
    speaker: "SMS",
    message:
      "Привет! Ты писал про свидание. Что то ты пропал, это всё ещё актуально? Если да — напиши время и место. Только давай без исчезновений.",
    nonRevertable: true,
    sound: smsSound,
    img: [img2_4_6],
    nextScene: "2_4_8",
  },
  {
    id: "2_4_7",
    speaker: "Девушка",
    message:
      "Привет! Ты писал про свидание. Что то ты пропал, это всё ещё актуально? Если да — напиши время и место. Только давай без исчезновений.",
    nonRevertable: true,
    img: [img2_4_7],
    nextScene: "2_4_8(1)",
  },
  {
    id: "2_4_8",
    speaker: "Олег",
    message:
      "*Твою мать, разве я звал её на свидание? Я помню, что писал ей, но что я осмелился её сразу на свидание позвать. Когда я успел так в себя поверить? Без пары бутылок тут точно не обошлось. Это объясняет, почему я не помню, что писал*",
    img: [img2_4_6],
    nextScene: "2_4_9",
  },
  {
    id: "2_4_8(1)",
    speaker: "Олег",
    message:
      "*Твою мать, разве я звал её на свидание? Я помню, что писал ей, но что я осмелился её сразу на свидание позвать. Когда я успел так в себя поверить? Без пары бутылок тут точно не обошлось. Это объясняет, почему я не помню, что писал*",
    img: [img2_4_8],
    nextScene: "2_4_10",
  },
  {
    id: "2_4_9",
    speaker: "Олег",
    message: "Привет, да. конечно в силе! Дава-ай в “Полночи” в… в 21, идет?",
    sound: soundSendMessage,
    img: [img2_4_9],
    nextScene: "2_2",
    effects: ["lastScene"],
  },
  {
    id: "2_4_10",
    speaker: "Олег",
    message: "Привет, да. конечно в силе! Дава-ай в “Полночи” в… в 21, идет?",
    img: [img2_4_10],
    nextScene: "2_2",
    effects: ["lastScene"],
  },
  {
    id: "2_5_1",
    speaker: "Олег",
    message: "***",
    img: [img2_5_1],
    nonRevertable: true,
    nextScene: "2_5_2",
  },
  {
    id: "2_5_2",
    speaker: "Олег",
    message: "***",
    sound: soundCut,
    img: [img2_5_2],
    nextScene: "2_5_2*",
  },
  {
    id: "2_5_2*",
    speaker: "Олег",
    message: "***",
    img: [img2_5_2],
    choices: [
      {
        label: "Твою мать! Серьезно, в такой день...",
        nextScene: "2_5_3",
        onSelect: () => {
          const current = localStorage.getItem("stress");
          const stressValue = current ? parseInt(current) : 0;
          localStorage.setItem("stress", JSON.stringify(stressValue + 1));
        },
      },
      {
        label: "Подумаешь, царапина...",
        nextScene: "2_5_4",
      },
    ],
  },
  {
    id: "2_5_3",
    speaker: "Олег",
    message:
      "Твою мать! Серьезно, в такой день, когда девушка моей мечты впервые увидит меня? Сука!",
    sound: soundGlassBreak,
    img: [img2_5_3],
    nextScene: "2_5_6",
  },
  {
    id: "2_5_4",
    speaker: "Олег",
    message: "Подумаешь, царапина, надеюсь, она не заметит…",
    img: [img2_5_4],
    nextScene: "2_5_6",
  },
  {
    id: "2_5_6",
    speaker: "Олег",
    message: "***",
    img: [img2_5_5],
    nextScene: "2_5_7",
    effects: ["lastScene"],
  },
  {
    id: "2_5_7",
    speaker: "Олег",
    message: "***",
    effects: ["firstScene"],
    nonRevertable: true,
    img: [img2_5_7],
  },
];

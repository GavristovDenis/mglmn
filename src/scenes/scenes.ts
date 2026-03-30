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
import img3_1_3 from "../assets/3_1_3.png";
import img3_0_2 from "../assets/3_0_2.png";
import img3_2_1 from "../assets/3_2_1.png";
import img3_2_1_1 from "../assets/3_2_1_1.png";
import img3_2_1_2 from "../assets/3_2_1_2.png";
import img3_2_1_3 from "../assets/3_2_1_3.png";
import img3_3 from "../assets/3_3.png";
import img3_4 from "../assets/3_4.png";
import img3_5 from "../assets/3_5.png";
import img3_6 from "../assets/3_6.png";
import img3_8 from "../assets/3_8.png";
import img3_9 from "../assets/3_9.png";
import img3_9_1 from "../assets/3_9_1.png";
import img3_9_2 from "../assets/3_9_2.png";
import img3_10 from "../assets/3_10.png";
import img3_11_1 from "../assets/3_11_1.png";
import img3_11_2 from "../assets/3_11_2.png";
import img3_11_3 from "../assets/3_11_3.png";
import img3_12 from "../assets/3_12.png";
import img3_13_1 from "../assets/3_13_1.png";
import img3_14_1 from "../assets/3_14_1.png";
import img3_15_1 from "../assets/3_15_1.png";
import img3_13_2 from "../assets/3_13_2.png";
import img3_13_3 from "../assets/3_13_3.png";
import img3_13_4 from "../assets/3_13_4.png";
import img3_13_5 from "../assets/3_13_5.png";
import img3_14_2 from "../assets/3_14_2.png";
import img3_14_3 from "../assets/3_14_3.png";
import img3_15_2 from "../assets/3_15_2.png";
import img3_15_3 from "../assets/3_15_3.png";
import img3_15_4 from "../assets/3_15_4.png";
import img3_15_5 from "../assets/3_15_5.png";
import img3_15_6 from "../assets/3_15_6.png";
import img3_15_7 from "../assets/3_15_7.png";
import img3_15_8 from "../assets/3_15_8.png";
import img3_15_9 from "../assets/3_15_9.png";
import img3_15_9_2 from "../assets/3_15_9_2.png";
import img3_15_10 from "../assets/3_15_10.png";
import img3_15_11 from "../assets/3_15_11.png";
import img3_12_1 from "../assets/3_12_1.png";
import a1 from "../assets/а1.png";
// import img_3_13_6 from "../assets/3_13_6.png";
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
import soundShopEnter from "../assets/sounds/shopEnter.mp3";
import soundGrab from "../assets/sounds/Grab.mp3";
import soundHit from "../assets/sounds/hit.mp3";
import soundHitAlt from "../assets/sounds/hitAlt.mp3";
import soundFall from "../assets/sounds/fall.mp3";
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
        onSelect: () => {
          localStorage.setItem("hasCigarette", "true");
          const current = localStorage.getItem("stress");
          const stressValue = current ? parseInt(current) : 0;
          localStorage.setItem("stress", JSON.stringify(stressValue + 1));
        },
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
    choices: [
      {
        label: "Подготовиться к свиданию *в торговый центр*",
        nextScene: "3_1_1",
        condition: () => !isVisited("flowersVisit"),
        onSelect: () => localStorage.setItem("flowersVisit", "true"),
      },
      {
        label: "Спросить совет у друга *к Андрею*",
        nextScene: "3_2_1",
        condition: () => !isVisited("friendVisit"),
        onSelect: () => localStorage.setItem("friendVisit", "true"),
      },
    ],
  },
  {
    id: "3_1_1",
    speaker: "Олег",
    message:
      "Ненавижу концепцию цветов. Никогда не понимал, что девушки в них нашли. Но, как бы ни было банально, букетик роз - ключ к сердцу большинства дам.",
    img: [img2_5_7],
    nextScene: "3_1_1(1)",
  },
  {
    id: "3_1_1(1)",
    speaker: "Олег",
    message:
      "И потом стоит этот букетик и смотрит, как вы неловко стыдитесь друг друга, а ваши отношения угасают синхронно увяданию мёртвых цветов. Но, пожалуй, это я забежал сильно вперёд.",
    img: [img2_5_7],
    nextScene: "3_1_2",
    effect: ["lastScene"],
  },
  {
    id: "3_1_2",
    speaker: "Олег",
    message:
      "Магазин находится в старом и не слишком приятном ТЦ у входа. Запах цветов лишь слегка перебивает смрад мусорок со входа. А вид грязных ковров в проходе слишком контрастирует с разнообразием ярких цветов в вазах.",
    img: [img3_1_3],
    sound: soundShopEnter,
    nextScene: "3_1_2(1)",
  },
  {
    id: "3_1_2(1)",
    speaker: "Олег",
    message: "У кассы стояла молодая девушка и обрезала растения.",
    img: [img3_1_3],
    nextScene: "3_1_3",
  },
  {
    id: "3_1_3",
    speaker: "Олег",
    message: "Добрый день.  Можно пожалуйста…",
    img: [img3_1_3],
    nextScene: "3_1_3*",
  },
  {
    id: "3_1_3*",
    speaker: "Олег",
    message: "Добрый день.  Можно пожалуйста…",
    img: [img3_1_3],

    choices: [
      {
        label: "...букет из 21 красной розы.",
        nextScene: "3_1_3(1)",
      },
      {
        label: "...небольшой букетик желтых роз, штук 9, не больше",
        nextScene: "3_1_3(2)",
      },
    ],
  },
  {
    id: "3_1_3(1)",
    speaker: "Олег",
    message: "...букет из 21 красной розы.",
    effects: ["lastScene"],
    img: [img3_1_3],
    nextSceneFlag: {
      flag: "friendVisit",
      true: "ab0",
      false: "3_0_2",
      onSelect: () => localStorage.setItem("flowersVisit", "true"),
    },
  },
  {
    id: "3_1_3(2)",
    speaker: "Олег",
    effects: ["lastScene"],
    message: "...небольшой букетик желтых роз, штук 9, не больше",
    img: [img3_1_3],
    nextSceneFlag: {
      flag: "friendVisit",
      true: "ab0",
      false: "3_0_2",
      onSelect: () => localStorage.setItem("flowersVisit", "true"),
    },
  },
  {
    id: "3_0_2",
    speaker: "Олег",
    message: "***",
    img: [img3_0_2],
    nextScene: "3_0_2*",
    nonRevertable: true,
  },
  {
    id: "3_0_2*",
    speaker: "Олег",
    message: "***",
    img: [img3_0_2],
    choices: [
      {
        label: "Хватает же стыда...мерзость",
        nextScene: "3_0_2(2)",
      },
      {
        label: "Выглядят счастливыми...",
        nextScene: "3_0_2(1)",
      },
    ],
  },
  {
    id: "3_0_2(1)",
    speaker: "Олег",
    message:
      "Выглядят счастливыми. Возможно, и у меня сегодня получится стать счастливым. Хотя бы на один вечер.",
    img: [img3_0_2],
    effects: ["lastScene"],
    nextScene: "2_5_7",
    nonRevertable: true,
  },
  {
    id: "3_0_2(2)",
    speaker: "Олег",
    message: "Хватает же стыда...мерзость.",
    img: [img3_0_2],
    effects: ["lastScene"],
    nextScene: "2_5_7",
    nonRevertable: true,
  },
  {
    id: "3_2_1",
    speaker: "Олег",
    message: "***",
    img: [img3_2_1],
    nextSceneFlag: {
      flag: "checkFriendAdress",
      true: "3_2_1_4",
      false: "3_2_1_1",
    },
    nonRevertable: true,
  },
  {
    id: "3_2_1_1",
    speaker: "Олег",
    message: "Сука, какой у него подъезд? Как же бесит",
    img: [img3_2_1_1],
    nextScene: "3_2_1_1*",
  },
  {
    id: "3_2_1_1*",
    speaker: "Олег",
    message: "Сука, какой у него подъезд? Как же бесит",
    img: [img3_2_1_1],
    nextScene: "3_2_1_1*",
    choices: [
      {
        label: "Покурить",
        condition: () => isVisited("hasCigarette"),
        onSelect: () => {
          const current = localStorage.getItem("stress");
          const stressValue = current ? parseInt(current) : 0;
          localStorage.setItem("stress", JSON.stringify(stressValue - 1));
        },
        nextScene: "3_2_1_2",
      },
      {
        label: "Выпить в баре в соседнем доме",
        nextScene: "3_2_1_3",
        onSelect: () => {
          localStorage.setItem("wentToBar", "true");
          const current = localStorage.getItem("stress");
          const stressValue = current ? parseInt(current) : 0;
          localStorage.setItem("stress", JSON.stringify(stressValue + 1));
        },
      },
    ],
  },
  {
    id: "3_2_1_2",
    speaker: "Олег",
    sound: soundCigarette,
    message:
      "Ладно, жить можно. Почему-то в середине дня нервы начинают особенно шалить. видимо мозг замечает, что половина дня уже проёбана, а вторая уже не блещет перспективами.",
    img: [img3_2_1_2],
    nextScene: "3_2_1_2(1)",
    nonRevertable: true,
  },
  {
    id: "3_2_1_2(1)",
    speaker: "Олег",
    message:
      "Железная теория. Хотя, кто знает, может сегодня мне удастся её опровергнуть.",
    img: [img3_2_1_2],
    effects: ["lastScene"],
    nextScene: "3_3",
  },
  {
    id: "3_2_1_3",
    speaker: "Олег",
    message:
      "Помнится, тут недалеко был дешёвый бар. А мне как раз нужно срочно пообщаться с парой шотов на предмет раскрепощенного поведения с девушками.",
    img: [img3_2_1_3],
    effects: ["lastScene"],
    nonRevertable: true,
    nextScene: "3_3",
  },
  {
    id: "3_2_1_4",
    speaker: "Олег",
    message: "Хорошо, что я додумался посмотреть его адрес",
    img: [img3_2_1],
    effects: ["lastScene"],
    nonRevertable: true,
    nextScene: "3_3",
  },
  {
    id: "3_3",
    speaker: "Олег",
    message: "***",
    img: [img3_3],
    nextScene: "3_4",
  },
  {
    id: "3_4",
    speaker: "Андрей",
    message:
      "О, привет… ты какими судьбами? Я уходить собирался, немного не вовремя…",
    img: [img3_4],
    nextScene: "3_5",
  },
  {
    id: "3_5",
    speaker: "Олег",
    message:
      "Здарова. Извини, что без предупреждения… я… помнишь, галстук тебе одалживал, зеленый такой. тут у меня... наметилось спонтанное свидание... короче, очень нужен мой галстук, можешь мне его вернуть?",
    img: [img3_5],
    nextScene: "3_6",
  },
  {
    id: "3_6",
    speaker: "Андрей",
    message:
      "Свидание? Серьезно? То есть когда я тебя зову с подружками на дачу, ты *не в настроении знакомиться*, а тут проходит неделя и *наметилось спонтанное свидание*",
    img: [img3_6],
    nextScene: "3_7",
  },
  {
    id: "3_6(1)",
    speaker: "Андрей",
    message:
      "Ну артист... ладно, на дачу я ездил без твоего галстука, так что он валяется где-то дома. Вроде бы. сейчас поищу. зайдешь?",
    img: [img3_6],
    nextScene: "3_7",
  },
  {
    id: "3_7",
    speaker: "Олег",
    message:
      "Да, на минуту. только бы ты его не оставил у очередной подруги...",
    img: [img3_5],
    nextScene: "3_8",
  },
  {
    id: "3_8",
    speaker: "Олег",
    message: "***",
    img: [img3_8],
    nextScene: "3_9",
  },
  {
    id: "3_9",
    speaker: "Андрей",
    message:
      "И кто та прелестная девушка, которая согласилась целый вечер тебя терпеть?",
    img: [img3_9],
    nextScene: "3_9*",
  },
  {
    id: "3_9*",
    speaker: "Андрей",
    message:
      "И кто та прелестная девушка, которая согласилась целый вечер тебя терпеть?",
    img: [img3_9],
    choices: [
      {
        label: "Да обычная девушка",
        nextScene: "3_9(1)",
      },
      {
        label: "В этот раз всё иначе",
        nextScene: "3_9(2)",
      },
      {
        label: "Какое тебе вообще дело?",
        nextScene: "3_9(3)",
        onSelect: () => localStorage.setItem("friendFight", "true"),
      },
    ],
  },
  {
    id: "3_9(1)",
    speaker: "Олег",
    message:
      "Так говоришь, как будто у неё с тобой свидание. да обычная девушка. просто решил в кой то веки выбраться.",
    img: [img3_9],
    nextScene: "3_10",
  },
  {
    id: "3_9(2)",
    speaker: "Олег",
    message: "В этот раз всё иначе. Она не как остальные.",
    img: [img3_9],
    nextScene: "3_9_1",
  },
  {
    id: "3_9(3)",
    speaker: "Олег",
    message: "Какое тебе вообще дело?",
    img: [img3_9],
    nextScene: "3_9_2",
  },
  {
    id: "3_9_1",
    speaker: "Андрей",
    message:
      "Ох, если бы мне платили каждый раз, когда я слышу эту фразу... я бы переехал к морю, кадрить русалок. И не говори, что это глупая идея, в этот раз всё иначе...",
    img: [img3_9_1],
    nextScene: "3_9_2",
  },
  {
    id: "3_9_2",
    speaker: "Андрей",
    message: "***",
    img: [img3_9_2],
    nextScene: "3_10",
  },
  {
    id: "3_10",
    speaker: "Андрей",
    message:
      "Странный ты сегодня, конечно. ты вообще уверен, что тебе сейчас нужно это свидание?",
    img: [img3_10],
    nextScene: "3_10*",
  },
  {
    id: "3_10*",
    speaker: "Андрей",
    message:
      "Странный ты сегодня, конечно. ты вообще уверен, что тебе сейчас нужно это свидание?",
    img: [img3_10],
    nextScene: "3_10*",
    choices: [
      {
        label: "Если не попробую — буду жалеть",
        nextScene: "3_10(1)",
        onSelect: () => localStorage.setItem("positiveTalk", "true"),
      },
      {
        label: "Думаешь не справлюсь?",
        nextScene: "3_10(3)",
      },
      {
        label: "Что ты доебался?",
        nextScene: "3_10(2)",
        onSelect: () => localStorage.setItem("friendFight", "true"),
      },
    ],
  },
  {
    id: "3_10(1)",
    speaker: "Олег",
    message: "Нет. Но если не попробую — точно буду жалеть.",
    img: [img3_10],
    nextScene: "3_11_1",
  },
  {
    id: "3_10(2)",
    speaker: "Олег",
    message: "Что ты доебался? Я просто иду на свидание.",
    img: [img3_10],
    nextScene: "3_11_2",
  },
  {
    id: "3_10(3)",
    speaker: "Олег",
    message: "Думаешь не справлюсь? Чего и стоило ожидать от *лучшего* друга.",
    img: [img3_10],
    nextScene: "3_11_3",
  },
  {
    id: "3_11_1",
    speaker: "Андрей",
    message:
      "Удачи, Дон-Жуан.Только будь посдержаннее. Не настолько... Как сказать.. Не настолько *собой*. Ну ты понял",
    img: [img3_11_1],
    nextSceneFlag: {
      flag: "wentToBar",
      true: "3_12(1)",
      false: "3_12(2)",
    },
  },
  {
    id: "3_11_2",
    speaker: "Андрей",
    message:
      "Я просто помню, чем в  прошлый раз закончилось. Это, конечно, было давно, но всё же. Так что остынь, окей?",
    img: [img3_11_2],
    nextSceneFlag: {
      flag: "wentToBar",
      true: "3_12(1)",
      false: "3_12(2)",
    },
  },
  {
    id: "3_11_3",
    speaker: "Андрей",
    message: "Думаю, ты слишком быстро заводишься. Остынь",
    img: [img3_11_3],
    nextSceneFlag: {
      flag: "wentToBar",
      true: "3_12(1)",
      false: "3_12(2)",
    },
  },
  {
    id: "3_12(1)",
    speaker: "Андрей",
    message: "Ты что, опять пил?",
    img: [img3_12],
    nextScene: "3_12(1)*",
  },
  {
    id: "3_12(2)",
    speaker: "Андрей",
    message:
      "Ты сегодня вообще спал? выглядишь, как будто тебя со дна океана достали. Все в порядке вообще?",
    img: [img3_12],
    nextSceneFlag: {
      flag: "friendFight",
      true: "3_15_1",
      false: "3_12_1",
    },
  },
  {
    id: "3_12(1)*",
    speaker: "Андрей",
    message: "Ты что, опять пил?",
    img: [img3_12],
    choices: [
      {
        label: "Просто выпил для храбрости, расслабься",
        nextScene: "3_13_1",
      },
      {
        label: "Да какая разница?!",
        nextScene: "3_14_1",
      },
      {
        label: "Ты мне нотации читать будешь?",
        nextScene: "3_15_1",
      },
    ],
  },
  {
    id: "3_13_1",
    speaker: "Олег",
    message: "Просто выпил для храбрости, расслабься",
    img: [img3_13_1],
    nextScene: "3_13_2",
  },
  {
    id: "3_14_1",
    speaker: "Олег",
    message: "Да какая разница?!",
    img: [img3_14_1],
    nextScene: "3_14_2",
  },
  {
    id: "3_15_1",
    speaker: "Олег",
    message: "Ты мне нотации читать будешь?",
    img: [img3_15_1],
    nextScene: "3_15_2",
  },
  {
    id: "3_13_2",
    speaker: "Андрей",
    message: "Ладно. Просто не накосячь.",
    img: [img3_13_2],
    nextScene: "3_13_3",
  },
  {
    id: "3_13_3",
    speaker: "Андрей",
    message: "Удачи тебе на свидании. Волнуешься?",
    img: [img3_13_3],
    nextScene: "3_13_4",
  },
  {
    id: "3_13_4",
    speaker: "Олег",
    message: "Спасибо, вроде… нет, все в порядке.",
    img: [img3_13_4],
    nextScene: "3_13_5",
  },
  {
    id: "3_13_5",
    speaker: "Андрей",
    message:
      "Ты не злись, но меня ты фразой всё в порядке не очаруешь. Вижу же, что нервничаешь. но ты не парься, всё будет окей. а потом расскажешь как прошло, договорились?",
    img: [img3_13_5],
    nextScene: "3_13_6",
  },
  {
    id: "3_13_6",
    speaker: "Олег",
    message: "***",
    effects: ["lastScene"],
    img: [img3_13_5],
    nextSceneFlag: {
      flag: "flowersVisit",
      true: "ab0",
      false: "3_0_2",
    },
  },
  {
    id: "3_14_2",
    speaker: "Андрей",
    message: "Такая, что ты в прошлый раз разбил себе руку об дверь.",
    img: [img3_14_2],
    nextScene: "3_14_3",
  },
  {
    id: "3_14_3",
    speaker: "Андрей",
    message:
      "Ладно, делай что хочешь. нравится себе мозги ебать, на здоровье. после пообщаемся.",
    img: [img3_14_3],
    nextSceneFlag: {
      flag: "friendFight",
      true: "3_15_5",
      false: "3_13_6",
    },
  },
  {
    id: "3_14_2",
    speaker: "Андрей",
    message: "Такая, что ты в прошлый раз разбил себе руку об дверь.",
    img: [img3_14_2],
    nextScene: "3_14_3",
  },
  {
    id: "3_15_2",
    speaker: "Андрей",
    message: "Я просто не хочу, чтобы ты опять сорвался…",
    img: [img3_15_2],
    nextSceneFlag: {
      flag: "positiveTalk",
      true: "3_13_2",
      false: "3_15_3",
    },
  },
  {
    id: "3_15_3",
    speaker: "Олег",
    message: "Что блять значит сорваться?!",
    img: [img3_15_3],
    nextScene: "3_15_4",
  },
  {
    id: "3_15_4",
    speaker: "Андрей",
    message: "Просто не хочу чтобы ты снова все испортил.",
    img: [img3_15_4],
    nextScene: "3_15_5",
  },
  {
    id: "3_15_5",
    speaker: "Олег",
    message:
      "Ахуенный друг. Мог бы и поддержать, но нет. *снова все испортил*. Пиздец поддержал",
    img: [img3_15_5],
    nextScene: "3_15_6",
  },
  {
    id: "3_15_6",
    speaker: "Олег",
    message:
      "Не будь я твоим другом, не стал бы твои закидоны терпеть, и просто в морду бы дал, придурок. Я просто хочу помочь.",
    img: [img3_15_6],
    nextScene: "3_15_7",
  },
  {
    id: "3_15_7",
    speaker: "Олег",
    message:
      "Помочь? Ты?! Ты ни с одной девушкой дольше недели не встречаешься, все бегут от тебя просто. ты можешь помочь разве что всё испортить!",
    img: [img3_15_7],
    nextScene: "3_15_8",
  },
  {
    id: "3_15_8",
    speaker: "Андрей",
    message: "***",
    img: [img3_15_8],
    sound: soundGrab,
    nextScene: "3_15_9",
  },
  {
    id: "3_15_9",
    speaker: "Андрей",
    message: "***",
    img: [img3_15_9],
    sound: soundHit,
    nextScene: "3_15_9(1)",
  },
  {
    id: "3_15_9(1)",
    speaker: "Олег",
    message: "***",
    img: [img3_15_9_2],
    sound: soundHitAlt,
    nextScene: "3_15_10",
  },
  {
    id: "3_15_10",
    speaker: "Олег",
    message: "***",
    img: [img3_15_10],
    sound: soundFall,
    nextScene: "3_15_11",
  },
  {
    id: "3_15_11",
    speaker: "Андрей",
    message: "Пошёл нахуй отсюда, гринч ебучий! И свой сраный галстук забери!",
    img: [img3_15_11],
    nextScene: "3_15_11*",
  },
  {
    id: "3_15_11*",
    speaker: "Андрей",
    message: "Пошёл нахуй отсюда, гринч ебучий! И свой сраный галстук забери!",
    img: [img3_15_11],
    choices: [
      {
        label: "Послать напоследок",
        nextScene: "3_15_11(1)",
        onSelect: () => {
          const current = localStorage.getItem("stress");
          const stressValue = current ? parseInt(current) : 0;
          localStorage.setItem("stress", JSON.stringify(stressValue + 1));
        },
      },
      {
        label: "Просто уйти",
        nextScene: "3_15_11(2)",
        onSelect: () => {
          const current = localStorage.getItem("stress");
          const stressValue = current ? parseInt(current) : 0;
          localStorage.setItem("stress", JSON.stringify(stressValue + 1));
        },
      },
    ],
  },
  {
    id: "3_15_11(1)",
    speaker: "Олег",
    message: "Да пошёл ты!",
    img: [img3_15_11],
    effects: ["lastScene"],
    nextSceneFlag: {
      flag: "flowersVisit",
      true: "ab0",
      false: "3_0_2",
    },
  },
  {
    id: "3_15_11(2)",
    speaker: "Олег",
    message: "***",
    effects: ["lastScene"],
    img: [img3_15_11],
    nextSceneFlag: {
      flag: "flowersVisit",
      true: "ab0",
      false: "3_0_2",
    },
  },
  {
    id: "3_12_1",
    speaker: "Олег",
    message: "Нуу...",
    img: [img3_12_1],
    nextScene: "3_13_2",
  },
  {
    id: "ab0",
    speaker: "Олег",
    message: "Привет! Давно стоишь?",
    effects: ["firstScene"],
    img: [a1],
    nextScene: "ab0",
  },
];

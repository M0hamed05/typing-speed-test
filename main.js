//Background Switcher
let imageIndex = 1;
let leftButton = document.querySelector(".left-button");
let rightButton = document.querySelector(".right-button");

function updateBackground() {
  if (imageIndex === 6) {
    document.body.style.backgroundImage = `url('imgs/6.jpg')`;
  } else {
    document.body.style.backgroundImage = `url('imgs/${imageIndex}.gif')`;
  }
}

leftButton.addEventListener("click", () => {
  imageIndex--;
  if (imageIndex < 1) {
    imageIndex = 6;
  }
  updateBackground();
});

rightButton.addEventListener("click", () => {
  imageIndex++;
  if (imageIndex > 6) {
    imageIndex = 1;
  }
  updateBackground();
});

const languageRadioButtons = document.querySelectorAll(
  '.radio-buttons-language-box label input[type="radio"]',
);
const arRadio = document.querySelector(".ar-radio");
const enRadio = document.querySelector(".en-radio");

let language = "en";

languageRadioButtons.forEach((radio) => {
  radio.addEventListener("change", () => {
    language = enRadio.checked ? "en" : "ar";
  });
});

const customRadioButtons = document.querySelectorAll(
  '.radio-buttons-level-box label input[type="radio"]',
);

//
//level
//
const easyRadio = document.querySelector(".easy-radio");
const mediumRadio = document.querySelector(".medium-radio");
const hardRadio = document.querySelector(".hard-radio");
const customRadioButton = document.querySelector(".radio-custom");
const customText = document.querySelector(".custom-sentence");

let level = "easy";

customRadioButtons.forEach((radio) => {
  radio.addEventListener("change", () => {
    customText.style.display = "none";

    if (easyRadio && easyRadio.checked) {
      level = "easy";
    } else if (mediumRadio && mediumRadio.checked) {
      level = "medium";
    } else if (hardRadio && hardRadio.checked) {
      level = "hard";
    } else if (customRadioButton && customRadioButton.checked) {
      level = "custom";
      customText.style.display = "block";
      customText.focus();
    }
  });
});

let levelPcRadioButtons = document.querySelectorAll(
  `.radio-buttons-level-pc-box label input[type="radio"]`,
);
let easyPCRadio = document.querySelector(".easy-pc-radio");
let mediumPCRadio = document.querySelector(".medium-pc-radio");
let hardPCRadio = document.querySelector(".hard-pc-radio");
let offPCRadio = document.querySelector(".off-pc");
let levelPC = "off";

levelPcRadioButtons.forEach((radio) => {
  radio.addEventListener("change", () => {
    if (easyPCRadio && easyPCRadio.checked) {
      levelPC = "easy";
    } else if (mediumPCRadio && mediumPCRadio.checked) {
      levelPC = "medium";
    } else if (hardPCRadio && hardPCRadio.checked) {
      levelPC = "hard";
    } else if (offPCRadio && offPCRadio.checked) {
      levelPC = "off";
    }
  });
});

//
//Sentences
//
const Sentences = {
  ar: {
    easy: [
      "كلما أدبني الدهـر أراني نقص عقلـي وإذا ما ازددت علماً زادني علماً بجهلي",
      "و ما نيل المطالب بالتمني ولكن تؤخذ الدنيا غِلابا",
      "العلم زين فكن للعلم مكتسباً وكن له طالبًا ما عشت مقتبسا",
      "العلم يجدي ويبقى للفتى أبدا والمال يفنى وإن أجدى إلى حين",
      "الجو جميل اليوم والسمـاء صافية",
    ],
    medium: [
      "إن الاستمرار في التعلم وتطوير الذات بشكل يومي يساعد في الوصول إلى أهدافك الشائكة في وقت قياسي وبدون إهدار للجهد",
      "تنظيم الوقت وتحديد الأولويات اليومية يساعدك بشكل كبير على إنجاز كافة المهام الصعبة وتفادي الشعور بالضغط النفسي والتوتر المتواصل",
      "مساعدة الآخرين والاهتمام بالعمل الجماعي يخلق بيئة عمل مريحة ومحفزة للغاية ويزيد من الإنتاجية العامة للفريق بشكل ملحوظ ومستمر",
      "القراءة اليومية المنتظمة تساهم في توسيع آفاق الفكر وتطوير مهارات التعبير وتجعل الشخص أكثر قدرة على فهم الأمور المعقدة وحلها بسهولة",
    ],
    hard: [
      "إن المحاولة المستمرة للتغلب على العقبات اليومية والإصرار على مواصلة السعي رغم وجود الصعوبات والتحديات المفاجئة هو الفارق الحقيقي والأساسي بين الشخص الناجح وغيره في مختلف مجالات الحياة والعمل",
      "التركيز على تطوير المهارات الشخصية والاهتمام التام بكافة التفاصيل الدقيقة يساهم بشكل مباشر في إخراج نتائج ممتازة ومتقنة ويضمن لك التميز والنجاح الدائم في كافّة مشاريعك على المدى الطويل",
      "الحفاظ على التركيز الكامل أثناء أداء المهام والابتعاد عن كل مصدر من مصادر التشتت يوفر عليك الكثير من الوقت والجهد الثمين ويضمن لك الوصول إلى النتائج المطلوبة بأعلى جودة وكفاءة ممكنة",
    ],
  },
  en: {
    easy: [
      "Practice makes perfect in every skill",
      "Be the change that you wish to see in the world",
      "Fresh apples taste really good today",
      "It always seems impossible until it is done",
      "Reading good books helps you think better and learn fast made by ai",
    ],
    medium: [
      "I am enough of an artist to draw freely upon my imagination. Imagination is more important than knowledge. Knowledge is limited. Imagination encircles the world.",
      "If you only do what you can do, you will never be more than who you are.",
      "Over 1,500 developer participants joined the online global coding contest to build innovative tools within 48 hours.",
      "The full project development timeline spans across 6 months of hard work, continuous testing, and weekly team sprints.",
    ],
    hard: [
      "The new software update v2.0 was officially released on March 15th with 20+ features.",
      "System memory allocated: 16GB DDR4 RAM @ 3200MHz [Status: OK - No bottlenecks detected].",
      "Flight BA-492 will depart from terminal 3 at gate 12 at exactly 09:45 AM today.",
    ],
  },
};

function getRandomNum(min, max) {
  return Math.floor(Math.random() * (max - min) + min);
}

function GetSentence() {
  //   let testSentence = "";

  //   if (level === "custom") {
  //     if (customText.value && customText.value.trim() !== "") {
  //       testSentence =
  //         Sentences.en.medium[getRandomNum(0, Sentences.en.medium.length - 1)];
  //     } else {
  //       testSentence = customText.value;
  //     }
  //   } else if (language === "en") {
  //     if (level === "easy") {
  //       testSentence =
  //         Sentences.en.easy[getRandomNum(0, Sentences.en.easy.length - 1)];
  //     } else if (level === "medium") {
  //       testSentence =
  //         Sentences.en.medium[getRandomNum(0, Sentences.en.medium.length - 1)];
  //     } else if (level === "hard") {
  //       testSentence =
  //         Sentences.en.medium[getRandomNum(0, Sentences.en.medium.length - 1)];
  //     }
  //   } else if (language === "ar") {
  //     if (level === "easy") {
  //       testSentence =
  //         Sentences.ar.easy[getRandomNum(0, Sentences.ar.easy.length - 1)];
  //     } else if (level === "medium") {
  //       testSentence =
  //         Sentences.ar.medium[getRandomNum(0, Sentences.ar.medium.length - 1)];
  //     } else if (level === "hard") {
  //       testSentence =
  //         Sentences.ar.medium[getRandomNum(0, Sentences.ar.medium.length - 1)];
  //     }
  //   } else {
  //     testSentence =
  //       Sentences.en.medium[getRandomNum(0, Sentences.en.medium.length - 1)];
  //   }
  //   return testSentence;

  if (language === "ar") {
    document.querySelector("#fixed-placeholder").style.direction = "rtl";
    document.querySelector("#fixed-placeholder2").style.direction = "rtl";
  } else {
    document.querySelector("#fixed-placeholder").style.direction = "ltr";
    document.querySelector("#fixed-placeholder2").style.direction = "ltr";
  }

  if (level === "custom") {
    const userText = customText.value ? customText.value.trim() : "";
    return userText !== ""
      ? userText
      : Sentences.en.medium[getRandomNum(0, Sentences.en.medium.length - 1)];
  }
  const targetArray = Sentences[language]?.[level];

  if (targetArray && targetArray.length > 0) {
    return targetArray[getRandomNum(0, targetArray.length - 1)];
  }

  return Sentences.en.medium[getRandomNum(0, Sentences.en.medium.length - 1)];
}

let placeholderText = document.querySelector("#fixed-placeholder");
let typedText = document.querySelector("textarea.text-layer");
let testContainer = document.querySelector(".container-3");
let buttonsContainer = document.querySelector(".container-2");
let sentence = "";

function ApplySentence() {
  // ApplyPc(); shouldn't be here
  testContainer.style.display = "block";
  buttonsContainer.style.display = "none";

  sentence = GetSentence();
  customText.value = ""; //most problems i face here is logic and order and naming

  placeholderText.innerHTML = "";
  // typedText.textContent = "";//Access it by value not this
  typedText.value = "";
  for (let i = 0; i < sentence.length; i++) {
    setTimeout(() => {
      if (i === 0) {
        let letter = document.createElement("span");
        placeholderText.appendChild(letter);
        letter.className = "letter";
        letter.textContent = sentence[i];
        letter.style.borderBottom = "2px solid gray";
      } else {
        let letter = document.createElement("span");
        placeholderText.appendChild(letter);
        letter.className = "letter";
        letter.textContent = sentence[i];
      }
    }, 50);
  }

  typedText.focus();
  // console.log(sentence);
  //pc is working first also the sentence is not loading yet!
  ApplyPc();
}

let startButton = document.querySelector(".start-button");
startButton.addEventListener("click", ApplySentence);

let timer = 0;
let timerInterval = null; //to save the interval on it and allow to delete so not have many intervals
let speed = 0;
let accuracy = 0;
let timerSpan = document.querySelector(".timer");
let speedSpan = document.querySelector(".speed");
let accuracySpan = document.querySelector(".accuracy");
let backSpan = document.querySelector(".back-button");
let restartSpan = document.querySelector(".restart-button");

function StopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}
function CalculateSpeed() {
  if (timer === 0) {
    speedSpan.textContent = "0";
    return;
  }
  const correctLettersCount =
    document.querySelectorAll(".letter.correct").length;

  const timeInMinutes = timer / 60;

  speed = Math.round(correctLettersCount / 5 / timeInMinutes);

  speedSpan.textContent = `${!isNaN(speed) ? speed : "0"}`;
}
function CalculateAccuracy() {
  const totalLetters = document.querySelectorAll(
    ".letter.correct, .letter.false",
  ).length;

  if (totalLetters === 0) {
    accuracySpan.textContent = "100";
    return;
  }
  const correctLettersCount =
    document.querySelectorAll(".letter.correct").length;

  accuracy = Math.round((correctLettersCount / totalLetters) * 100);

  accuracySpan.textContent = `${accuracy}`;
}
function UpdateStatus() {
  CalculateSpeed();
  CalculateAccuracy();
}
function ClearStatus() {
  timer = 0;
  timerSpan.textContent = "0";
  speed = 0;
  accuracy = 0;
  accuracySpan.textContent = "100";
  speedSpan.textContent = "0";
  StopTimer();
  typedText.disabled = false;
  typedTextPC.disabled = false;
  PlayerFinished = false;
}
function startTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
  }
  timer = 0;
  timerSpan.textContent = "0";

  timerInterval = setInterval(() => {
    timer++;
    timerSpan.textContent = `${timer}`;
    UpdateStatus();
  }, 1000);
}

function backToMenu() {
  ClearStatus();
  testContainer.style.display = "none";
  ClearStatusPC();
  fristTime = true;
  pcTestContainer.style.display = "none";
  buttonsContainer.style.display = "block";
  if (levelPC && levelPC !== "off") {
    winnerPlayer.style.display = "none";
    winnerPC.style.display = "none";
  } else {
    resultSpan.style.display = "none";
  }
}
backSpan.addEventListener("click", backToMenu);
restartSpan.addEventListener("click", () => {
  ClearStatus();
  typedText.value = "";
  fristTime = true;
  ApplySentence();
  ClearStatusPC();
  if (levelPC && levelPC !== "off") {
    winnerPlayer.style.display = "none";
    winnerPC.style.display = "none";
  } else {
    resultSpan.style.display = "none";
  }
});

//
//Session Test
//
//keydown to check the element before adding, better than input in this case
function handleBackspace() {
  const currentIndex = typedText.value.length;
  if (currentIndex === 0) {
    return;
  }
  let placeholderLetter =
    document.getElementsByClassName("letter")[currentIndex - 1];
  if (sentence[currentIndex - 1] === " ") {
    placeholderLetter.style.backgroundColor = "transparent";
    placeholderLetter.style.opacity = "1";
    document.getElementsByClassName("letter")[currentIndex].style.borderBottom =
      "none";
    placeholderLetter.style.borderBottom = "2px solid gray";
  } else {
    placeholderLetter.style.color = "gray";
    document.getElementsByClassName("letter")[currentIndex].style.borderBottom =
      "none";
    placeholderLetter.style.borderBottom = "2px solid gray";
  }
  UpdateStatus();
}

let fristTime = true;
let PlayerFinished = false;
let resultSpan = document.querySelector(".result");
const keySound = new Audio("audio/keypress.mp3");

function ApplyEffects(e) {
  if (fristTime) {
    startTimer();
    fristTime = false;
    StartPc();
  }
  const currentIndex = typedText.value.length;

  let typedChar = e.key;
  let placeholderLetter =
    document.getElementsByClassName("letter")[currentIndex];
  placeholderLetter.style.borderBottom = "none";

  if (currentIndex != sentence.length - 1) {
    document.getElementsByClassName("letter")[
      currentIndex + 1
    ].style.borderBottom = "2px solid gray";
  } else {
    fristTime = true;
    StopTimer();
    typedText.disabled = true;
    PlayerFinished = true;
    if (levelPC && levelPC !== "off") {
      checkWinner();
    } else {
      resultSpan.style.display = "flex";
    }
  }

  if (typedChar !== sentence[currentIndex]) {
    e.preventDefault();
    typedText.value += " ";
    if (sentence[currentIndex] === " ") {
      placeholderLetter.style.backgroundColor = "darkred";
      placeholderLetter.style.borderRadius = "0.2rem";
      placeholderLetter.style.opacity = "0.6";
    } else {
      placeholderLetter.style.color = "darkred";
    }
    placeholderLetter.classList.add("false");
  } else {
    placeholderLetter.style.color = "var(--mainGreenColor)";
    placeholderLetter.classList.add("correct"); //best practice, than className = ...
  }
  if (!SoundDisabled) {
    keySound.volume = 0.2;
    keySound.currentTime = 0;
    keySound.play().catch(() => {});
  }
  UpdateStatus();
} //remove the usual appear case just edit the placeholder

typedText.addEventListener("keydown", (e) => {
  if (e.key === "Backspace") {
    if (e.ctrlKey) {
      e.preventDefault();
    }
    handleBackspace();
  }
  if (e.key.length > 1) {
    return; //to allow enter and backspace
  }
  ApplyEffects(e);
});

let pcTestContainer = document.querySelector(".container-3-pc");
let placeholderTextPC = document.querySelector("#fixed-placeholder2");
let typedTextPC = document.querySelectorAll("textarea.text-layer")[1];

function ApplySentencePC() {
  placeholderTextPC.innerHTML = "";
  typedTextPC.value = "";
  for (let i = 0; i < sentence.length; i++) {
    setTimeout(() => {
      if (i === 0) {
        let letter = document.createElement("span");
        placeholderTextPC.appendChild(letter);
        letter.className = "letter-pc";
        letter.textContent = sentence[i];
        letter.style.borderBottom = "2px solid blue";
      } else {
        let letter = document.createElement("span");
        placeholderTextPC.appendChild(letter);
        letter.className = "letter-pc";
        letter.textContent = sentence[i];
      }
    }, 50);
  }
}

let pcWPM = 0;
function ApplyPc() {
  if (!ShowDisablePC()) return;
  ApplySentencePC();
}
function ShowDisablePC() {
  if (levelPC === "off") {
    pcTestContainer.style.display = "none";
    return false;
  }
  if (levelPC === "easy") {
    pcTestContainer.style.display = "block";
  } else if (levelPC === "medium") {
    pcTestContainer.style.display = "block";
  } else if (levelPC === "hard") {
    pcTestContainer.style.display = "block";
  } else {
    pcTestContainer.style.display = "none";
    return false;
  }
  return true;
}

function getsmartDelay() {
  let baseWPM = 30; // Easy
  if (levelPC === "medium") baseWPM = 45;
  if (levelPC === "hard") baseWPM = 65;

  // تسريع الـ PC إذا كانت الجملة طويلة (أكثر من 50 أو 80 حرف)
  const sentenceLength = sentence.length;
  if (sentenceLength > 80) {
    baseWPM += 15;
  } else if (sentenceLength > 50) {
    baseWPM += 8;
  }

  // إضافة تذبذب عشوائي بسيط في السرعة لكل حرف +/- 5%
  const randomVariation = Math.random() * 0.1 - 0.05;
  const finalWPM = baseWPM * (1 + randomVariation);

  return Math.round(60000 / (finalWPM * 5));
}

function getSentencePc() {
  const sentenceLength = sentence.length;
  if (sentenceLength < 25 || levelPC === "off") {
    return sentence;
  }

  let errorRate = 0;
  if (levelPC === "easy") errorRate = 0.1;
  else if (levelPC === "medium") errorRate = 0.04;
  else if (levelPC === "hard") errorRate = 0.01;

  if (sentenceLength <= 50) {
    errorRate /= 2;
  }

  let pcSentenceResult = "";
  const randomChars = "abcdefghijklmnopqrstuvwxyz";

  for (let i = 0; i < sentenceLength; i++) {
    const originalChar = sentence[i];
    const makeError = Math.random() < errorRate;

    if (makeError && originalChar !== " ") {
      let wrongChar =
        randomChars[Math.floor(Math.random() * randomChars.length)];
      if (wrongChar === originalChar) wrongChar = "x";

      pcSentenceResult += wrongChar;
    } else {
      pcSentenceResult += originalChar;
    }
  }
  // console.log(pcSentenceResult);
  return pcSentenceResult;
}

let timerPC = 0;
let timerIntervalPC = null; //to save the interval on it and allow to delete so not have many intervals
let pcLoopInterval = null;
let speedPC = 0;
let accuracyPC = 0;
let timerSpanPC = document.querySelector(".timer-pc");
let speedSpanPC = document.querySelector(".speed-pc");
let accuracySpanPC = document.querySelector(".accuracy-pc");
let winnerSpan = document.querySelector(".winner");

function StopTimerPC() {
  clearInterval(timerIntervalPC);
  timerIntervalPC = null;
  if (pcLoopInterval) {
    clearInterval(pcLoopInterval);
    pcLoopInterval = null;
  }
}
function CalculateSpeedPC() {
  if (timerPC === 0) {
    speedSpanPC.textContent = "0";
    return;
  }
  const correctLettersCount =
    document.querySelectorAll(".letter-pc.correct").length;

  const timeInMinutes = timerPC / 60;

  speedPC = Math.round(correctLettersCount / 5 / timeInMinutes);

  speedSpanPC.textContent = `${!isNaN(speedPC) ? speedPC : "0"}`;
}
function CalculateAccuracyPC() {
  const totalLetters = document.querySelectorAll(
    ".letter-pc.correct, .letter-pc.false",
  ).length;

  if (totalLetters === 0) {
    accuracySpanPC.textContent = "100";
    return;
  }
  const correctLettersCount =
    document.querySelectorAll(".letter-pc.correct").length;

  accuracyPC = Math.round((correctLettersCount / totalLetters) * 100);

  accuracySpanPC.textContent = `${accuracyPC}`;
}
function UpdateStatusPC() {
  CalculateSpeedPC();
  CalculateAccuracyPC();
}
function ClearStatusPC() {
  timerPC = 0;
  timerSpanPC.textContent = "0";
  speedPC = 0;
  accuracyPC = 0;
  accuracySpanPC.textContent = "100";
  speedSpanPC.textContent = "0";
  StopTimerPC();
  PcFinished = false;
}
function startTimerPC() {
  if (timerIntervalPC) {
    clearInterval(timerIntervalPC);
  }
  timerPC = 0;
  timerSpanPC.textContent = "0";

  timerIntervalPC = setInterval(() => {
    timerPC++;
    timerSpanPC.textContent = `${timerPC}`;
    UpdateStatusPC();
  }, 1000);
}

let PcFinished = false;
function ApplyEffectsPC(letter, index) {
  let placeholderLetterPC = document.getElementsByClassName("letter-pc")[index];
  placeholderLetterPC.style.borderBottom = "none";

  if (index != sentence.length - 1) {
    document.getElementsByClassName("letter-pc")[index + 1].style.borderBottom =
      "2px solid blue";
  } else {
    StopTimerPC();
    typedTextPC.disabled = true;
    PcFinished = true;
    checkWinner();
  }

  if (letter !== sentence[index]) {
    typedTextPC.value += " ";
    if (sentence[index] === " ") {
      placeholderLetterPC.style.backgroundColor = "darkred";
      placeholderLetterPC.style.borderRadius = "0.2rem";
      placeholderLetterPC.style.opacity = "0.6";
    } else {
      placeholderLetterPC.style.color = "darkred";
    }
    placeholderLetterPC.classList.add("false");
  } else {
    placeholderLetterPC.style.color = "var(--mainGreenColor)";
    placeholderLetterPC.classList.add("correct"); //best practice
  }
  UpdateStatusPC();
}

function StartPc() {
  if (levelPC === "off" || !placeholderTextPC) return;
  ClearStatusPC();
  startTimerPC();
  delay = getsmartDelay();
  pcSentence = getSentencePc();

  let i = 0;
  //note that the timerIntervalPc is called twice
  pcLoopInterval = setInterval(() => {
    ApplyEffectsPC(pcSentence[i], i);
    i++;
    UpdateStatusPC();
  }, delay);
}

let winnerPlayer = document.querySelectorAll(".winner")[0];
let winnerPC = document.querySelectorAll(".winner")[1];
function checkWinner() {
  if (PcFinished && PlayerFinished) {
    const playerScore = accuracy * 0.3 + speed * 0.7;
    const pcScore = accuracyPC * 0.3 + speedPC * 0.7;
    if (playerScore > pcScore) {
      winnerPlayer.style.display = "flex";
    } else if (playerScore < pcScore) {
      winnerPC.style.display = "flex";
    } else {
      winnerPlayer.style.display = "flex";
      winnerPC.style.display = "flex";
    }
  }
}

let soundButton = document.querySelector(".sound-control");
let volumeImage = document.querySelector(".volume-image");

let SoundDisabled = true;

soundButton.addEventListener("click", () => {
  if (SoundDisabled) {
    SoundDisabled = false;
    volumeImage.src = "imgs/volume-mute.svg";
    volumeImage.alt = "disable sound";
  } else {
    SoundDisabled = true;
    volumeImage.src = "imgs/volume-up.svg";
    volumeImage.alt = "enable sound";
  }
});

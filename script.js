"use strict";

const LETTER_PARAGRAPHS = [
  "Appi, apni amar theke boro holeo apnar shathe kotha bolle kokhono distance feel hoy na. Apni onek dure thaken, kintu shotti bolte moner dik theke apni onek kache.",
  "Apni jemon pretty, apnar mon-tao thik temoni sundor. Apnar humble behavior, kind heart ar inspiring character amake shotti onek inspire kore. Apnar moto manush khub kom dekha jay, jara nijer kotha ar babohar diye onno manushke bhalo feel korate pare.",
  "Allah apnar jibone onek shukh, shanti, susthota ar success dik. Apnar prottekta shopno puron hok, ar apnar hashi-ta jeno shobshomoy emoni sundor thake.",
  "Dure thakleo apnake onek miss kori, Appi. In Sha Allah, ekdin obosshoi dekha hobe. Tokhon birthday treat-ta due thakbe kintu! 😌",
  "Abaro, Happy Birthday, Zehrish Appi. Onek onek bhalobasha ar doa roilo apnar jonno. 🤍"
];

const introScreen = document.getElementById("introScreen");
const letterScreen = document.getElementById("letterScreen");
const cakeScreen = document.getElementById("cakeScreen");
const openGiftButton = document.getElementById("openGiftButton");
const openEnvelopeButton = document.getElementById("openEnvelopeButton");
const envelopeCaption = document.getElementById("envelopeCaption");
const letterCard = document.getElementById("letterCard");
const letterBody = document.getElementById("letterBody");
const showFullLetterButton = document.getElementById("showFullLetterButton");
const letterSignoff = document.getElementById("letterSignoff");
const nextSurpriseWrap = document.getElementById("nextSurpriseWrap");
const goToCakeButton = document.getElementById("goToCakeButton");
const makeWishButton = document.getElementById("makeWishButton");
const cakeScene = document.getElementById("cakeScene");
const candleInstruction = document.getElementById("candleInstruction");
const finalWish = document.getElementById("finalWish");
const musicWidget = document.getElementById("musicWidget");
const birthdayAudio = document.getElementById("birthdayAudio");
const musicToggle = document.getElementById("musicToggle");
const musicStatus = document.getElementById("musicStatus");
const musicProgress = document.getElementById("musicProgress");
const confettiLayer = document.getElementById("confettiLayer");

let typingTimer = null;
let typingComplete = false;
let musicStarted = false;
let hasBlownCandles = false;

function showScreen(screenToShow) {
  [introScreen, letterScreen, cakeScreen].forEach((screen) => {
    const active = screen === screenToShow;
    screen.hidden = !active;
    screen.classList.toggle("is-active", active);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function startMusicFromUserGesture() {
  musicWidget.hidden = false;
  if (musicStarted) return;
  musicStarted = true;
  try {
    await birthdayAudio.play();
    updateMusicUI(true);
  } catch (error) {
    // The local MP3 is intentionally a placeholder. The player remains available
    // and can start after the visitor adds the file and taps play.
    updateMusicUI(false);
    musicStatus.textContent = "Add your instrumental MP3";
    musicWidget.classList.add("is-paused");
  }
}

function updateMusicUI(isPlaying) {
  musicWidget.classList.toggle("is-paused", !isPlaying);
  musicToggle.setAttribute("aria-label", isPlaying ? "Pause music" : "Play music");
  musicStatus.textContent = isPlaying ? "Birthday instrumental" : "Music paused";
}

openGiftButton.addEventListener("click", async () => {
  if (openGiftButton.disabled) return;
  openGiftButton.disabled = true;
  openGiftButton.classList.add("is-opening");
  await startMusicFromUserGesture();
  window.setTimeout(() => showScreen(letterScreen), 760);
});

openEnvelopeButton.addEventListener("click", () => {
  if (openEnvelopeButton.classList.contains("is-open")) return;
  openEnvelopeButton.classList.add("is-open");
  envelopeCaption.textContent = "YOUR LETTER IS UNFOLDING...";
  window.setTimeout(() => {
    openEnvelopeButton.hidden = true;
    envelopeCaption.hidden = true;
    letterCard.hidden = false;
    beginTypewriter();
  }, 720);
});

function buildLetterText() {
  return LETTER_PARAGRAPHS.join("\n\n");
}

function beginTypewriter() {
  const completeText = buildLetterText();
  const cursor = document.createElement("span");
  cursor.className = "cursor";
  cursor.setAttribute("aria-hidden", "true");
  letterBody.replaceChildren(cursor);
  showFullLetterButton.hidden = false;
  showFullLetterButton.textContent = "SHOW FULL LETTER";

  let position = 0;
  const charsPerTick = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 12 : 3;
  const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 24;

  function typeNext() {
    if (position >= completeText.length) {
      finishTyping();
      return;
    }
    const next = completeText.slice(position, position + charsPerTick);
    cursor.before(document.createTextNode(next));
    position += charsPerTick;
    typingTimer = window.setTimeout(typeNext, delay);
  }
  typeNext();

  showFullLetterButton.onclick = () => {
    if (typingComplete) return;
    window.clearTimeout(typingTimer);
    letterBody.textContent = completeText;
    finishTyping();
  };
}

function finishTyping() {
  if (typingComplete) return;
  typingComplete = true;
  window.clearTimeout(typingTimer);
  const cursor = letterBody.querySelector(".cursor");
  if (cursor) cursor.remove();
  showFullLetterButton.hidden = true;
  letterSignoff.hidden = false;
  nextSurpriseWrap.hidden = false;
}

goToCakeButton.addEventListener("click", () => {
  showScreen(cakeScreen);
  musicWidget.hidden = false;
});

musicToggle.addEventListener("click", async () => {
  if (birthdayAudio.paused) {
    try {
      await birthdayAudio.play();
      updateMusicUI(true);
    } catch (error) {
      musicStatus.textContent = "Add birthday-instrumental.mp3";
      updateMusicUI(false);
    }
  } else {
    birthdayAudio.pause();
    updateMusicUI(false);
  }
});

birthdayAudio.addEventListener("timeupdate", () => {
  if (!Number.isFinite(birthdayAudio.duration) || birthdayAudio.duration <= 0) return;
  musicProgress.style.width = `${(birthdayAudio.currentTime / birthdayAudio.duration) * 100}%`;
});

birthdayAudio.addEventListener("play", () => updateMusicUI(true));
birthdayAudio.addEventListener("pause", () => updateMusicUI(false));
birthdayAudio.addEventListener("error", () => {
  musicStatus.textContent = "Add your instrumental MP3";
  updateMusicUI(false);
});

makeWishButton.addEventListener("click", () => {
  if (hasBlownCandles) return;
  hasBlownCandles = true;
  cakeScene.classList.add("is-blown");
  candleInstruction.textContent = "Wish made. May beautiful things find their way to you. ♡";
  makeWishButton.hidden = true;
  finalWish.hidden = false;
  createConfetti(76);
});

function createConfetti(count) {
  const palette = ["#c47a85", "#e6b5ad", "#f2d9c3", "#9a7664", "#d9b99f", "#f8eee1"];
  for (let index = 0; index < count; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = palette[index % palette.length];
    piece.style.setProperty("--fall-time", `${2.6 + Math.random() * 2.1}s`);
    piece.style.setProperty("--drift", `${Math.round(Math.random() * 180 - 90)}px`);
    piece.style.setProperty("--spin", `${Math.round(Math.random() * 900 + 240)}deg`);
    piece.style.animationDelay = `${Math.random() * .65}s`;
    piece.style.width = `${5 + Math.random() * 5}px`;
    piece.style.height = `${8 + Math.random() * 8}px`;
    confettiLayer.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove(), { once: true });
  }
}

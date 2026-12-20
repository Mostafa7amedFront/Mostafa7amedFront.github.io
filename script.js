/* ============================================================
   ليلة الأمنيات — السكربت
   كل النصوص القابلة للتخصيص في CONFIG
   ============================================================ */

const CONFIG = {
  herName: "فاتن",
  fromName: "صاحبك",
  acceptedAnswers: ["2027", "2026"],
  hint: "رقم السنة اللي جاية.. أربع أرقام ✦",
  wrongMessage: "مش دي.. جرّبي تاني",
  fireworkDuration: 3800
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const thisYear = new Date().getFullYear();
const nextYear = thisYear + 1;

$$("[data-current-year]").forEach((el) => { el.textContent = String(thisYear); });
$$("[data-next-year]").forEach((el) => { el.textContent = String(nextYear); });
$$("[data-her-name]").forEach((el) => {
  el.textContent = (el.dataset.namePrefix || "") + CONFIG.herName;
});
$$("[data-from-name]").forEach((el) => { el.textContent = CONFIG.fromName; });

/* ---------- سماء هادية ---------- */
function buildSky() {
  const stars = $("#stars");
  const snow = $("#snow");
  const starFragment = document.createDocumentFragment();
  const snowFragment = document.createDocumentFragment();

  for (let i = 0; i < 42; i++) {
    const star = document.createElement("span");
    star.className = "star";
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 82}%`;
    star.style.setProperty("--s", `${1 + Math.random() * 1.6}px`);
    star.style.setProperty("--o", (0.12 + Math.random() * 0.4).toFixed(2));
    if (Math.random() > 0.62) {
      star.classList.add("twinkle");
      star.style.setProperty("--dur", `${4 + Math.random() * 6}s`);
      star.style.setProperty("--delay", `${-Math.random() * 8}s`);
    }
    starFragment.appendChild(star);
  }

  for (let i = 0; i < 26; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.style.setProperty("--left", `${Math.random() * 100}%`);
    flake.style.setProperty("--s", `${1.6 + Math.random() * 2.6}px`);
    flake.style.setProperty("--o", (0.1 + Math.random() * 0.35).toFixed(2));
    flake.style.setProperty("--dur", `${16 + Math.random() * 16}s`);
    flake.style.setProperty("--delay", `${-Math.random() * 30}s`);
    flake.style.setProperty("--drift", `${(Math.random() - 0.5) * 120}px`);
    snowFragment.appendChild(flake);
  }

  stars.appendChild(starFragment);
  snow.appendChild(snowFragment);
}

/* ---------- العدّاد ---------- */
function updateCountdown() {
  const now = new Date();
  const target = new Date(nextYear, 0, 1);
  const diff = Math.max(0, target - now);

  if (diff === 0) {
    $("#countdown").innerHTML = '<p class="countdown-done">السنة الجديدة بدأت.. كل سنة وأنتِ طيبة</p>';
    return;
  }

  const total = Math.floor(diff / 1000);
  const pad = (n) => String(n).padStart(2, "0");
  $("#cdDays").textContent = pad(Math.floor(total / 86400));
  $("#cdHours").textContent = pad(Math.floor((total % 86400) / 3600));
  $("#cdMinutes").textContent = pad(Math.floor((total % 3600) / 60));
  $("#cdSeconds").textContent = pad(total % 60);
}

/* ---------- صوت خفيف بدون ملفات ---------- */
let soundOn = false;
let audioCtx = null;

function ensureAudio() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;
    audioCtx = new AudioContext();
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function playNote(frequency, offset, duration, volume = 0.08) {
  const ctx = ensureAudio();
  if (!ctx || !soundOn) return;
  const start = ctx.currentTime + offset;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  [0, 3].forEach((detune, index) => {
    const osc = ctx.createOscillator();
    osc.type = index === 0 ? "sine" : "triangle";
    osc.frequency.value = frequency;
    osc.detune.value = detune;
    osc.connect(gain);
    osc.start(start);
    osc.stop(start + duration + 0.05);
  });
  gain.connect(ctx.destination);
}

function playChime() {
  [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => playNote(freq, i * 0.13, 1, 0.075));
}

/* ---------- أمنيات قصيرة بلون المشهد ---------- */
const canvas = $("#fireworks");
const ctx = canvas.getContext("2d");
let particles = [];
let frame = null;
let burstTimer = null;
let stopTimer = null;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

const SPARKS = ["#f0d49a", "#f2ecdc", "#d97e88", "#9fc7c4"];

function burst(x, y) {
  const color = SPARKS[Math.floor(Math.random() * SPARKS.length)];
  const count = 28 + Math.floor(Math.random() * 12);
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.25;
    const speed = 1.2 + Math.random() * 3.2;
    particles.push({
      x, y, px: x, py: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 70 + Math.random() * 30,
      max: 100,
      color
    });
  }
}

function draw() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  ctx.globalCompositeOperation = "lighter";
  particles = particles.filter((p) => p.life > 0);

  particles.forEach((p) => {
    p.px = p.x;
    p.py = p.y;
    p.x += p.vx;
    p.y += p.vy;
    p.vx *= 0.986;
    p.vy = p.vy * 0.986 + 0.03;
    p.life--;

    ctx.globalAlpha = Math.max(0, p.life / p.max) * 0.9;
    ctx.strokeStyle = p.color;
    ctx.lineWidth = 1.3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(p.px, p.py);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  });

  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
  frame = particles.length ? requestAnimationFrame(draw) : null;
}

function stopFireworks() {
  clearInterval(burstTimer);
  clearTimeout(stopTimer);
  burstTimer = null;
  stopTimer = null;
}

function startFireworks() {
  if (reduceMotion) return;
  stopFireworks();
  if (!frame) frame = requestAnimationFrame(draw);

  burst(window.innerWidth * 0.5, window.innerHeight * 0.3);
  burstTimer = setInterval(() => {
    burst(
      window.innerWidth * (0.2 + Math.random() * 0.6),
      window.innerHeight * (0.18 + Math.random() * 0.3)
    );
  }, 640);
  stopTimer = setTimeout(stopFireworks, CONFIG.fireworkDuration);
}

/* ---------- الضرف ---------- */
const overlay = $("#envelopeOverlay");
const stage = $("#stage");
const envelope = $("#envelope");
const input = $("#answer");
const feedback = $("#feedback");
const hintBtn = $("#hintBtn");
const hintText = $("#hintText");
const lockView = $("#lockView");
const letterView = $("#letterView");
const letterSheet = $("#letterSheet");
const revealParagraphs = $$("#letterSheet .reveal");
let lastFocused = null;
let wrongAttempts = 0;
let letterPrepared = false;

function normalizeAnswer(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/\s+/g, " ");
}

function openOverlay() {
  lastFocused = document.activeElement;
  overlay.hidden = false;
  document.body.classList.add("modal-open");
  setTimeout(() => {
    if (stage.classList.contains("unlocked")) letterView.focus({ preventScroll: true });
    else input.focus();
  }, 140);
}

function closeOverlay() {
  overlay.hidden = true;
  document.body.classList.remove("modal-open");
  if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
}

function showHint() {
  hintText.textContent = CONFIG.hint;
  hintText.hidden = false;
  hintBtn.disabled = true;
  hintBtn.style.opacity = ".55";
}

/* ---------- كتابة الرسالة ----------
   بنقسّم الفقرات لكلمات منفصلة (مش حروف) عشان تشكيل الحروف العربية
   يفضل سليم، وكل كلمة بتظهر بتأخير بسيط عن اللي قبلها. */
function prepareLetter() {
  if (letterPrepared) return;
  letterPrepared = true;

  if (reduceMotion) {
    letterSheet.classList.add("revealed");
    return;
  }

  let index = 2;
  revealParagraphs.forEach((paragraph) => {
    const words = paragraph.textContent.trim().split(/\s+/);
    paragraph.textContent = "";
    words.forEach((word, i) => {
      const span = document.createElement("span");
      span.className = "word";
      span.textContent = word;
      span.style.setProperty("--i", String(index++));
      paragraph.appendChild(span);
      if (i < words.length - 1) paragraph.appendChild(document.createTextNode(" "));
    });
  });

  $$("#letterSheet .reveal-late").forEach((el, i) => {
    el.style.setProperty("--i", String(index + 3 + i));
  });
  $(".salutation").style.setProperty("--i", "0");
}

function playLetter() {
  prepareLetter();
  if (reduceMotion) return;
  letterSheet.classList.add("resetting");
  letterSheet.classList.remove("revealed");
  void letterSheet.offsetWidth;
  letterSheet.classList.remove("resetting");
  void letterSheet.offsetWidth;
  letterSheet.classList.add("revealed");
}

function unlock() {
  stage.classList.add("unlocked");
  letterView.setAttribute("aria-hidden", "false");
  lockView.setAttribute("aria-hidden", "true");
  feedback.textContent = "";
  input.removeAttribute("aria-invalid");
  wrongAttempts = 0;
  startFireworks();
  playChime();
  setTimeout(playLetter, 300);
  setTimeout(() => {
    letterView.focus({ preventScroll: true });
    overlay.scrollTop = 0;
  }, 760);
}

function attemptUnlock() {
  const value = input.value.trim();
  if (!value) {
    feedback.textContent = "اكتبي كلمة السر الأول";
    input.setAttribute("aria-invalid", "true");
    input.focus();
    return;
  }

  const answer = normalizeAnswer(value);
  if (CONFIG.acceptedAnswers.some((item) => normalizeAnswer(item) === answer)) {
    unlock();
    return;
  }

  wrongAttempts++;
  feedback.textContent = CONFIG.wrongMessage;
  input.setAttribute("aria-invalid", "true");
  envelope.classList.remove("shake");
  void envelope.offsetWidth;
  envelope.classList.add("shake");
  input.select();
  if (wrongAttempts >= 3) showHint();
}

input.addEventListener("input", () => {
  input.removeAttribute("aria-invalid");
  feedback.textContent = "";
});

$("#openInvite").addEventListener("click", openOverlay);
$("#unlockBtn").addEventListener("click", attemptUnlock);
input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    attemptUnlock();
  }
});
$$("[data-close]").forEach((el) => el.addEventListener("click", closeOverlay));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !overlay.hidden) closeOverlay();
});
hintBtn.addEventListener("click", showHint);
$("#replayBtn").addEventListener("click", () => {
  overlay.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  playLetter();
  startFireworks();
  playChime();
});

$("#soundToggle").addEventListener("click", () => {
  soundOn = !soundOn;
  const button = $("#soundToggle");
  button.setAttribute("aria-pressed", String(soundOn));
  button.setAttribute("aria-label", soundOn ? "كتم الصوت" : "تشغيل الصوت");
  button.querySelector(".sound-state").textContent = soundOn ? "شغّال" : "مطفأ";
  if (soundOn) playNote(783.99, 0, 0.45, 0.06);
});

window.addEventListener("resize", resizeCanvas);

/* ---------- إقلاع هادي ---------- */
buildSky();
updateCountdown();
setInterval(updateCountdown, 1000);
resizeCanvas();
requestAnimationFrame(() => document.body.classList.add("ready"));

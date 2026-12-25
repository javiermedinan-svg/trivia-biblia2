// ==========================================
// DATOS DE LOS 3 JUEGOS DE RULETA
// ==========================================
const WHEEL_DATA = {
  amorPaz: {
    title: "Palabras de Amor y Paz de la Madre",
    questionPrefix: "¿Cuál es la Palabra de Amor y Paz de la Madre N°",
    items: [
      "¿Cómo está usted?",
      "Muchas Gracias. Todo fue posible gracias a Usted. Ha hecho un gran esfuerzo.",
      "Lo siento mucho. Debe haber sido difícil para usted.",
      "Está bien, lo entiendo.",
      "Usted primero, por favor.",
      "Me encantaría escuchar más sobre lo que piensa.",
      "Oraré por usted. Todo saldrá bien.",
      "¿Puedo ayudarlo en algo?",
      "Es increíble. Lo está haciendo muy bien."
    ]
  },
  leccionMadre: {
    title: "Lección de la Madre",
    questionPrefix: "¿Cuál es la Lección de la Madre N°",
    items: [
      "Así como Dios siempre da amor, dar amor tiene más bendiciones que recibirlo.",
      "Si damos gloria a Dios, esa gloria volverá a nosotros mismos.",
      "El corazón que mira hermosamente, hace desaparecer el odio, y alcanza el amor perfecto.",
      "Cuando Abraham concedió lo mejor a su sobrino Lot, fue bendecido con cosas aún mejores. Así también si concedemos lo mejor a los hermanos, recibiremos bendiciones aún mejores.",
      "El corazón arrogante es el que se siente decepcionado cuando no se cumplen sus expectativas.",
      "Aunque otros no trabajen, no nos quejemos, sino cada uno haga su propio trabajo fielmente. Si trabajamos con el corazón de propietario, no estaremos cansados y podremos trabajar alegremente.",
      "Si estamos llenos de quejas, aparecerá la soberbia. Si siempre servimos a Dios con gratitud, desaparecerán las quejas y la soberbia, y tendremos un corazón humilde.",
      "Si elogiamos a los hermanos, los elogios volverán a nosotros mismos.",
      "Como el mar recibe toda la suciedad y la purifica, el corazón amplio como el mar que abraza hasta los errores de los hermanos, es el corazón más hermoso.",
      "Los que quieren ser guiados por el Cordero, deben ser corderos más pequeños que Él.",
      "El sacrificio es un proceso que se requiere para ser una gran vasija.",
      "Dios vino a esta tierra a servir. El corazón de servirnos unos a otros sin desear ser servidos, es aquel con que Dios se complace.",
      "Debemos soportar los sufrimientos presentes porque el reino de los cielos es nuestro."
    ]
  },
  mandamientos: {
    title: "Los Diez Mandamientos",
    ordinales: ["primer", "segundo", "tercer", "cuarto", "quinto", "sexto", "séptimo", "octavo", "noveno", "décimo"],
    items: [
      "No tendrás dioses ajenos delante de mí.",
      "No te harás imagen, ni ninguna semejanza de lo que esté arriba en el cielo, ni abajo en la tierra, ni en las aguas debajo de la tierra. No te inclinarás a ellas ni las honrarás.",
      "No tomarás el nombre de Jehová tu Dios en vano.",
      "Acuérdate del día de reposo para santificarlo.",
      "Honra a tu padre y a tu madre.",
      "No matarás.",
      "No cometerás adulterio.",
      "No hurtarás.",
      "No hablarás contra tu prójimo falso testimonio.",
      "No codiciarás la casa de tu prójimo."
    ]
  }
};

// ==========================================
// ALMACENAMIENTO PERSISTENTE (LocalStorage)
// ==========================================
const STORAGE_KEY = "biblia_trivia_app_v1";

function loadState() {
  const defaults = {
    history: {
      good: 0,
      bad: 0,
      skip: 0,
      wheel: { amorPaz: 0, leccionMadre: 0, mandamientos: 0 }
    },
    usedIds: { maestro: [], profeta: [] },
    extraQuestions: { maestro: [], profeta: [] },
    timerSeconds: 30
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    return {
      ...defaults,
      ...parsed,
      history: {
        ...defaults.history,
        ...(parsed.history || {}),
        wheel: {
          ...defaults.history.wheel,
          ...((parsed.history && parsed.history.wheel) || {})
        }
      },
      usedIds: { ...defaults.usedIds, ...(parsed.usedIds || {}) },
      extraQuestions: { ...defaults.extraQuestions, ...(parsed.extraQuestions || {}) }
    };
  } catch {
    return defaults;
  }
}

let appState = loadState();
function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
}

function calcNetScore(good, bad, skip) {
  return good - Math.floor(bad / 2) - Math.floor(skip / 5);
}

function getPool(level) {
  const base = level === "maestro"
    ? (window.QUESTIONS_MAESTRO || [])
    : (window.QUESTIONS_PROFETA || []);
  const extra = appState.extraQuestions[level] || [];
  return [...base, ...extra];
}

// ==========================================
// NAVEGACIÓN ENTRE PANTALLAS
// ==========================================
const screens = document.querySelectorAll(".screen");
const btnBack = document.getElementById("btn-back-global");
let currentScreen = "screen-menu";

function showScreen(id) {
  stopTriviaTimer();
  screens.forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  currentScreen = id;
  btnBack.classList.toggle("hidden", id === "screen-menu");

  if (id === "screen-levels") updateLevelCounts();
  if (id === "screen-history") updateHistoryUI();
}

btnBack.addEventListener("click", () => {
  if (currentScreen === "screen-trivia") showScreen("screen-levels");
  else showScreen("screen-menu");
});

document.querySelectorAll("[data-goto]").forEach(btn => {
  btn.addEventListener("click", () => showScreen(btn.dataset.goto));
});

document.getElementById("btn-toggle-sfx").addEventListener("click", (e) => {
  const next = !SoundFX.isEnabled();
  SoundFX.setEnabled(next);
  e.target.textContent = next ? "🔊" : "🔇";
});

document.getElementById("btn-toggle-music").addEventListener("click", (e) => {
  const active = MusicPlayer.toggle();
  e.target.textContent = active ? "🎶" : "🎵";
});

const selectTimer = document.getElementById("select-timer");
selectTimer.value = String(appState.timerSeconds || 30);
selectTimer.addEventListener("change", () => {
  appState.timerSeconds = Number(selectTimer.value);
  saveState();
});

// ==========================================
// LÓGICA DE TRIVIA DE LA BIBLIA
// ==========================================
let triviaLevel = "maestro";
let triviaQueue = [];
let currentQ = null;
let sessionGood = 0;
let sessionBad = 0;
let sessionSkip = 0;
let timerInterval = null;
let timeLeft = 30;
let answeredCurrent = false;

function updateLevelCounts() {
  ["maestro", "profeta"].forEach(lvl => {
    const el = document.getElementById(`count-${lvl}`);
    if (!el) return;
    const total = getPool(lvl).length;
    const used = (appState.usedIds[lvl] || []).length;
    el.textContent = `${Math.max(0, total - used)}/${total}`;
  });
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

document.querySelectorAll("[data-start-trivia]").forEach(btn => {
  btn.addEventListener("click", () => startTrivia(btn.dataset.startTrivia));
});

function startTrivia(level) {
  triviaLevel = level;
  const pool = getPool(level);
  const usedSet = new Set(appState.usedIds[level] || []);
  let remaining = pool.filter(q => !usedSet.has(q.id));

  if (remaining.length === 0) {
    if (pool.length === 0) {
      alert(`No se cargaron preguntas en el nivel "${level}". Revisa que data/${level}.js exista y no tenga errores de sintaxis (como una coma faltante o un cierre ];).`);
      return;
    }
    if (confirm("¡Completaste todas las preguntas disponibles de este nivel! ¿Deseas reiniciar el ciclo para volver a jugarlas en orden aleatorio?")) {
      appState.usedIds[level] = [];
      saveState();
      remaining = [...pool];
    } else {
      return;
    }
  }

  triviaQueue = shuffleArray(remaining);
  sessionGood = 0;
  sessionBad = 0;
  sessionSkip = 0;
  document.getElementById("trivia-banner-title").textContent = `Nivel ${level.toUpperCase()}`;
  updateTriviaScoreUI();
  showScreen("screen-trivia");
  loadNextQuestion();
}

function updateTriviaScoreUI() {
  document.getElementById("ui-good").textContent = sessionGood;
  document.getElementById("ui-bad").textContent = sessionBad;
  document.getElementById("ui-skip").textContent = sessionSkip;
  document.getElementById("ui-net-score").textContent = calcNetScore(sessionGood, sessionBad, sessionSkip);
}

function stopTriviaTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function loadNextQuestion() {
  stopTriviaTimer();
  answeredCurrent = false;

  if (triviaQueue.length === 0) {
    alert(`¡Nivel terminado! Puntaje neto de la sesión: ${calcNetScore(sessionGood, sessionBad, sessionSkip)}`);
    showScreen("screen-levels");
    return;
  }

  currentQ = triviaQueue.shift();
  document.getElementById("trivia-category").textContent = currentQ.cat || "Biblia RV1960";
  document.getElementById("trivia-question").textContent = currentQ.q;

  const feedbackEl = document.getElementById("trivia-feedback");
  feedbackEl.classList.add("hidden");
  feedbackEl.textContent = "";

  document.getElementById("btn-skip-question").classList.remove("hidden");
  document.getElementById("btn-next-question").classList.add("hidden");

  const optionsContainer = document.getElementById("trivia-options");
  optionsContainer.innerHTML = "";

  const indexedOptions = currentQ.options.map((text, idx) => ({
    text,
    isCorrect: idx === currentQ.ans
  }));
  const mixed = shuffleArray(indexedOptions);

  mixed.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "plank-btn";
    btn.innerHTML = `
      <span class="rivet tl"></span><span class="rivet tr"></span>
      ${opt.text}
      <span class="rivet bl"></span><span class="rivet br"></span>
    `;
    btn.addEventListener("click", () => handleAnswer(btn, opt.isCorrect, mixed));
    optionsContainer.appendChild(btn);
  });

  timeLeft = appState.timerSeconds || 30;
  const timerEl = document.getElementById("ui-timer");
  timerEl.textContent = timeLeft;
  timerEl.classList.remove("danger");

  timerInterval = setInterval(() => {
    timeLeft--;
    timerEl.textContent = timeLeft;
    if (timeLeft <= 5) timerEl.classList.add("danger");
    if (timeLeft <= 0) {
      stopTriviaTimer();
      handleSkip(true);
    }
  }, 1000);
}

function markQuestionUsed(id) {
  if (!appState.usedIds[triviaLevel]) appState.usedIds[triviaLevel] = [];
  if (!appState.usedIds[triviaLevel].includes(id)) {
    appState.usedIds[triviaLevel].push(id);
  }
}

function handleAnswer(clickedBtn, isCorrect, mixedOptions) {
  if (answeredCurrent) return;
  answeredCurrent = true;
  stopTriviaTimer();
  markQuestionUsed(currentQ.id);

  const buttons = document.querySelectorAll("#trivia-options .plank-btn");
  buttons.forEach((b, i) => {
    if (mixedOptions[i].isCorrect) b.classList.add("correct");
  });

  const feedbackEl = document.getElementById("trivia-feedback");
  feedbackEl.classList.remove("hidden");

  if (isCorrect) {
    sessionGood++;
    appState.history.good++;
    SoundFX.correct();
    feedbackEl.textContent = "✅ ¡Correcto!";
  } else {
    clickedBtn.classList.add("wrong");
    sessionBad++;
    appState.history.bad++;
    SoundFX.wrong();
    feedbackEl.textContent = "❌ Incorrecto.";
  }

  saveState();
  updateTriviaScoreUI();
  document.getElementById("btn-skip-question").classList.add("hidden");
  document.getElementById("btn-next-question").classList.remove("hidden");
}

function handleSkip(byTimeout = false) {
  if (answeredCurrent) return;
  answeredCurrent = true;
  stopTriviaTimer();
  markQuestionUsed(currentQ.id);

  sessionSkip++;
  appState.history.skip++;
  SoundFX.skip();
  saveState();
  updateTriviaScoreUI();

  const feedbackEl = document.getElementById("trivia-feedback");
  feedbackEl.classList.remove("hidden");
  feedbackEl.textContent = byTimeout ? "⏰ ¡Se acabó el tiempo! (Omitida)" : "⏭ Pregunta omitida.";

  document.getElementById("btn-skip-question").classList.add("hidden");
  document.getElementById("btn-next-question").classList.remove("hidden");
}

document.getElementById("btn-skip-question").addEventListener("click", () => handleSkip(false));
document.getElementById("btn-next-question").addEventListener("click", loadNextQuestion);

// ==========================================
// LÓGICA DE RULETA Y MICRÓFONO
// ==========================================
let currentWheelKey = "amorPaz";
let wheelRotation = 0;
let isSpinning = false;
let selectedWheelIndex = 0;

const wheelCanvas = document.getElementById("wheel-canvas");
const wheelCtx = wheelCanvas.getContext("2d");
const WHEEL_COLORS = [
  "#ff595e", "#ffca3a", "#8ac926", "#1982c4", "#6a4c93",
  "#ff924c", "#4cc9f0", "#f72585", "#7209b7", "#38b000",
  "#f4a261", "#2ec4b6", "#e71d36"
];

document.querySelectorAll("[data-wheel]").forEach(btn => {
  btn.addEventListener("click", () => openWheelGame(btn.dataset.wheel));
});

function openWheelGame(key) {
  currentWheelKey = key;
  wheelRotation = 0;
  document.getElementById("wheel-title").textContent = WHEEL_DATA[key].title;
  document.getElementById("wheel-challenge-box").classList.add("hidden");
  document.getElementById("wheel-result-box").classList.add("hidden");
  document.getElementById("manual-speech-input").value = "";
  showScreen("screen-wheel");
  drawWheel();
}

function drawWheel() {
  const count = WHEEL_DATA[currentWheelKey].items.length;
  const cx = wheelCanvas.width / 2;
  const cy = wheelCanvas.height / 2;
  const radius = cx - 4;
  const arc = (2 * Math.PI) / count;

  wheelCtx.clearRect(0, 0, wheelCanvas.width, wheelCanvas.height);

  for (let i = 0; i < count; i++) {
    const startAngle = wheelRotation + i * arc;
    const endAngle = startAngle + arc;

    wheelCtx.beginPath();
    wheelCtx.moveTo(cx, cy);
    wheelCtx.arc(cx, cy, radius, startAngle, endAngle);
    wheelCtx.closePath();
    wheelCtx.fillStyle = WHEEL_COLORS[i % WHEEL_COLORS.length];
    wheelCtx.fill();
    wheelCtx.lineWidth = 2;
    wheelCtx.strokeStyle = "#ffffff";
    wheelCtx.stroke();

    wheelCtx.save();
    wheelCtx.translate(cx, cy);
    wheelCtx.rotate(startAngle + arc / 2);
    wheelCtx.textAlign = "right";
    wheelCtx.fillStyle = "#ffffff";
    wheelCtx.font = "bold 22px Fredoka, sans-serif";
    wheelCtx.shadowColor = "rgba(0,0,0,0.5)";
    wheelCtx.shadowBlur = 3;
    wheelCtx.fillText(String(i + 1), radius - 18, 8);
    wheelCtx.restore();
  }
}

document.getElementById("btn-spin-wheel").addEventListener("click", () => {
  if (isSpinning) return;
  isSpinning = true;
  document.getElementById("wheel-challenge-box").classList.add("hidden");
  document.getElementById("wheel-result-box").classList.add("hidden");
  document.getElementById("manual-speech-input").value = "";

  const count = WHEEL_DATA[currentWheelKey].items.length;
  const extraSpins = (5 + Math.random() * 4) * 2 * Math.PI;
  const startRot = wheelRotation;
  const targetRot = startRot + extraSpins;
  const duration = 3600;
  const startTime = performance.now();
  let lastSlice = -1;

  function animate(now) {
    const elapsed = now - startTime;
    const t = Math.min(elapsed / duration, 1);
    const easeOut = 1 - Math.pow(1 - t, 3);
    wheelRotation = startRot + (targetRot - startRot) * easeOut;
    drawWheel();

    const arc = (2 * Math.PI) / count;
    const pointerAngle = ((-Math.PI / 2 - wheelRotation) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
    const slice = Math.floor(pointerAngle / arc);
    if (slice !== lastSlice) {
      lastSlice = slice;
      SoundFX.wheelTick();
    }

    if (t < 1) {
      requestAnimationFrame(animate);
    } else {
      isSpinning = false;
      selectedWheelIndex = slice;
      showWheelChallenge(slice);
    }
  }
  requestAnimationFrame(animate);
});

function showWheelChallenge(index) {
  const data = WHEEL_DATA[currentWheelKey];
  const num = index + 1;
  let promptText = "";

  if (currentWheelKey === "mandamientos") {
    promptText = `¿Cuál es el ${data.ordinales[index]} Mandamiento?`;
  } else {
    promptText = `${data.questionPrefix}${num}?`;
  }

  document.getElementById("wheel-question-text").textContent = promptText;
  document.getElementById("mic-status").textContent = "Presiona el micrófono y di tu respuesta.";
  document.getElementById("wheel-challenge-box").classList.remove("hidden");
}

function normalizeWords(str) {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9ñ\s]/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function evaluateSpokenAnswer(spoken) {
  const expectedRaw = WHEEL_DATA[currentWheelKey].items[selectedWheelIndex];
  const spokenWords = normalizeWords(spoken);
  const expectedWords = normalizeWords(expectedRaw);

  let points = 0;
  if (spokenWords.join(" ") === expectedWords.join(" ")) {
    points = 10;
  } else {
    const spokenSet = new Set(spokenWords);
    let matches = 0;
    expectedWords.forEach(w => { if (spokenSet.has(w)) matches++; });

    if (matches === 0) {
      points = 0;
    } else {
      points = Math.max(1, Math.min(9, Math.round((matches / expectedWords.length) * 10)));
    }
  }

  if (points === 10) SoundFX.win10();
  else if (points > 0) SoundFX.correct();
  else SoundFX.wrong();

  appState.history.wheel[currentWheelKey] += points;
  saveState();

  document.getElementById("spoken-text").textContent = spoken || "(vacío)";
  document.getElementById("expected-text").textContent = expectedRaw;
  document.getElementById("wheel-points-earned").textContent = `Ganaste: ${points} puntos`;
  document.getElementById("wheel-result-box").classList.remove("hidden");
}

document.getElementById("btn-mic").addEventListener("click", () => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const statusEl = document.getElementById("mic-status");
  const micBtn = document.getElementById("btn-mic");

  if (!SpeechRecognition) {
    statusEl.textContent = "Tu navegador no soporta micrófono automático. Usa el cuadro de texto de abajo.";
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "es-ES";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  micBtn.classList.add("listening");
  statusEl.textContent = "🎙 Escuchando... habla ahora";

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    micBtn.classList.remove("listening");
    statusEl.textContent = "✅ Audio recibido";
    evaluateSpokenAnswer(transcript);
  };

  recognition.onerror = (err) => {
    micBtn.classList.remove("listening");
    statusEl.textContent = `⚠️ Error de micrófono (${err.error}). Si estás sin internet, escribe abajo.`;
  };

  recognition.onend = () => {
    micBtn.classList.remove("listening");
  };

  recognition.start();
});

document.getElementById("btn-check-manual").addEventListener("click", () => {
  const val = document.getElementById("manual-speech-input").value;
  evaluateSpokenAnswer(val);
});

// ==========================================
// HISTORIAL E IMPORTACIÓN MASIVA DE PREGUNTAS
// ==========================================
function updateHistoryUI() {
  const h = appState.history;
  document.getElementById("hist-good").textContent = h.good;
  document.getElementById("hist-bad").textContent = h.bad;
  document.getElementById("hist-skip").textContent = h.skip;
  document.getElementById("hist-net").textContent = calcNetScore(h.good, h.bad, h.skip);
  document.getElementById("hist-amor").textContent = h.wheel.amorPaz;
  document.getElementById("hist-leccion").textContent = h.wheel.leccionMadre;
  document.getElementById("hist-mandamientos").textContent = h.wheel.mandamientos;
}

document.getElementById("import-json-file").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const data = JSON.parse(ev.target.result);
      let count = 0;
      ["maestro", "profeta"].forEach(lvl => {
        if (Array.isArray(data[lvl])) {
          appState.extraQuestions[lvl].push(...data[lvl]);
          count += data[lvl].length;
        }
      });
      saveState();
      document.getElementById("import-status").textContent = `✅ Se importaron ${count} preguntas nuevas.`;
    } catch {
      document.getElementById("import-status").textContent = "❌ Formato JSON inválido.";
    }
  };
  reader.readAsText(file);
});

document.getElementById("btn-reset-used").addEventListener("click", () => {
  if (confirm("¿Reiniciar el registro de preguntas ya vistas para volver a responderlas todas?")) {
    appState.usedIds = { maestro: [], profeta: [] };
    saveState();
    alert("Ciclo de preguntas reiniciado.");
  }
});

document.getElementById("btn-reset-history").addEventListener("click", () => {
  if (confirm("¿Borrar todo el puntaje histórico?")) {
    appState.history = { good: 0, bad: 0, skip: 0, wheel: { amorPaz: 0, leccionMadre: 0, mandamientos: 0 } };
    saveState();
    updateHistoryUI();
  }
});

// ==========================================
// REGISTRO SERVICE WORKER (MODO OFFLINE)
// ==========================================
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
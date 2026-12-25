// Efectos de sonido con Web Audio API (100% offline, sin archivos externos)
const SoundFX = (() => {
  let ctx = null;
  let enabled = true;

  function getCtx() {
    if (!ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) ctx = new AudioContext();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(freq, duration, type = 'sine', startTimeOffset = 0, vol = 0.25) {
    if (!enabled) return;
    const c = getCtx();
    if (!c) return;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, c.currentTime + startTimeOffset);
    gain.gain.setValueAtTime(vol, c.currentTime + startTimeOffset);
    gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + startTimeOffset + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(c.currentTime + startTimeOffset);
    osc.stop(c.currentTime + startTimeOffset + duration);
  }

  return {
    setEnabled(v) { enabled = v; },
    isEnabled() { return enabled; },

    correct() {
      tone(523.25, 0.12, 'triangle', 0, 0.28);
      tone(659.25, 0.12, 'triangle', 0.1, 0.28);
      tone(783.99, 0.18, 'triangle', 0.2, 0.30);
      tone(1046.5, 0.28, 'triangle', 0.3, 0.32);
    },

    wrong() {
      tone(220, 0.18, 'sawtooth', 0, 0.22);
      tone(175, 0.30, 'sawtooth', 0.16, 0.24);
    },

    skip() {
      tone(440, 0.08, 'sine', 0, 0.2);
      tone(349.23, 0.14, 'sine', 0.08, 0.18);
    },

    wheelTick() {
      tone(900, 0.035, 'square', 0, 0.12);
    },

    win10() {
      [523, 659, 784, 1046, 1318].forEach((f, i) => {
        tone(f, 0.18, 'triangle', i * 0.08, 0.28);
      });
    }
  };
})();

// Reproductor de música de fondo aleatoria
const PLAYLIST = [
  './audio/0136_Haganos_ser_sus_estrellas.mp3',
  './audio/0182_Aquel_que_cambia_al_mundo.mp3',
  './audio/0221_El_cielo_esta_en_mi.mp3',
  './audio/0238_Oh_Madre_llena_de_amor.mp3',
  './audio/0381_Madre_mia_oro_a_usted.mp3',
  './audio/Como-dio-tanto-amor-a-este-gran-pecador.mp3',
  './audio/El-Verbo-fue-hecho-carne.mp3',
  './audio/En-el-corazon-del-Padre.mp3',
  './audio/Oh-Padre-lo-extraño-con-el-corazon.mp3'
];

const MusicPlayer = (() => {
  let audio = new Audio();
  let enabled = false;
  let shuffled = [];
  let index = 0;
  let consecutiveErrors = 0;

  audio.volume = 0.35;

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function playNext() {
    if (!enabled || PLAYLIST.length === 0) return;
    if (index >= shuffled.length) {
      shuffled = shuffle(PLAYLIST);
      index = 0;
    }
    const track = shuffled[index++];
    audio.src = encodeURI(track);
    audio.play().catch(() => {});
  }

  audio.addEventListener('playing', () => {
    consecutiveErrors = 0;
  });

  audio.addEventListener('ended', playNext);

  audio.addEventListener('error', () => {
    if (!enabled) return;
    consecutiveErrors++;
    if (consecutiveErrors < PLAYLIST.length) {
      playNext();
    } else {
      enabled = false;
      alert('No se pudieron cargar los archivos MP3. Revisa que la carpeta se llame exactamente "audio" y que los nombres coincidan con mayúsculas, minúsculas y guiones.');
    }
  });

  return {
    toggle() {
      if (PLAYLIST.length === 0) {
        alert('Aún no has agregado archivos MP3 en la carpeta audio/ ni en PLAYLIST de audio.js.');
        return false;
      }
      enabled = !enabled;
      if (enabled) {
        consecutiveErrors = 0;
        if (shuffled.length === 0) shuffled = shuffle(PLAYLIST);
        if (!audio.src) playNext();
        else audio.play().catch(() => {});
      } else {
        audio.pause();
      }
      return enabled;
    },
    isEnabled() { return enabled; }
  };
})();
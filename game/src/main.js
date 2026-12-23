import './styles/main.css';
import { createProgressStore } from './progress/store.js';
import { FINAL_STEP } from './progress/schema.js';
import { compactDevice } from './graphics/sceneTools.js';
import { ELEMENTS } from './data/loreData.js';
import { IntroCinematic } from './scenes/introCinematic.js';
import { CharacterSelectScene } from './scenes/characterSelect.js';
import { HolyCapital3DScene } from './scenes/holyCapital3D.js';
import { soundEngine } from './audio/soundEngine.js';

const screens = {
  title: document.getElementById('screen-title'),
  intro: document.getElementById('screen-intro'),
  select: document.getElementById('screen-select'),
  world: document.getElementById('screen-world')
};
const curtain = document.getElementById('transition-curtain');

let titleRunning = true;
let titleRaf = null;

function initTitleBackground() {
  const canvas = document.getElementById('title-bg-canvas');
  const ctx = canvas.getContext('2d');
  const colors = ['#f5c542', '#2ecc71', '#2998ff', '#ff4733', '#c68346'];
  const sparks = Array.from({ length: 95 }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    r: 1.2 + Math.random() * 3.2,
    vy: -0.00025 - Math.random() * 0.0006,
    vx: (Math.random() - 0.5) * 0.0003,
    color: colors[i % 5],
    phase: Math.random() * Math.PI * 2
  }));

  function resize() {
    if (!titleRunning) return;
    const dpr = Math.min(window.devicePixelRatio || 1, compactDevice ? 1 : 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  function frame(now) {
    if (!titleRunning) return;
    titleRaf = requestAnimationFrame(frame);
    const t = now / 1000;
    const w = window.innerWidth;
    const h = window.innerHeight;

    const bg = ctx.createRadialGradient(w * 0.5, h * 0.42, 30, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
    bg.addColorStop(0, '#2a223b');
    bg.addColorStop(0.5, '#111528');
    bg.addColorStop(1, '#060812');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle sacred rotating golden ring behind title
    ctx.save();
    ctx.translate(w * 0.5, h * 0.47);
    ctx.rotate(t * 0.07);
    ctx.strokeStyle = 'rgba(245, 197, 66, 0.16)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, Math.min(w, h) * 0.36, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, Math.min(w, h) * 0.30, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    for (const s of sparks) {
      s.x = (s.x + s.vx + 1) % 1;
      s.y = (s.y + s.vy + 1) % 1;
      ctx.fillStyle = s.color;
      ctx.globalAlpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2 + s.phase));
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  frame(performance.now());
}

function switchScreen(targetKey, onReady) {
  curtain.classList.add('active');
  setTimeout(() => {
    titleRunning = targetKey === 'title';
    if (!titleRunning && titleRaf) {
      cancelAnimationFrame(titleRaf);
      titleRaf = null;
      const title = document.getElementById('title-bg-canvas');
      title.width = title.height = 1;
    }

    Object.entries(screens).forEach(([k, el]) => {
      el.classList.toggle('active', k === targetKey);
    });

    try {
      onReady?.();
    } catch (error) {
      console.error(error);
      // Allow selection without the cinematic if its WebGL context could not start.
      if (targetKey === 'intro') {
        introScene?.stop();
        introScene?.dispose();
        introScene = null;
        startCharacterSelectFlow();
      } else {
        const notice = document.createElement('p');
        notice.textContent = 'Không thể mở cảnh 3D. Hãy đóng bớt ứng dụng và thử lại bằng trình duyệt hỗ trợ WebGL 2.';
        const retry = document.createElement('button');
        retry.className = 'btn-primary-gold';
        retry.textContent = 'Tải lại trò chơi';
        retry.onclick = () => window.location.reload();
        curtain.setAttribute('role', 'alert');
        curtain.replaceChildren(notice, retry);
      }
      return;
    }

    setTimeout(() => {
      curtain.classList.remove('active');
    }, 120);
  }, 360);
}

// Instantiate the 3 Core Stages of the Game Flow!
let worldScene = null;
const progress = createProgressStore();
const continueButton = document.getElementById('btn-continue');
progress.ready.then(() => {
  const save = progress.current;
  if (!save) return;
  continueButton.textContent = 'Tiếp tục · ' + save.name + ' · ' + save.completed + '/' + FINAL_STEP;
  continueButton.classList.remove('hidden');
});
continueButton.addEventListener('click', () => {
  const save = progress.current;
  const el = ELEMENTS[save.elementId];
  soundEngine.init();
  soundEngine.playUIClick();
  startWorldFlow({
    name: save.name, elementId: el.id, element: el, useAltGender: save.alt,
    gender: save.alt ? el.altGender : el.primaryGender,
    weaponTier: save.weaponTier, weapon: el.weapons[save.weaponTier - 1]
  });
});

const selectScene = new CharacterSelectScene({
  onReplayIntro: () => startIntroFlow(),
  onStartWorld: (heroData) => startWorldFlow(heroData)
});

let introScene;

function startIntroFlow() {
  switchScreen('intro', () => {
    introScene ??= new IntroCinematic(() => {
      introScene.dispose();
      introScene = null;
      startCharacterSelectFlow();
    });
    introScene.start();
  });
}

async function startCharacterSelectFlow() {
  await progress.ready;
  selectScene.fireUnlocked = progress.current?.completed === FINAL_STEP || progress.current?.replay;
  switchScreen('select', () => {
    selectScene.start();
  });
}

async function startWorldFlow(heroData) {
  await progress.ready;
  switchScreen('world', () => {
    if (!worldScene) {
      worldScene = new HolyCapital3DScene({
        progress,
        onChangeHero: () => startCharacterSelectFlow(),
        onReplayIntro: () => startIntroFlow()
      });
    }
    worldScene.start(heroData);
  });
}

// Wire Title Screen buttons
document.getElementById('btn-start-game').addEventListener('click', () => {
  soundEngine.init();
  soundEngine.playUIClick();
  startIntroFlow();
});

document.getElementById('btn-skip-to-select').addEventListener('click', () => {
  soundEngine.init();
  soundEngine.playUIClick();
  startCharacterSelectFlow();
});

initTitleBackground();

// Optional direct-stage deep link (?stage=select | ?stage=world&el=kim&dest=palace_gate)
const params = new URLSearchParams(window.location.search);
const urlStage = params.get('stage');
if (urlStage === 'select') {
  startCharacterSelectFlow();
} else if (urlStage === 'world') {
  const elId = params.get('el') || 'kim';
  const el = ELEMENTS[elId] || ELEMENTS.kim;
  const hourParam = params.get('hour');
  startWorldFlow({
    name: el.defaultName,
    elementId: el.id,
    element: el,
    gender: el.primaryGender,
    useAltGender: false,
    weaponTier: 5,
    weapon: el.weapons[4],
    initialDest: params.get('dest') || null,
    initialHour: hourParam !== null ? Number(hourParam) : undefined,
    initialWeather: params.get('weather') || null,
    initialSeason: params.get('season') || null,
    initialCam: params.get('cam') || null,
    initialFly: params.get('fly') === '1',
    initialQual: params.get('qual') || null
  });
}

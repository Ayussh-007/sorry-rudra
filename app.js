/* ==========================================================================
   EASY-TO-EDIT TEXT CONFIG
   Update names, apology letter, mistakes, promises, or buttons here!
   ========================================================================== */
const CONFIG = {
  friendName: "Rudra",
  myName: "Ayush",

  heroTitle: "Rudra... can you give me just a minute? 🥺",
  beforeApologyText:
    "There's something I've been wanting to tell you, and I hope you'll hear me out. 💗",

  apologyMessage: `Rudra, I know I messed up, and honestly, I feel really bad about it.

The voice note I sent to Sid, him saving it, and then the two of us making fun of it... I know that wasn't right. Maybe I didn't think much about it at the time, but I should have. I should have considered how you would feel if you found out about it.

I never intended to hurt you, but I understand that my intentions don't change the fact that you got hurt. And that matters to me more than anything.

I'm genuinely sorry, Rudra. Not just for what happened, but for being insensitive and not thinking about your feelings. You're my best friend, and the last thing I would ever want is to make you feel disrespected, embarrassed, or unimportant.

I'm not going to tell you to just forget about it or act like it wasn't a big deal. If it hurt you, then it matters. Your feelings are valid, and I completely understand that.

I just want you to know that I understand where I went wrong, and I'll genuinely be more careful with my words and actions from now on.

Our friendship means so much to me, and I don't want one stupid mistake of mine to make you question that. I know saying sorry won't magically fix everything, but I hope I can make it up to you through my actions.

And hey, you're stuck with me, unfortunately. No refunds, no exchanges. 😭

Jokes apart, thank you for being my friend, for being there, and for being you.

I love you, bro. I'm really, really sorry. 💗

— Ayush`,

  mistakes: [
    {
      emoji: "🎙️",
      front: "I sent the voice note",
      back: "I should have thought twice before sharing something that could hurt you."
    },
    {
      emoji: "😔",
      front: "We made fun of it",
      back: "I should have known better and stopped it instead of being part of it."
    },
    {
      emoji: "💔",
      front: "You got hurt",
      back: "Your feelings matter, and I should have considered them from the beginning."
    }
  ],

  promises: [
    "I'll never make fun of something that genuinely hurts you.",
    "I'll think about your feelings before I act or speak.",
    "I'll always be honest with you, even when things get uncomfortable.",
    "One proper treat, completely on me. 🍕",
    "I'll show you through my actions that I mean what I'm saying."
  ],

  forgiveHeading: "Can you forgive me, Rudra? 🥺",
  forgiveSubText:
    "You don't have to say yes right away. Take your time. I just wanted you to know how much you mean to me.",
  yesButtonText: "Yes, I forgive you 💖",
  noButtonTexts: [
    "No 😤",
    "Think about it one more time? 🥺",
    "Please, bro...",
    "I'll buy you chocolate. 🍫",
    "Rudu baby, pleaseee 😭"
  ],
  happyMessage:
    "YAYYYY! 😭💗 Thank you, Rudra. You're the best. Now come here, you owe me a hug!",
  happySubMessage: "And yes, that treat is still completely on me. 🍕🍫💕",

  footerIntro: "Your best friend, your occasional headache, and your forever idiot,",
  footerSign: "Ayush 💕",
  footerTreat: "P.S. The treat is still on me. No escaping that. 🍕"
};

/* ==========================================================================
   OPTIONAL SOFT SOUND TOGGLE (OFF BY DEFAULT, SAVED ACROSS PAGES)
   ========================================================================== */
let soundEnabled = sessionStorage.getItem("apologySound") === "on";
let audioCtx = null;

function playTone(freq, duration = 0.09, type = "sine") {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.055, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (_) {
    // Ignore audio errors
  }
}

function initSoundToggle() {
  const btn = document.getElementById("sound-toggle");
  if (!btn) return;
  const syncLabel = () => {
    btn.setAttribute("aria-pressed", String(soundEnabled));
    btn.textContent = soundEnabled ? "🔊 Sound: On" : "🔇 Sound: Off";
  };
  syncLabel();

  btn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    sessionStorage.setItem("apologySound", soundEnabled ? "on" : "off");
    syncLabel();
    if (soundEnabled) playTone(580, 0.08);
  });
}

/* ==========================================================================
   BACKGROUND FLOATING HEARTS, STARS & SPARKLES
   ========================================================================== */
function initBackgroundFloaters() {
  const container = document.getElementById("bg-floaters");
  if (!container) return;
  const symbols = ["💖", "✨", "🌸", "⭐", "🩷", "🎀", "💫", "🧸"];
  const total = 24;

  for (let i = 0; i < total; i++) {
    const el = document.createElement("span");
    el.className = "floater";
    el.textContent = symbols[i % symbols.length];
    el.style.left = `${Math.random() * 96}%`;
    el.style.fontSize = `${14 + Math.random() * 16}px`;
    el.style.animationDuration = `${11 + Math.random() * 12}s`;
    el.style.animationDelay = `${-Math.random() * 18}s`;
    el.style.setProperty("--sway", `${(Math.random() - 0.5) * 65}px`);
    el.style.setProperty("--spin", `${(Math.random() - 0.5) * 50}deg`);
    container.appendChild(el);
  }
}

/* ==========================================================================
   SMOOTH PAGE TRANSITIONS BETWEEN HTML PAGES
   ========================================================================== */
function initPageTransitions() {
  document.querySelectorAll("a[data-nav]").forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      playTone(540, 0.07);
      document.body.classList.add("page-leaving");
      setTimeout(() => {
        window.location.href = href;
      }, 210);
    });
  });
}

/* ==========================================================================
   PAGE 1: HERO / COVER
   ========================================================================== */
function initHeroPage() {
  const titleEl = document.getElementById("hero-title");
  if (titleEl) titleEl.textContent = CONFIG.heroTitle;

  const bear = document.getElementById("hero-bear");
  const bearSpeech = document.getElementById("bear-speech");
  const lines = [
    "Tap the pink button below, okay? 🥺💗",
    "I promise it won't take long ✨",
    "Thank you for reading, Rudra 🧸🌸"
  ];
  let idx = 0;
  if (bear && bearSpeech) {
    bear.style.cursor = "pointer";
    bear.addEventListener("click", () => {
      idx = (idx + 1) % lines.length;
      bearSpeech.textContent = lines[idx];
      playTone(660, 0.08);
    });
  }
}

/* ==========================================================================
   PAGE 2: LETTER (TYPEWRITER)
   ========================================================================== */
function initLetterPage() {
  const subEl = document.getElementById("before-apology-sub");
  if (subEl) subEl.textContent = CONFIG.beforeApologyText;

  const textEl = document.getElementById("typewriter-text");
  const cursorEl = document.getElementById("typewriter-cursor");
  const skipBtn = document.getElementById("skip-typewriter-btn");
  if (!textEl || !cursorEl || !skipBtn) return;

  let charIndex = 0;
  let finished = false;
  let timer = null;

  function finish() {
    clearTimeout(timer);
    finished = true;
    textEl.textContent = CONFIG.apologyMessage;
    cursorEl.classList.add("done");
    skipBtn.style.display = "none";
  }

  function step() {
    if (finished) return;
    if (charIndex < CONFIG.apologyMessage.length) {
      const ch = CONFIG.apologyMessage[charIndex++];
      textEl.textContent += ch;
      const delay = ch === "\n" ? 75 : /[.,!?💗😭]/.test(ch) ? 50 : 13;
      timer = setTimeout(step, delay);
    } else {
      finish();
    }
  }

  skipBtn.addEventListener("click", () => {
    playTone(620, 0.08);
    finish();
  });

  setTimeout(step, 320);
}

/* ==========================================================================
   PAGE 3: MISTAKES (3 TAP-TO-FLIP CARDS)
   ========================================================================== */
function initMistakesPage() {
  const grid = document.getElementById("flip-grid");
  const progress = document.getElementById("flip-progress");
  if (!grid) return;

  const flippedSet = new Set();

  function updateProgress() {
    if (!progress) return;
    const count = flippedSet.size;
    if (count === 0) {
      progress.textContent = "0 / 3 cards opened 🥺";
    } else if (count < CONFIG.mistakes.length) {
      progress.textContent = `${count} / 3 cards opened — tap the rest too 💌`;
    } else {
      progress.textContent = "All 3 / 3 read! Thank you for understanding 💖";
    }
  }

  CONFIG.mistakes.forEach((item, idx) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "flip-card";
    card.setAttribute("aria-pressed", "false");
    card.innerHTML = `
      <div class="flip-inner">
        <div class="flip-face flip-front">
          <span class="flip-emoji">${item.emoji}</span>
          <span class="flip-title">${item.front}</span>
          <span class="flip-hint">Tap to flip 👆</span>
        </div>
        <div class="flip-face flip-back">
          <span class="flip-back-label">${item.front}</span>
          <span>${item.back}</span>
          <span class="flip-hint">Tap to flip back ↺</span>
        </div>
      </div>
    `;

    card.addEventListener("click", () => {
      const isFlipped = card.classList.toggle("flipped");
      card.setAttribute("aria-pressed", String(isFlipped));
      flippedSet.add(idx);
      playTone(isFlipped ? 660 : 480, 0.08);
      updateProgress();
    });

    grid.appendChild(card);
  });

  updateProgress();
}

/* ==========================================================================
   PAGE 4: PROMISES (ANIMATED CHECKBOXES)
   ========================================================================== */
function initPromisesPage() {
  const listEl = document.getElementById("promise-list");
  const statusEl = document.getElementById("promise-status");
  const sealAllBtn = document.getElementById("seal-all-btn");
  if (!listEl) return;

  function updateStatus() {
    const total = CONFIG.promises.length;
    const checkedCount = listEl.querySelectorAll(".promise-item.checked").length;
    if (!statusEl) return;

    if (checkedCount === 0) {
      statusEl.textContent = `0 / ${total} promises sealed 🥺`;
    } else if (checkedCount < total) {
      statusEl.textContent = `${checkedCount} / ${total} promises sealed... keep going 🤞`;
    } else {
      statusEl.textContent = `All ${total} / ${total} promises sealed! Pinky promise 💖✨`;
    }
  }

  CONFIG.promises.forEach((text) => {
    const li = document.createElement("li");
    li.className = "promise-item";
    li.tabIndex = 0;
    li.setAttribute("role", "checkbox");
    li.setAttribute("aria-checked", "false");

    li.innerHTML = `
      <span class="promise-checkbox" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <polyline points="4 13 9 18 20 6"></polyline>
        </svg>
      </span>
      <span class="promise-text">${text}</span>
    `;

    const toggle = () => {
      const checked = li.classList.toggle("checked");
      li.setAttribute("aria-checked", String(checked));
      playTone(checked ? 740 : 440, 0.09);
      updateStatus();
    };

    li.addEventListener("click", toggle);
    li.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    });

    listEl.appendChild(li);
  });

  if (sealAllBtn) {
    sealAllBtn.addEventListener("click", () => {
      listEl.querySelectorAll(".promise-item").forEach((item, i) => {
        setTimeout(() => {
          item.classList.add("checked");
          item.setAttribute("aria-checked", "true");
          playTone(580 + i * 45, 0.07);
          updateStatus();
        }, i * 90);
      });
    });
  }

  updateStatus();
}

/* ==========================================================================
   PAGE 5: FORGIVENESS ARENA + CONFETTI & HEARTS EXPLOSION + FOOTER
   ========================================================================== */
function initForgivePage() {
  const headingEl = document.getElementById("forgive-heading");
  const subEl = document.getElementById("forgive-sub");
  const yesBtn = document.getElementById("yes-btn");
  const noBtn = document.getElementById("no-btn");
  const choiceArena = document.getElementById("choice-arena");
  const dodgeNote = document.getElementById("dodge-note");
  const happyResult = document.getElementById("happy-result");
  const happyTitle = document.getElementById("happy-title");
  const happySub = document.getElementById("happy-sub");
  const bear = document.getElementById("forgive-bear");

  const footerIntro = document.getElementById("footer-intro");
  const footerSign = document.getElementById("footer-sign");
  const footerTreat = document.getElementById("footer-treat");

  if (headingEl) headingEl.textContent = CONFIG.forgiveHeading;
  if (subEl) subEl.textContent = CONFIG.forgiveSubText;
  if (yesBtn) yesBtn.textContent = CONFIG.yesButtonText;
  if (noBtn) noBtn.textContent = CONFIG.noButtonTexts[0];
  if (happyTitle) happyTitle.textContent = CONFIG.happyMessage;
  if (happySub) happySub.textContent = CONFIG.happySubMessage;
  if (footerIntro) footerIntro.textContent = CONFIG.footerIntro;
  if (footerSign) footerSign.textContent = CONFIG.footerSign;
  if (footerTreat) footerTreat.textContent = CONFIG.footerTreat;

  if (!choiceArena || !yesBtn || !noBtn) return;

  let dodgeCount = 0;
  let lastDodgeTime = 0;
  let accepted = false;

  const dodgeNotes = [
    "",
    "Wait, give me a real chance 😜",
    "I'm genuinely sorry, Rudra 🥺",
    "There's chocolate involved though 🍫",
    "Just tap Yes already, pleaseee 💕"
  ];

  function dodgeNoButton(e) {
    if (accepted) return;
    if (e) e.preventDefault();

    const now = Date.now();
    if (now - lastDodgeTime < 140) return;
    lastDodgeTime = now;

    dodgeCount++;
    playTone(390 + Math.min(dodgeCount * 25, 160), 0.07, "triangle");

    const textIdx = Math.min(dodgeCount, CONFIG.noButtonTexts.length - 1);
    noBtn.textContent = CONFIG.noButtonTexts[textIdx];

    if (dodgeNote) {
      const noteIdx = Math.min(dodgeCount, dodgeNotes.length - 1);
      dodgeNote.textContent = dodgeNotes[noteIdx];
    }

    const noScale = Math.max(0.56, 1 - dodgeCount * 0.09);
    const yesScale = Math.min(1.24, 1 + dodgeCount * 0.05);
    yesBtn.style.transform = `scale(${yesScale})`;

    if (!noBtn.classList.contains("is-dodging")) {
      noBtn.classList.add("is-dodging");
    }

    const arenaRect = choiceArena.getBoundingClientRect();
    const btnWidth = noBtn.offsetWidth * noScale;
    const btnHeight = noBtn.offsetHeight * noScale;
    const padding = 14;

    const maxLeft = Math.max(padding, arenaRect.width - btnWidth - padding);
    const maxTop = Math.max(padding, arenaRect.height - btnHeight - padding);

    const nextLeft = padding + Math.random() * (maxLeft - padding);
    let nextTop = padding + Math.random() * (maxTop - padding);
    if (dodgeCount % 2 === 1 && maxTop > 120) {
      nextTop = Math.random() < 0.5 ? padding : maxTop - 4;
    }

    noBtn.style.left = `${nextLeft}px`;
    noBtn.style.top = `${nextTop}px`;
    noBtn.style.transform = `scale(${noScale})`;
    noBtn.style.transformOrigin = "top left";
  }

  noBtn.addEventListener("mouseenter", () => {
    if (window.matchMedia("(hover: hover)").matches) dodgeNoButton();
  });
  noBtn.addEventListener("touchstart", dodgeNoButton, { passive: false });
  noBtn.addEventListener("click", dodgeNoButton);

  yesBtn.addEventListener("click", () => {
    if (accepted) return;
    accepted = true;

    playTone(523.25, 0.12);
    setTimeout(() => playTone(659.25, 0.12), 90);
    setTimeout(() => playTone(783.99, 0.18), 180);

    choiceArena.style.display = "none";
    if (dodgeNote) dodgeNote.style.display = "none";
    if (subEl) subEl.textContent = "You literally just made my day 💖";
    if (happyResult) happyResult.classList.add("show");
    if (bear) bear.classList.add("happy");

    launchCelebration();
  });
}

function launchCelebration() {
  const canvas = document.getElementById("celebration-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#ff6b9d", "#ff9f7f", "#a98bff", "#ffd166", "#62cf9d", "#ff4d8d"];
  const particles = [];

  for (let i = 0; i < 145; i++) {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.95;
    const speed = 6 + Math.random() * 11;
    particles.push({
      x: canvas.width / 2 + (Math.random() - 0.5) * 110,
      y: canvas.height * 0.62,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2,
      size: 7 + Math.random() * 8,
      color: colors[i % colors.length],
      isHeart: i % 3 === 0,
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.2,
      alpha: 1
    });
  }

  function drawHeart(x, y, size, color, rot, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    const s = size * 0.55;
    ctx.moveTo(0, s * 0.35);
    ctx.bezierCurveTo(-s, -s * 0.4, -s * 1.1, s * 0.7, 0, s * 1.35);
    ctx.bezierCurveTo(s * 1.1, s * 0.7, s, -s * 0.4, 0, s * 0.35);
    ctx.fill();
    ctx.restore();
  }

  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = 0;

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.24;
      p.vx *= 0.99;
      p.rotation += p.vRot;
      if (p.y > canvas.height * 0.75) p.alpha -= 0.014;

      if (p.alpha > 0.02 && p.y < canvas.height + 40) {
        alive++;
        if (p.isHeart) {
          drawHeart(p.x, p.y, p.size, p.color, p.rotation, p.alpha);
        } else {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
          ctx.restore();
        }
      }
    }

    if (alive > 0) {
      requestAnimationFrame(frame);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  requestAnimationFrame(frame);
}

/* ==========================================================================
   BOOT CURRENT PAGE
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initSoundToggle();
  initBackgroundFloaters();
  initPageTransitions();

  const page = document.body.dataset.page;
  if (page === "hero") initHeroPage();
  if (page === "letter") initLetterPage();
  if (page === "mistakes") initMistakesPage();
  if (page === "promises") initPromisesPage();
  if (page === "forgive") initForgivePage();
});


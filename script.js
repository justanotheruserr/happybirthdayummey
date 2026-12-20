/* ============================================================
   Interactive Romance Engine: Happy Birthday, Ummey
   ============================================================ */

(() => {
  "use strict";

  const body = document.body;
  const envelopeVeil = document.getElementById("envelope-veil");
  const openEnvelopeBtn = document.getElementById("open-envelope-btn");
  const replayEnvelopeBtn = document.getElementById("replay-envelope-btn");
  const sendHeartsBtn = document.getElementById("send-hearts-btn");
  const footerHeartsBtn = document.getElementById("footer-hearts-btn");
  const musicToggle = document.getElementById("music-toggle");

  // ------------------------------------------------------------
  // 1. Ambient Canvas: Rose Petals, Champagne Dust, Hearts & Confetti
  // ------------------------------------------------------------
  const canvas = document.getElementById("petals-canvas");
  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  const petalPalette = ["#f0c4cc", "#e4a3b1", "#f8dde2", "#d98f9e", "#e8cf9e"];
  const petals = [];
  const sparkles = [];
  const bursts = [];

  function createPetal(randomY = false) {
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -24 - Math.random() * 60,
      size: 6 + Math.random() * 9,
      speedY: 0.42 + Math.random() * 0.68,
      speedX: -0.35 + Math.random() * 0.7,
      swayOffset: Math.random() * Math.PI * 2,
      swayAmp: 0.3 + Math.random() * 0.65,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (-0.015 + Math.random() * 0.03),
      alpha: 0.32 + Math.random() * 0.38,
      color: petalPalette[Math.floor(Math.random() * petalPalette.length)]
    };
  }

  for (let i = 0; i < 24; i++) {
    petals.push(createPetal(true));
  }

  for (let i = 0; i < 18; i++) {
    sparkles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.8 + Math.random() * 1.8,
      phase: Math.random() * Math.PI * 2,
      speed: 0.012 + Math.random() * 0.02
    });
  }

  function spawnHeartBurst(originX = width / 2, originY = height * 0.55, count = 24) {
    const colors = ["#d46a7e", "#e6a3b0", "#d9b46e", "#f7dce1", "#a33c53"];
    for (let i = 0; i < count; i++) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.45;
      const speed = 2.6 + Math.random() * 5.2;
      bursts.push({
        type: Math.random() > 0.32 ? "heart" : "gold",
        x: originX + (Math.random() - 0.5) * 40,
        y: originY + (Math.random() - 0.5) * 20,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        size: 6 + Math.random() * 9,
        rot: (Math.random() - 0.5) * 0.6,
        rotSpeed: (Math.random() - 0.5) * 0.05,
        life: 1,
        decay: 0.008 + Math.random() * 0.009,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  function spawnCandleCelebration() {
    const stageRect = document.getElementById("cake-stage").getBoundingClientRect();
    const cx = stageRect.left + stageRect.width / 2;
    const cy = stageRect.top + 80;
    const colors = ["#f2d89f", "#dfbe84", "#f5d3db", "#e89bac", "#fff6e5"];
    for (let i = 0; i < 65; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.8 + Math.random() * 6.5;
      bursts.push({
        type: i % 4 === 0 ? "heart" : "gold",
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.4,
        size: 4 + Math.random() * 7,
        rot: Math.random() * Math.PI,
        rotSpeed: (Math.random() - 0.5) * 0.12,
        life: 1,
        decay: 0.006 + Math.random() * 0.006,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.moveTo(0, -p.size * 0.5);
    ctx.bezierCurveTo(p.size * 0.75, -p.size * 0.8, p.size * 0.9, p.size * 0.45, 0, p.size);
    ctx.bezierCurveTo(-p.size * 0.9, p.size * 0.45, -p.size * 0.75, -p.size * 0.8, 0, -p.size * 0.5);
    ctx.fill();
    ctx.restore();
  }

  function drawHeart(x, y, size, color, alpha, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.fillStyle = color;
    const s = size * 0.06;
    ctx.scale(s, s);
    ctx.beginPath();
    ctx.moveTo(0, 4);
    ctx.bezierCurveTo(-12, -8, -22, 6, 0, 22);
    ctx.bezierCurveTo(22, 6, 12, -8, 0, 4);
    ctx.fill();
    ctx.restore();
  }

  let tick = 0;
  function animate() {
    tick += 0.015;
    ctx.clearRect(0, 0, width, height);

    // Subtle champagne sparkles
    for (const s of sparkles) {
      s.phase += s.speed;
      const alpha = 0.14 + (Math.sin(s.phase) * 0.5 + 0.5) * 0.34;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = "#d9b97e";
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Drifting rose petals
    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(tick + p.swayOffset) * p.swayAmp;
      p.rot += p.rotSpeed;
      if (p.y > height + 30 || p.x < -40 || p.x > width + 40) {
        petals[i] = createPetal(false);
      }
      drawPetal(p);
    }

    // Interactive heart & gold bursts
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.x += b.vx;
      b.y += b.vy;
      b.vy += 0.095; // gentle gravity
      b.vx *= 0.99;
      b.rot += b.rotSpeed;
      b.life -= b.decay;
      if (b.life <= 0) {
        bursts.splice(i, 1);
        continue;
      }
      if (b.type === "heart") {
        drawHeart(b.x, b.y, b.size * 1.4, b.color, b.life, b.rot);
      } else {
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.rot);
        ctx.globalAlpha = Math.max(0, b.life);
        ctx.fillStyle = b.color;
        ctx.fillRect(-b.size * 0.45, -b.size * 0.22, b.size * 0.9, b.size * 0.44);
        ctx.restore();
      }
    }

    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);

  // ------------------------------------------------------------
  // 2. Gentle Web Audio Music-Box Melody (Zero External Files)
  // ------------------------------------------------------------
  let audioCtx = null;
  let isPlaying = false;
  let melodyTimer = null;
  let noteIdx = 0;

  // Gentle "Happy Birthday" music-box arrangement in F major (freq Hz, duration ms)
  const melody = [
    [261.63, 380], [261.63, 200], [293.66, 540], [261.63, 540], [349.23, 540], [329.63, 1020],
    [261.63, 380], [261.63, 200], [293.66, 540], [261.63, 540], [392.00, 540], [349.23, 1020],
    [261.63, 380], [261.63, 200], [523.25, 540], [440.00, 540], [349.23, 540], [329.63, 540], [293.66, 980],
    [466.16, 380], [466.16, 200], [440.00, 540], [349.23, 540], [392.00, 540], [349.23, 1280]
  ];

  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
  }

  function playMusicBoxNote(freq, durSec = 1.6, gainPeak = 0.08) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const overtone = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overGain = audioCtx.createGain();
    overGain.gain.setValueAtTime(gainPeak * 0.22, now);
    overGain.gain.exponentialRampToValueAtTime(0.0001, now + durSec * 0.65);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durSec);

    osc.connect(gain);
    overtone.connect(overGain);
    overGain.connect(audioCtx.destination);
    gain.connect(audioCtx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + durSec + 0.05);
    overtone.stop(now + durSec + 0.05);
  }

  function playWishChime() {
    ensureAudio();
    if (!audioCtx) return;
    const chimeNotes = [523.25, 659.25, 783.99, 1046.5];
    chimeNotes.forEach((n, idx) => {
      setTimeout(() => playMusicBoxNote(n, 1.9, 0.065), idx * 115);
    });
  }

  function scheduleNextNote() {
    if (!isPlaying) return;
    const [freq, dur] = melody[noteIdx];
    playMusicBoxNote(freq, 1.7, 0.075);
    noteIdx = (noteIdx + 1) % melody.length;
    melodyTimer = setTimeout(scheduleNextNote, dur);
  }

  function setMusicState(play) {
    isPlaying = play;
    musicToggle.classList.toggle("is-playing", isPlaying);
    musicToggle.setAttribute("aria-pressed", String(isPlaying));
    if (melodyTimer) {
      clearTimeout(melodyTimer);
      melodyTimer = null;
    }
    if (isPlaying) {
      ensureAudio();
      scheduleNextNote();
    }
  }

  musicToggle.addEventListener("click", () => {
    setMusicState(!isPlaying);
  });

  // ------------------------------------------------------------
  // 3. Envelope Wax-Seal Opening Ritual
  // ------------------------------------------------------------
  function openEnvelope() {
    if (envelopeVeil.classList.contains("is-open")) return;
    openEnvelopeBtn.classList.add("is-opening");
    spawnHeartBurst(width / 2, height * 0.48, 28);
    playWishChime();

    setTimeout(() => {
      envelopeVeil.classList.add("is-open");
      body.classList.remove("is-sealed");
    }, 620);
  }

  openEnvelopeBtn.addEventListener("click", openEnvelope);
  openEnvelopeBtn.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openEnvelope();
    }
  });

  replayEnvelopeBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    openEnvelopeBtn.classList.remove("is-opening");
    envelopeVeil.classList.remove("is-open");
    body.classList.add("is-sealed");
  });

  // ------------------------------------------------------------
  // 4. Send Hearts Buttons
  // ------------------------------------------------------------
  sendHeartsBtn.addEventListener("click", (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    spawnHeartBurst(r.left + r.width / 2, r.top, 26);
    playMusicBoxNote(659.25, 0.9, 0.045);
  });

  footerHeartsBtn.addEventListener("click", () => {
    spawnHeartBurst(width * 0.25, height * 0.72, 18);
    spawnHeartBurst(width * 0.5, height * 0.65, 22);
    spawnHeartBurst(width * 0.75, height * 0.72, 18);
    playWishChime();
  });

  // ------------------------------------------------------------
  // 5. Scroll Reveal Observer
  // ------------------------------------------------------------
  const reveals = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  reveals.forEach((el) => io.observe(el));

  // ------------------------------------------------------------
  // 6. Flip Cards: Reasons I Adore You
  // ------------------------------------------------------------
  const reasonCards = document.querySelectorAll(".reason-card");
  const unlockCountEl = document.getElementById("unlock-count");
  const openedSet = new Set();

  reasonCards.forEach((card, index) => {
    card.addEventListener("click", () => {
      const flipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", String(flipped));
      if (flipped) {
        openedSet.add(index);
        unlockCountEl.textContent = String(openedSet.size);
        const r = card.getBoundingClientRect();
        spawnHeartBurst(r.left + r.width / 2, r.top + r.height / 2, 10);
        playMusicBoxNote(523.25 + index * 32, 0.85, 0.04);
      }
    });
  });

  // ------------------------------------------------------------
  // 7. Interactive Birthday Candles Ritual
  // ------------------------------------------------------------
  const cakeStage = document.getElementById("cake-stage");
  const candles = Array.from(document.querySelectorAll(".candle"));
  const blowBtn = document.getElementById("blow-candles-btn");
  const relightBtn = document.getElementById("relight-btn");
  const wishReveal = document.getElementById("wish-reveal");

  function extinguishCandle(candle) {
    if (!candle.classList.contains("is-lit")) return;
    candle.classList.remove("is-lit");
    candle.classList.remove("was-blown");
    // Force reflow to restart smoke animation cleanly
    void candle.offsetWidth;
    candle.classList.add("was-blown");
  }

  function checkAllOut() {
    const anyLit = candles.some((c) => c.classList.contains("is-lit"));
    if (!anyLit) {
      cakeStage.classList.add("all-out");
      wishReveal.classList.add("is-visible");
      blowBtn.classList.add("is-hidden");
      relightBtn.classList.remove("is-hidden");
      spawnCandleCelebration();
      playWishChime();
    }
  }

  candles.forEach((candle) => {
    candle.addEventListener("click", () => {
      extinguishCandle(candle);
      checkAllOut();
    });
  });

  blowBtn.addEventListener("click", () => {
    candles.forEach((c, idx) => {
      setTimeout(() => {
        extinguishCandle(c);
        if (idx === candles.length - 1) {
          checkAllOut();
        }
      }, idx * 140);
    });
  });

  relightBtn.addEventListener("click", () => {
    candles.forEach((c) => {
      c.classList.add("is-lit");
      c.classList.remove("was-blown");
    });
    cakeStage.classList.remove("all-out");
    wishReveal.classList.remove("is-visible");
    blowBtn.classList.remove("is-hidden");
    relightBtn.classList.add("is-hidden");
  });

  // ------------------------------------------------------------
  // 8. Secret Birthday Wish Keeper (localStorage)
  // ------------------------------------------------------------
  const WISH_STORAGE_KEY = "ummey_birthday_wish_2026";
  const wishForm = document.getElementById("wish-form");
  const wishInput = document.getElementById("wish-input");
  const savedWishDisplay = document.getElementById("saved-wish-display");

  function renderSavedWish(text) {
    if (!text) {
      savedWishDisplay.textContent = "";
      return;
    }
    savedWishDisplay.textContent = `Sealed with love, “${text}”`;
  }

  try {
    const existing = localStorage.getItem(WISH_STORAGE_KEY);
    if (existing) renderSavedWish(existing);
  } catch {
    // Ignore storage restriction errors gracefully
  }

  wishForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = wishInput.value.trim();
    if (!val) return;
    try {
      localStorage.setItem(WISH_STORAGE_KEY, val);
    } catch {
      // Ignore storage restriction errors gracefully
    }
    renderSavedWish(val);
    wishInput.value = "";
    const r = wishForm.getBoundingClientRect();
    spawnHeartBurst(r.left + r.width / 2, r.top, 20);
    playWishChime();
  });

  // ------------------------------------------------------------
  // 9. Prevent text selection, right click and copy shortcuts
  //    (except inside the birthday wish input field)
  // ------------------------------------------------------------
  function isEditableTarget(target) {
    return target instanceof HTMLElement && Boolean(target.closest("input, textarea"));
  }

  ["copy", "cut", "selectstart", "contextmenu", "dragstart"].forEach((evt) => {
    document.addEventListener(evt, (e) => {
      if (!isEditableTarget(e.target)) {
        e.preventDefault();
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (isEditableTarget(e.target)) return;
    if ((e.ctrlKey || e.metaKey) && ["c", "x", "a", "s"].includes(e.key.toLowerCase())) {
      e.preventDefault();
    }
  });
})();

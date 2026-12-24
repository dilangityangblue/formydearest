const bgLayer = document.getElementById("bgLayer");
const boomLayer = document.getElementById("boomLayer");
const flashOverlay = document.getElementById("flashOverlay");
const card = document.getElementById("card");
const tapCta = document.getElementById("tapCta");
const scrollableSlide = document.getElementById("scrollableSlide");
const slides = document.querySelectorAll(".slide");
const segments = document.querySelectorAll(".progress-segment");
const slideCounter = document.getElementById("slideCounter");
const audio = document.getElementById("bgMusic");
const audioToggle = document.getElementById("audioToggle");
const playIcon = document.getElementById("playIcon");
const pauseIcon = document.getElementById("pauseIcon");

// Gelembung halus
for (let i = 0; i < 12; i++) {
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  const size = 22 + Math.random() * 52;
  bubble.style.width = `${size}px`;
  bubble.style.height = `${size}px`;
  bubble.style.left = `${Math.random() * 92}%`;
  bubble.style.animationDuration = `${9 + Math.random() * 8}s`;
  bubble.style.animationDelay = `${Math.random() * 6}s`;
  bgLayer.appendChild(bubble);
}

// Butiran salju lembut
for (let i = 0; i < 28; i++) {
  const dot = document.createElement("div");
  dot.className = "snow-dot";
  const size = 3 + Math.random() * 5;
  dot.style.width = `${size}px`;
  dot.style.height = `${size}px`;
  dot.style.left = `${Math.random() * 100}%`;
  dot.style.animationDuration = `${6 + Math.random() * 7}s`;
  dot.style.animationDelay = `${Math.random() * 6}s`;
  bgLayer.appendChild(dot);
}

// Emoji salju lembut
for (let i = 0; i < 11; i++) {
  const snow = document.createElement("div");
  snow.className = "snow-emoji";
  snow.textContent = "❄️";
  snow.style.fontSize = `${13 + Math.random() * 10}px`;
  snow.style.left = `${Math.random() * 95}%`;
  snow.style.animationDuration = `${7 + Math.random() * 7}s`;
  snow.style.animationDelay = `${Math.random() * 6}s`;
  bgLayer.appendChild(snow);
}

// Efek bunyi "pluk" lembut menggunakan Web Audio API
let audioCtx = null;
function playPlukSound() {
  try {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(620, now + 0.085);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.28, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + 0.15);
  } catch (err) {
    // Abaikan jika browser memblokir Web Audio
  }
}

// Ledakan manik-manik "BOOM" + denyut halus (soft pulse)
function triggerBoomSurprise(originX, originY) {
  const rect = card.getBoundingClientRect();
  const x = originX ?? rect.width / 2;
  const y = originY ?? rect.height - 45;

  // 1. Kilatan cahaya & soft pulse (getaran halus)
  flashOverlay.classList.remove("active");
  void flashOverlay.offsetWidth;
  flashOverlay.classList.add("active");

  card.classList.remove("soft-pulse");
  void card.offsetWidth;
  card.classList.add("soft-pulse");

  // 2. Gelombang kejut melingkar
  for (let r = 0; r < 2; r++) {
    const ring = document.createElement("div");
    ring.className = "boom-ring";
    ring.style.left = `${x}px`;
    ring.style.top = `${y}px`;
    ring.style.animationDelay = `${r * 0.1}s`;
    boomLayer.appendChild(ring);
    setTimeout(() => ring.remove(), 800);
  }

  // 3. Manik-manik & pita warna-warni + baby blue
  const colors = ["#5dade2", "#85c1e9", "#f7dc6f", "#f1948a", "#82e0aa", "#d7bde2", "#ffffff"];
  for (let i = 0; i < 36; i++) {
    const confetti = document.createElement("div");
    confetti.className = "boom-confetti";
    const angle = -Math.PI + Math.random() * Math.PI * 2;
    const distance = 85 + Math.random() * 195;
    const isRibbon = i % 2 === 0;

    confetti.style.width = isRibbon ? `${6 + Math.random() * 5}px` : `${7 + Math.random() * 5}px`;
    confetti.style.height = isRibbon ? `${12 + Math.random() * 8}px` : `${7 + Math.random() * 5}px`;
    confetti.style.borderRadius = isRibbon ? "3px" : "50%";
    confetti.style.left = `${x}px`;
    confetti.style.top = `${y}px`;
    confetti.style.background = colors[i % colors.length];
    confetti.style.boxShadow = `0 0 8px ${colors[i % colors.length]}`;
    confetti.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    confetti.style.setProperty("--dy", `${Math.sin(angle) * distance - 55}px`);
    confetti.style.setProperty("--rot", `${(Math.random() - 0.5) * 720}deg`);

    boomLayer.appendChild(confetti);
    setTimeout(() => confetti.remove(), 980);
  }

  // 4. Emoji Natal kejutan
  const surpriseEmojis = ["🎄", "🎅", "❄️", "🎁", "✨", "🎉"];
  for (let i = 0; i < 12; i++) {
    const emojiEl = document.createElement("div");
    emojiEl.className = "boom-emoji";
    emojiEl.textContent = surpriseEmojis[i % surpriseEmojis.length];
    const angle = -Math.PI * 0.9 + (Math.PI * 0.8 * i) / 11;
    const distance = 110 + Math.random() * 165;

    emojiEl.style.left = `${x}px`;
    emojiEl.style.top = `${y}px`;
    emojiEl.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    emojiEl.style.setProperty("--dy", `${Math.sin(angle) * distance - 30}px`);
    emojiEl.style.setProperty("--rot", `${(Math.random() - 0.5) * 360}deg`);

    boomLayer.appendChild(emojiEl);
    setTimeout(() => emojiEl.remove(), 980);
  }
}

let currentSlide = 0;

function updateSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle("active", i === currentSlide));
  segments.forEach((seg, i) => {
    seg.classList.remove("active", "done");
    if (i < currentSlide) seg.classList.add("done");
    if (i === currentSlide) seg.classList.add("active");
  });
  slideCounter.textContent = `${currentSlide + 1} / ${slides.length}`;

  // Reset posisi scroll ke atas saat masuk Slide 2
  if (currentSlide === 1 && scrollableSlide) {
    scrollableSlide.scrollTop = 0;
  }
}

function advanceSlide(originX, originY) {
  const nextIndex = (currentSlide + 1) % slides.length;
  playPlukSound();

  // Ledakan manik-manik aktif kecuali saat menuju Slide ke-3 (index 2)
  if (nextIndex !== 2) {
    triggerBoomSurprise(originX, originY);
  }

  updateSlide(nextIndex);
}

// Klik tombol "Tekan ini untuk lanjut"
tapCta.addEventListener("click", (e) => {
  e.stopPropagation();
  const cardRect = card.getBoundingClientRect();
  const btnRect = tapCta.getBoundingClientRect();
  const originX = btnRect.left - cardRect.left + btnRect.width / 2;
  const originY = btnRect.top - cardRect.top + btnRect.height / 2;

  advanceSlide(originX, originY);
});

// Klik area kartu (kecuali tombol audio, tombol lanjut, dan area scroll foto di Slide 2)
card.addEventListener("click", (e) => {
  if (
    e.target.closest("#audioToggle") ||
    e.target.closest("#tapCta") ||
    e.target.closest("#scrollableSlide")
  ) {
    return;
  }
  const rect = card.getBoundingClientRect();
  advanceSlide(e.clientX - rect.left, e.clientY - rect.top);
});

function syncAudioIcon() {
  const isPaused = audio.paused;
  playIcon.style.display = isPaused ? "block" : "none";
  pauseIcon.style.display = isPaused ? "none" : "block";
}

audioToggle.addEventListener("click", (e) => {
  e.stopPropagation();
  if (audio.paused) {
    audio.play().catch(() => {});
  } else {
    audio.pause();
  }
  syncAudioIcon();
});

audio.play().then(syncAudioIcon).catch(syncAudioIcon);
document.addEventListener(
  "pointerdown",
  () => {
    if (audio.paused) {
      audio.play().then(syncAudioIcon).catch(() => {});
    }
  },
  { once: true }
);

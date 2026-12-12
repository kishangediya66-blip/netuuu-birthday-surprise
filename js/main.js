document.documentElement.classList.add("js");

const loadingScreen = document.getElementById("loadingScreen");
const heartsLayer = document.getElementById("heartsLayer");
const particlesLayer = document.getElementById("particlesLayer");
const musicToggle = document.getElementById("musicToggle");
const bgMusic = document.getElementById("bgMusic");

window.addEventListener("load", () => {
  window.setTimeout(() => {
    loadingScreen?.classList.add("loaded");
  }, 700);
});

window.setTimeout(() => {
  loadingScreen?.classList.add("loaded");
}, 2200);

function createHearts() {
  if (!heartsLayer) return;
  const heartCount = window.innerWidth < 600 ? 8 : 13;

  for (let i = 0; i < heartCount; i += 1) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = "♥";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${10 + Math.random() * 13}px`;
    heart.style.setProperty("--duration", `${10 + Math.random() * 10}s`);
    heart.style.setProperty("--drift", `${-70 + Math.random() * 140}px`);
    heart.style.animationDelay = `${Math.random() * -20}s`;
    heartsLayer.appendChild(heart);
  }
}

function createParticles() {
  if (!particlesLayer) return;
  const particleCount = window.innerWidth < 600 ? 24 : 42;

  for (let i = 0; i < particleCount; i += 1) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.setProperty("--size", `${1 + Math.random() * 2.2}px`);
    particle.style.setProperty("--opacity", `${0.12 + Math.random() * 0.42}`);
    particle.style.setProperty("--duration", `${3 + Math.random() * 7}s`);
    particle.style.setProperty("--drift", `${-18 + Math.random() * 36}px`);
    particle.style.animationDelay = `${Math.random() * -8}s`;
    particlesLayer.appendChild(particle);
  }
}

musicToggle?.addEventListener("click", async () => {
  if (!bgMusic) return;

  if (bgMusic.paused) {
    try {
      await bgMusic.play();
      musicToggle.classList.add("playing");
      musicToggle.setAttribute("aria-pressed", "true");
      musicToggle.setAttribute("aria-label", "Pause background music");
    } catch (_error) {
      musicToggle.classList.remove("playing");
    }
  } else {
    bgMusic.pause();
    musicToggle.classList.remove("playing");
    musicToggle.setAttribute("aria-pressed", "false");
    musicToggle.setAttribute("aria-label", "Play background music");
  }
});

document.querySelectorAll("a[href]").forEach((link) => {
  if (link.hostname && link.hostname !== window.location.hostname) return;

  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("mailto:")) return;
  });
});

createHearts();
createParticles();

const revealCards = document.querySelectorAll(".reveal-card");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  revealCards.forEach((card, index) => {
    card.style.transitionDelay = `${Math.min(index * 90, 360)}ms`;
    revealObserver.observe(card);
  });
} else {
  revealCards.forEach((card) => card.classList.add("visible"));
}

const typewriter = document.getElementById("typewriter");
if (typewriter) {
  const text = typewriter.dataset.text || "";
  let index = 0;
  window.setTimeout(() => {
    const typing = window.setInterval(() => {
      typewriter.textContent += text.charAt(index);
      index += 1;
      if (index >= text.length) window.clearInterval(typing);
    }, 34);
  }, 1050);
}

const envelope = document.getElementById("envelope");
envelope?.addEventListener("click", () => {
  const isOpen = envelope.classList.toggle("open");
  envelope.setAttribute("aria-expanded", String(isOpen));
  envelope.setAttribute("aria-label", isOpen ? "Close the love letter" : "Open the love letter");
});

function createConfetti(amount = 110) {
  const layer = document.getElementById("confettiLayer");
  if (!layer) return;
  const colors = ["#ff69b4", "#ffb6d9", "#fff5a8", "#c96fc0", "#ffffff"];

  for (let i = 0; i < amount; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.setProperty("--confetti", colors[i % colors.length]);
    piece.style.setProperty("--fall", `${3.2 + Math.random() * 3}s`);
    piece.style.setProperty("--confetti-drift", `${-120 + Math.random() * 240}px`);
    piece.style.animationDelay = `${Math.random() * 1.2}s`;
    piece.style.transform = `rotate(${Math.random() * 180}deg)`;
    layer.appendChild(piece);
  }

  window.setTimeout(() => {
    layer.replaceChildren();
  }, 8000);
}

const blowButton = document.getElementById("blowButton");
blowButton?.addEventListener("click", () => {
  const candles = document.querySelector(".candles");
  if (!candles || candles.classList.contains("off")) return;

  candles.classList.add("off");
  candles.querySelectorAll("i").forEach((candle) => {
    const smoke = document.createElement("span");
    smoke.className = "smoke";
    candle.appendChild(smoke);
  });
  blowButton.classList.add("done");
  blowButton.querySelector("span").textContent = "Your wish is on its way";
  createConfetti(150);
});

function startFireworks() {
  const canvas = document.getElementById("fireworksCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let particles = [];
  let width = 0;
  let height = 0;

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function burst() {
    const x = 80 + Math.random() * (width - 160);
    const y = 80 + Math.random() * (height * 0.48);
    const color = ["#ff69b4", "#ffb6d9", "#ffd4e6", "#c96fc0"][Math.floor(Math.random() * 4)];
    for (let i = 0; i < 34; i += 1) {
      const angle = (Math.PI * 2 * i) / 34;
      const speed = 1.2 + Math.random() * 2.8;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 70 + Math.random() * 35,
        color
      });
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = "lighter";
    particles.forEach((particle) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += 0.018;
      particle.life -= 1;
      ctx.globalAlpha = Math.max(particle.life / 100, 0);
      ctx.fillStyle = particle.color;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, 1.5, 0, Math.PI * 2);
      ctx.fill();
    });
    particles = particles.filter((particle) => particle.life > 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
    window.requestAnimationFrame(animate);
  }

  resize();
  window.addEventListener("resize", resize);
  window.setTimeout(() => createConfetti(130), 350);
  window.setInterval(burst, 1100);
  animate();
}

startFireworks();

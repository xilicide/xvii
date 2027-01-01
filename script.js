// Mobile menu
const menu = document.getElementById("menu");
const topnav = document.getElementById("topnav");

menu.addEventListener("click", () => topnav.classList.toggle("open"));
topnav.addEventListener("click", (event) => {
  if (event.target.tagName === "A") topnav.classList.remove("open");
});

// Reveal on scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Copy Telegram
const copyButton = document.getElementById("copyTg");
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(copyButton.dataset.copy);
    copyButton.textContent = "СКОПИРОВАНО ✓";
  } catch {
    copyButton.textContent = copyButton.dataset.copy.toUpperCase();
  }
  setTimeout(() => (copyButton.textContent = "СКОПИРОВАТЬ TG"), 2000);
});

// Year
document.getElementById("year").textContent = new Date().getFullYear();

// Typographic spiral canvas
function initSpiral(id, source, speed) {
  const canvas = document.getElementById(id);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let W = 0;
  let H = 0;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = rect.width;
    H = rect.height;
    canvas.width = Math.max(1, W * dpr);
    canvas.height = Math.max(1, H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  const chars = source.repeat(8).split("");
  let angle = 0;

  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    ctx.translate(W / 2, H / 2);
    const pulse = 1 + Math.sin(angle * 16) * 0.012;
    ctx.scale(pulse, pulse);
    ctx.rotate(angle);
    ctx.font = "10px Consolas, 'Courier New', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const maxRadius = Math.min(W, H) * 0.47;
    chars.forEach((ch, i) => {
      const t = i / chars.length;
      const r = 8 + t * maxRadius;
      const a = t * Math.PI * 24;
      ctx.save();
      ctx.translate(Math.cos(a) * r, Math.sin(a) * r);
      ctx.rotate(a + Math.PI / 2);
      const alpha = 0.12 + (1 - t) * 0.55;
      ctx.fillStyle = `rgba(235,235,235,${alpha})`;
      ctx.fillText(ch, 0, 0);
      ctx.restore();
    });
    ctx.restore();

    angle += speed;
    requestAnimationFrame(draw);
  }
  draw();
}

initSpiral(
  "spiral",
  "XVII САЙТЫ БОТЫ КОД HTML CSS JS PYTHON CLOUDFLARE ПАРОЛИ ДИЗАЙН АДАПТИВ ",
  0.002
);
initSpiral(
  "spiral2",
  "XVII TELEGRAM СВЯЗЬ ПРОЕКТ ЗАКАЗ КОД САЙТ БОТ ОТВЕЧАЮ БЫСТРО ",
  -0.0024
);

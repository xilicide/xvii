// Typographic spiral — dark ink print on paper
// Based on the original initSpiral, one spiral, light and smooth.

(function () {
  "use strict";

  const canvas = document.getElementById("spiral");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let W = 0;
  let H = 0;
  let angle = 0;

  const source = "XVII САЙТЫ БОТЫ КОД HTML CSS JS PYTHON CLOUDFLARE ";
  const chars = source.repeat(5).split("");

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(1, rect.width);
    H = Math.max(1, rect.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (reduce) draw();
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.rotate(angle);
    ctx.font = '11px Georgia, "Times New Roman", serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const maxRadius = Math.min(W, H) * 0.46;
    for (let i = 0; i < chars.length; i++) {
      const t = i / chars.length;
      const r = 8 + t * maxRadius;
      const a = t * Math.PI * 24;
      ctx.save();
      ctx.translate(Math.cos(a) * r, Math.sin(a) * r);
      ctx.rotate(a + Math.PI / 2);
      const alpha = 0.14 + (1 - t) * 0.62;
      ctx.fillStyle = "rgba(236, 233, 225, " + alpha + ")";
      ctx.fillText(chars[i], 0, 0);
      ctx.restore();
    }
    ctx.restore();

    if (!reduce) {
      angle += 0.0018;
      requestAnimationFrame(draw);
    }
  }

  resize();
  window.addEventListener("resize", resize);
  draw();
})();

// Copy Telegram nickname
const copyButton = document.getElementById("copyTg");
if (copyButton) {
  const label = copyButton.textContent;
  copyButton.addEventListener("click", async () => {
    const value = copyButton.dataset.copy || "";
    try {
      await navigator.clipboard.writeText(value);
      copyButton.textContent = "Скопировано";
      setTimeout(() => { copyButton.textContent = label; }, 1600);
    } catch {
      copyButton.textContent = label;
    }
  });
}

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

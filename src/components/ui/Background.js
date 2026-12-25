import React, { useEffect, useRef } from "react";

const rgb = (hex) => {
  const h = hex.trim().replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

function Background() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -9999, y: -9999 };
    let w = 0, h = 0, dpr = 1, raf = 0, nodes = [], colors = [[139, 140, 255], [45, 212, 191]];

    const readColors = () => {
      const s = getComputedStyle(document.documentElement);
      colors = [rgb(s.getPropertyValue("--accent")), rgb(s.getPropertyValue("--accent-2"))];
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(90, Math.max(28, (w * h) / 16000)));
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: 1.4 + Math.random() * 1.6,
        c: i % 2,
      }));
    };

    const LINK = 150;
    const FEATHER = 90;
    const MIN_VISIBLE = 0.1;
    // Fade the network smoothly near the hero text so it stays readable (no overlay box).
    const fadeAt = (rect, x, y) => {
      if (!rect) return 1;
      const dx = Math.max(rect.left - x, 0, x - rect.right);
      const dy = Math.max(rect.top - y, 0, y - rect.bottom);
      const t = Math.min(1, Math.hypot(dx, dy) / FEATHER);
      return MIN_VISIBLE + (1 - MIN_VISIBLE) * t * t * (3 - 2 * t);
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const copy = document.querySelector(".hero-copy");
      const rect = copy ? copy.getBoundingClientRect() : null;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!reduced) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > w) a.vx *= -1;
          if (a.y < 0 || a.y > h) a.vy *= -1;
          const dx = a.x - mouse.x, dy = a.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 22500) {
            const f = (1 - Math.sqrt(d2) / 150) * 0.6;
            a.x += (dx / (Math.sqrt(d2) || 1)) * f;
            a.y += (dy / (Math.sqrt(d2) || 1)) * f;
          }
        }
        const [r, g, b] = colors[a.c];
        ctx.fillStyle = `rgba(${r},${g},${b},0.85)`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, 6.2832);
        ctx.fill();
        for (let j = i + 1; j < nodes.length; j++) {
          const o = nodes[j];
          const dx = a.x - o.x, dy = a.y - o.y;
          const d = dx * dx + dy * dy;
          if (d < LINK * LINK) {
            ctx.strokeStyle = `rgba(${r},${g},${b},${(1 - Math.sqrt(d) / LINK) * 0.38})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(o.x, o.y);
            ctx.stroke();
          }
        }
        const mx = a.x - mouse.x, my = a.y - mouse.y;
        const md = Math.sqrt(mx * mx + my * my);
        if (md < 180) {
          ctx.strokeStyle = `rgba(${r},${g},${b},${(1 - md / 180) * 0.6})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
    };

    const loop = () => {
      draw();
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      if (reduced) draw();
      else raf = requestAnimationFrame(loop);
    };
    const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const onLeave = () => { mouse.x = mouse.y = -9999; };
    const onVis = () => (document.hidden ? cancelAnimationFrame(raf) : start());
    const onResize = () => { resize(); if (reduced) draw(); };
    // Dim the colour glow while the hero is on screen, easing back to full strength as you scroll.
    const onScroll = () => {
      const t = Math.min(1, window.scrollY / (window.innerHeight * 0.7));
      document.documentElement.style.setProperty("--glow-k", (0.4 + 0.6 * t).toFixed(3));
    };

    readColors();
    resize();
    start();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const mo = new MutationObserver(() => { readColors(); if (reduced) draw(); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.style.removeProperty("--glow-k");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div className="bg-fx" aria-hidden="true">
      <span />
      <span />
      <span />
      <canvas ref={canvasRef} />
    </div>
  );
}

export default Background;

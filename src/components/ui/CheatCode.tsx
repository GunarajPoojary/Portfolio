"use client";

import { useEffect } from "react";

const SEQUENCE = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
const COLORS = ["lime", "ember", "pink", "teal", "bone"];

function celebrate() {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.textContent = "Cheat code unlocked! +30 lives";
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const wrap = document.createElement("div");
  wrap.className = "confetti";
  wrap.setAttribute("aria-hidden", "true");
  for (let i = 0; i < 48; i++) {
    const piece = document.createElement("i");
    piece.style.cssText =
      `left:${Math.random() * 100}%;background:var(--${COLORS[i % COLORS.length]});` +
      `--dx:${Math.random() * 160 - 80}px;--r:${Math.random() * 720 - 360}deg;` +
      `--t:${1.8 + Math.random() * 1.4}s;--d:${Math.random() * 0.5}s`;
    wrap.appendChild(piece);
  }
  document.body.appendChild(wrap);
  setTimeout(() => wrap.remove(), 4200);
}

/** Easter egg: the Konami code (↑ ↑ ↓ ↓ ← → ← → B A) throws confetti. Renders nothing. */
export function CheatCode() {
  useEffect(() => {
    let pos = 0;
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      pos = k === SEQUENCE[pos] ? pos + 1 : k === SEQUENCE[0] ? 1 : 0;
      if (pos === SEQUENCE.length) {
        pos = 0;
        celebrate();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return null;
}

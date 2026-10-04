"use client";

import { useEffect } from "react";
import rough from "roughjs";

/**
 * Upgrades every `.sk` / `.f` element with a hand-drawn rough.js border + fill.
 * Until this runs (SSR, first paint, or JS disabled) the CSS `::before` fallback
 * in globals.css is shown, so nothing looks broken.
 */
export function RoughBoxes() {
  useEffect(() => {
    const G = rough.generator();
    const root = document.documentElement;
    const SEL = ".sk,.f";
    const seeds = new WeakMap<Element, number>();
    const tracked = new WeakSet<Element>();
    let counter = 0;

    const roundedRect = (w: number, h: number, r: number) =>
      `M${r} 0H${w - r}Q${w} 0 ${w} ${r}V${h - r}Q${w} ${h} ${w - r} ${h}H${r}Q0 ${h} 0 ${h - r}V${r}Q0 0 ${r} 0Z`;

    function draw(el: HTMLElement) {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      if (w < 4 || h < 4) return;

      el.querySelector(":scope > svg.rg")?.remove();

      const cs = getComputedStyle(root);
      const ink = cs.getPropertyValue("--ink").trim();
      const card = cs.getPropertyValue("--card").trim();
      const c = el.classList;
      const solid = c.contains("ink") || c.contains("on");

      let seed = seeds.get(el);
      if (!seed) {
        seed = ++counter * 7 + 3;
        seeds.set(el, seed);
      }

      const path = roundedRect(w - 6, h - 6, Math.min(9, h / 3));
      const base = {
        seed,
        roughness: h < 50 ? 0.8 : 1.5,
        bowing: h < 50 ? 1 : 1.8,
      };
      const parts: string[] = [];
      const add = (o: Record<string, unknown>) => {
        const opts = { ...base, ...o } as Parameters<typeof G.path>[1];
        G.toPaths(G.path(path, opts)).forEach((p) => {
          parts.push(
            `<path d="${p.d}" fill="${p.fill || "none"}" stroke="${p.stroke || "none"}" stroke-width="${p.strokeWidth}" stroke-linecap="round" stroke-linejoin="round"/>`
          );
        });
      };

      add({ fill: solid ? ink : card, fillStyle: "solid", stroke: "none" });
      if (!solid) {
        if (c.contains("hach")) {
          add({
            fill: ink,
            fillStyle: "hachure",
            hachureGap: h < 70 ? 16 : 9,
            fillWeight: 1.1,
            hachureAngle: -45,
            stroke: "none",
          });
        } else if (c.contains("dots")) {
          add({ fill: ink, fillStyle: "dots", hachureGap: 11, fillWeight: 2, stroke: "none" });
        }
      }
      add({ stroke: ink, strokeWidth: h < 50 ? 1.8 : 2.4, fill: "none" });

      el.insertAdjacentHTML(
        "afterbegin",
        `<svg class="rg" viewBox="-3 -3 ${w} ${h}" aria-hidden="true">${parts.join("")}</svg>`
      );
    }

    const resizeObserver = new ResizeObserver((entries) => {
      entries.forEach((e) => draw(e.target as HTMLElement));
    });
    const classObserver = new MutationObserver((mutations) => {
      mutations.forEach((m) => draw(m.target as HTMLElement));
    });

    function scan() {
      document.querySelectorAll<HTMLElement>(SEL).forEach((el) => {
        if (tracked.has(el)) return;
        tracked.add(el);
        resizeObserver.observe(el);
        classObserver.observe(el, { attributes: true, attributeFilter: ["class"] });
        draw(el);
      });
    }

    // Pick up elements added later (route changes, filters, expanded lists).
    let raf = 0;
    const domObserver = new MutationObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(scan);
    });

    root.classList.add("rj");
    scan();
    domObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(raf);
      domObserver.disconnect();
      resizeObserver.disconnect();
      classObserver.disconnect();
      root.classList.remove("rj");
      document.querySelectorAll("svg.rg").forEach((n) => n.remove());
    };
  }, []);

  return null;
}

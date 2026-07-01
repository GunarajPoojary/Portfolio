"use client";

import { useEffect, useRef } from "react";

export function FilmStrip() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 80; i++) {
      const s = document.createElement("span");
      frag.appendChild(s);
    }
    ref.current.appendChild(frag);
  }, []);

  return <div ref={ref} className="filmstrip" aria-hidden="true" />;
}

/**
 * Hidden SVG with the hand-drawn "wobble" filter (#rough) used by every box,
 * and the little monster (#mon) used as a placeholder card picture.
 */
export function SketchDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="2" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="4" />
      </filter>
      <symbol id="mon" viewBox="0 0 100 100">
        <path d="M8 56C4 24 28 6 50 6s46 18 42 50z" fill="currentColor" stroke="#1b0f1f" strokeWidth="4" strokeLinejoin="round" />
        <circle cx="28" cy="28" r="6" style={{ fill: "var(--card)" }} stroke="#1b0f1f" strokeWidth="3" />
        <circle cx="70" cy="22" r="4" style={{ fill: "var(--card)" }} stroke="#1b0f1f" strokeWidth="3" />
        <path d="M28 54h44v26c0 10-9 16-22 16s-22-6-22-16z" style={{ fill: "var(--card)" }} stroke="#1b0f1f" strokeWidth="4" strokeLinejoin="round" />
        <circle cx="50" cy="68" r="12" fill="#fff" stroke="#1b0f1f" strokeWidth="3" />
        <circle cx="53" cy="70" r="5.5" fill="#1b0f1f" />
        <path d="M38 87q12 8 24 0" fill="none" stroke="#1b0f1f" strokeWidth="3" strokeLinecap="round" />
      </symbol>
    </svg>
  );
}

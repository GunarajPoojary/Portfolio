export function SketchDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="2" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="4" />
      </filter>
      <symbol id="mon" viewBox="0 0 100 100">
        <path d="M50 30V20q0-6 8-8t8-8" fill="none" stroke="#1b0f1f" strokeWidth="4" strokeLinecap="round" />
        <path d="M30 28h40c16 0 24 16 26 38 2 16-4 24-12 24-9 0-13-12-22-16H38c-9 4-13 16-22 16-8 0-14-8-12-24 2-22 10-38 26-38z" fill="currentColor" stroke="#1b0f1f" strokeWidth="4" strokeLinejoin="round" />
        <path d="M24 42h8v8h8v8h-8v8h-8v-8h-8v-8h8z" style={{ fill: "var(--card)" }} stroke="#1b0f1f" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="70" cy="43" r="5.5" style={{ fill: "var(--card)" }} stroke="#1b0f1f" strokeWidth="3" />
        <circle cx="70" cy="65" r="5.5" style={{ fill: "var(--card)" }} stroke="#1b0f1f" strokeWidth="3" />
        <circle cx="59" cy="54" r="5.5" style={{ fill: "var(--card)" }} stroke="#1b0f1f" strokeWidth="3" />
        <circle cx="81" cy="54" r="5.5" style={{ fill: "var(--card)" }} stroke="#1b0f1f" strokeWidth="3" />
      </symbol>
    </svg>
  );
}
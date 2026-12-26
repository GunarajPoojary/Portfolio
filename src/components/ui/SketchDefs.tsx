export function SketchDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="2" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="4" />
      </filter>
      <symbol id="mon" viewBox="0 0 100 100">
        <ellipse cx="50" cy="94" rx="36" ry="3.5" fill="#1b0f1f" opacity="0.25" />
        <path d="M50 30v-7q0-5 7-6t8-7" fill="none" stroke="#1b0f1f" strokeWidth="4" strokeLinecap="round" />
        <rect x="61" y="4" width="9" height="7" rx="2" fill="#f2c14e" stroke="#1b0f1f" strokeWidth="2.5" />
        <path d="M18 34q2-12 14-12h8v10zM82 34q-2-12-14-12h-8v10z" fill="#f2c14e" stroke="#1b0f1f" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M30 28h40c16 0 24 16 26 38 2 16-4 24-12 24-9 0-13-12-22-16H38c-9 4-13 16-22 16-8 0-14-8-12-24 2-22 10-38 26-38z" fill="#5b6ee1" stroke="#1b0f1f" strokeWidth="4" strokeLinejoin="round" />
        <path d="M94 66c2 13-3 21-10 21-8 0-12-12-22-16H38c-10 4-14 16-22 16-7 0-12-8-10-21 3 10 8 12 13 10 6-3 10-9 18-10h26c8 1 12 7 18 10 5 2 10 0 13-10z" fill="#1b0f1f" opacity="0.2" />
        <path d="M13 50q4-16 17-18h12M87 50q-4-16-17-18h-6" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />
        <circle cx="28" cy="50" r="15" fill="#1b0f1f" opacity="0.15" />
        <path d="M24 38h8v8h8v8h-8v8h-8v-8h-8v-8h8z" fill="#f2c14e" stroke="#1b0f1f" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="28" cy="50" r="2" fill="#1b0f1f" />
        <circle cx="72" cy="48" r="15" fill="#1b0f1f" opacity="0.15" />
        <g stroke="#1b0f1f" strokeWidth="2.5">
          <circle cx="72" cy="39" r="4.8" fill="#4ecb71" />
          <circle cx="72" cy="57" r="4.8" fill="#4fc3f7" />
          <circle cx="63" cy="48" r="4.8" fill="#f78fb3" />
          <circle cx="81" cy="48" r="4.8" fill="#ff5c5c" />
        </g>
        <path d="M70.3 37.3l3.4 3.4m0-3.4l-3.4 3.4M70 57h4M63 46v4M79.2 48a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0" fill="none" stroke="#1b0f1f" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M42 39h5M53 39h5" stroke="#1b0f1f" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="49" cy="49" r="2.5" fill="#4ecb71" stroke="#1b0f1f" strokeWidth="1.5" />
        <g stroke="#1b0f1f">
          <circle cx="40" cy="67" r="6" fill="#1b0f1f" strokeWidth="2" />
          <circle cx="59" cy="67" r="6" fill="#1b0f1f" strokeWidth="2" />
          <circle cx="40" cy="66" r="3.5" fill="#ff5c5c" strokeWidth="1.5" />
          <circle cx="59" cy="66" r="3.5" fill="#ff5c5c" strokeWidth="1.5" />
        </g>
        <path d="M13 70l5 5M11 76l4 4M87 70l-5 5M89 76l-4 4" stroke="#1b0f1f" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      </symbol>
    </svg>
  );
}
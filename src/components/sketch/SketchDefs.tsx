/**
 * Hidden SVG library used across the site: the "rough" displacement filters,
 * hatch/dot patterns and the hand-drawn icons (#ctrl, #bag, #face, #mail, #heart, #arr).
 * Rendered once in app/layout.tsx.
 */
export function SketchDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <pattern id="sh" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <line x1="0" y1="0" x2="0" y2="9" style={{ stroke: "var(--ink)", strokeWidth: "2", strokeOpacity: ".55" }} />
        </pattern>
        <pattern id="sd" width="11" height="11" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="5" r="1.7" style={{ fill: "var(--ink)", stroke: "none" }} />
        </pattern>
      </defs>
      <filter id="rough" x="-3%" y="-3%" width="106%" height="106%">
        <feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="4" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="rough2" x="-5%" y="-20%" width="110%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency=".07" numOctaves="2" seed="9" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <symbol id="ctrl" viewBox="-6 0 112 64">
        <path d="M22 10h56c10 0 16 8 18 24l2 16c1 8-8 12-14 6L76 44H24L12 56C6 62-3 58-2 50l2-16C2 18 12 10 22 10z" />
        <path d="M26 20v14M19 27h14" />
        <path d="M68.3 23.6C68.4 22.9 68.1 20.6 68.8 19.6C69.5 18.7 71.4 17.7 72.5 17.9C73.6 18 75.1 19.4 75.6 20.4C76 21.5 76 23.5 75.3 24.4C74.6 25.3 72.7 26.1 71.6 26C70.4 25.8 69 24.3 68.4 23.6C67.8 22.8 68.2 21.8 68.2 21.5" />
        <path d="M81.9 36C81.3 35.7 78.9 35 78.3 34C77.8 33 78 30.9 78.6 29.9C79.3 29 81 28.1 82.1 28.1C83.3 28.2 85 29.1 85.6 30.1C86.1 31.1 86 33.1 85.4 34.1C84.8 35 82.8 35.6 81.9 35.8C80.9 36 80.3 35.3 79.9 35.2" />
      </symbol>
      <symbol id="bag" viewBox="0 0 80 64">
        <path d="M8.6 22.3C26 20.4 52 21.6 72 20.5Q75.5 21 75.8 25C76.6 33 76.2 44 75.4 54Q74.6 58 70.5 57.8C52 58.6 28 58.2 10 58Q5.5 57.6 5 53.5C4.2 44 4.6 32 5 25.5Q5.4 22 8.6 22.3" />
        <path d="M28 21C28 14 29 10.5 33 10C41 9.4 49 10 52 10.4C54.5 11 54.5 14.5 54.3 21" />
        <path d="M5.5 36C26 39 54 38 75.5 35.5" />
        <path d="M37 33C37 37.5 37.4 41 37.2 44L43.6 44.2C43.4 41 43.6 37.5 43.4 34" />
      </symbol>
      <symbol id="face" viewBox="0 0 80 70">
        <path d="M68.2 42.7C66.1 45.6 61.3 56.4 55.8 60.2C50.2 63.9 41.5 66 35.1 65C28.8 64 21.2 59.4 17.5 54.2C13.9 48.9 11.9 39.8 13 33.4C14.2 27 19.1 19.4 24.4 15.6C29.7 11.7 38.4 9.1 44.8 10.2C51.3 11.2 59.4 16.6 63 21.9C66.6 27.3 66.6 36.8 66.1 42.3C65.6 47.9 61 53.2 60 55.3" />
        <path d="M36.4 34.5C35.7 35.3 34.2 38.5 32.5 39.3C30.9 40.2 28.3 40.1 26.4 39.5C24.6 38.9 22.5 37.2 21.6 35.5C20.8 33.8 20.9 31.2 21.5 29.3C22.1 27.5 23.8 25.4 25.5 24.5C27.2 23.6 30 23.5 31.8 24.2C33.6 24.9 35.7 26.8 36.4 28.5C37.1 30.3 36.5 32.9 36.1 34.5C35.6 36.1 34.2 37.4 33.8 37.9" />
        <path d="M52.5 24C53.4 24.6 56.5 26 57.6 27.6C58.6 29.2 59.2 31.7 58.8 33.6C58.4 35.4 56.9 37.5 55.4 38.5C53.8 39.5 51.3 39.9 49.5 39.5C47.7 39.2 45.4 37.9 44.4 36.4C43.3 34.9 42.7 32.3 43 30.4C43.4 28.6 45 26.3 46.6 25.4C48.2 24.4 50.8 24.5 52.5 24.7C54.1 24.8 55.7 26 56.3 26.3" />
        <path d="M37 32h6M25 52q15 12 30 0" />
      </symbol>
      <symbol id="mail" viewBox="0 0 80 60">
        <path d="M8.9 7.5C30.8 7.6 50.8 7.7 72.1 7.2Q76.1 7.9 76.9 11.5C76.4 24.8 75.9 35.3 75.1 49.3Q76 54.2 71.8 54.3C53.6 54.3 30.3 54.4 7.9 53.8Q4.1 54.1 3.4 50C3.9 39.5 3.6 25.4 3 11Q3.8 8.4 8.7 7.5L11 7.4" />
        <path d="M4 12l36 26 36-26" />
      </symbol>
      <symbol id="heart" viewBox="0 0 60 60">
        <path d="M30 54C6 36 4 16 20 12c8-2 10 4 10 8 0-4 2-10 10-8 16 4 14 24-10 42z" />
      </symbol>
      <symbol id="arr" viewBox="0 0 70 40">
        <path d="M3 24C18 6 34 34 62 19" />
        <path d="M50 8L63 19 49 30" />
      </symbol>
    </svg>
  );
}

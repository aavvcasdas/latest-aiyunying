export function WhaleMark() {
  return (
    <svg width="54" height="42" viewBox="0 0 60 46" fill="currentColor" aria-hidden="true">
      <path
        d="M2 25c0-7.6 6.1-13 14.4-13 9.3 0 13.6 6.2 20 10 3.2 1.8 6.2 2 9.1.7-1.1-5.4 1.8-9.8 10.6-11.5.6 6.1-1.1 10.6-7.2 12 3.9.2 7 2.7 7.8 7.7-4.8 1.3-8.2-1-10.5-4.1C41 37.6 29.9 40 18.4 37.5 10.2 35.6 2 32.6 2 25Zm8.5-2.3a1.8 1.8 0 1 0 3.6 0 1.8 1.8 0 1 0-3.6 0Zm11.3 5.8c2.9 4 8 3.6 9.1 1-3.9 1-5.5-1.2-9.1-1Z"
        fillRule="evenodd"
      />
      <path d="M1 35c9.7-1.9 12.4 3.9 23.7 4.6 8.2.5 11.9-2.4 18.6-.8 5.5 1.3 8.8 2.3 15.5-.9-3.8 5.5-10.7 4.6-15.7 3.5-7-1.5-11.4 2.1-18.7 1.3C13.3 41.6 10.2 36.1 1 35Z" />
      <path d="M19 10C17 4.2 12.1 6.1 12.7 3c.6-3.4 7.7-2.1 6.3 7Zm2.2.5c.1-6.8 5.2-9 6.4-6.2 1.4 3.5-4 2-6.4 6.2Z" />
      <path d="M38.2 2c.4 5.9 2.1 7.6 6.1 8.2-4.8.5-5.7 2.1-6.8 7.3-.4-4.9-1.9-7-6.4-7.8 4.8-.4 6.2-2.2 7.1-7.7Z" />
    </svg>
  )
}

const GLYPHS: [string, string][] = [
  ['把', 'translate(54 146) rotate(-4) scale(1.02)'],
  ['回', 'translate(192 142) rotate(2) scale(0.96)'],
  ['忆', 'translate(324 146) rotate(-2) scale(1.04)'],
  ['拼', 'translate(86 294) rotate(-3) scale(1.06)'],
  ['好', 'translate(226 290) rotate(2.5) scale(0.98)'],
  ['给', 'translate(356 296) rotate(-2.5) scale(0.99)'],
  ['你', 'translate(486 289) rotate(2) scale(1.04)'],
]

export function TitleArt() {
  return (
    <h1 aria-label="把回忆拼好给你" className="title-art">
      <svg viewBox="0 0 660 390" aria-hidden="true">
        <defs>
          <linearGradient id="title-face" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="68%" stopColor="#fffdf4" />
            <stop offset="100%" stopColor="#dff3ff" />
          </linearGradient>
          <linearGradient id="title-ribbon" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.15" />
            <stop offset="35%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="85%" stopColor="#fff5c2" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#ffc8dc" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        <g transform="rotate(-4.5 330 195)">
          {/* Soft tinted 3D cushion shadow */}
          <g className="brush" fontSize="138" fill="#1f6fd1" opacity="0.24" transform="translate(0 7)">
            {GLYPHS.map(([ch, tf]) => (
              <text key={`s-${ch}`} transform={tf} stroke="#1f6fd1" strokeWidth="8" strokeLinejoin="round">
                {ch}
              </text>
            ))}
          </g>
          {/* Crisp luminous rounded face with airy sky-blue rim */}
          <g
            className="brush"
            fontSize="138"
            fill="url(#title-face)"
            stroke="#3a8ce8"
            strokeOpacity="0.72"
            strokeWidth="4.5"
            strokeLinejoin="round"
            paintOrder="stroke fill"
          >
            {GLYPHS.map(([ch, tf]) => (
              <text key={ch} transform={tf}>
                {ch}
              </text>
            ))}
          </g>
          {/* Delicate sweeping ribbon & heart accent */}
          <path
            d="M112 340c82-22 184-28 272-24 38 1.5 72 6 98 12 8 2 7 5.5 0 4.5-38-5-76-8-114-8-68-.5-168 7-246 24-12 2.5-18-5-10-8.5Z"
            fill="url(#title-ribbon)"
          />
          <path
            d="M472 332c24 5 42-4 50-14 6-9-8-14-13-4-4 9 7 23 26 36 5-10 32-27 27-37-4-7-17-2-26 11-4-11-16-19-25-11"
            fill="none"
            stroke="#fff7d6"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Twinkling golden stars */}
          <g className="title-star" fill="#fff099">
            <path d="M500 58c2 28 6 34 26 39-22 0-27 7-33 32-2-26-6-31-26-35 24-2 27-8 33-36Z" />
            <path d="M532 50c0 12 3 15 12 18-9 0-13 3-15 14-1-11-3-14-12-16 9-1 13-4 15-16Z" />
          </g>
          <g stroke="#ffffff" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.9">
            <path d="m22 102 15 7m-4-34 13 14m11-34 4 18" />
          </g>
        </g>
      </svg>
    </h1>
  )
}

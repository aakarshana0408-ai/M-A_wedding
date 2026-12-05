export function Lotus({ className = '', ...props }) {
  return <svg className={className} viewBox="0 0 100 64" fill="none" aria-hidden="true" {...props}>
    <path d="M50 49C31 34 35 15 50 3c15 12 19 31 0 46Z" stroke="currentColor" strokeWidth="1.3" />
    <path d="M50 49C24 49 10 35 10 17c21 1 35 12 40 32Zm0 0c26 0 40-14 40-32-21 1-35 12-40 32Z" stroke="currentColor" strokeWidth="1.3" />
    <path d="M50 49C22 59 6 49 2 34c17-3 36 3 48 15Zm0 0c28 10 44 0 48-15-17-3-36 3-48 15ZM20 61h60M33 55h34" stroke="currentColor" strokeWidth="1.3" />
  </svg>
}

export function Lamp({ className = '' }) {
  return <svg className={`lamp ${className}`} viewBox="0 0 130 290" fill="none" aria-hidden="true">
    <path className="lamp-flame" d="M65 49C46 31 64 20 65 5c17 20 22 33 0 44Z" fill="#D9AC50" />
    <path className="lamp-flame-inner" d="M65 46c-8-10-1-16 1-24 8 12 9 18-1 24Z" fill="#FFF1BC" />
    <g stroke="currentColor" strokeWidth="1.5">
      <path d="M28 55c4 20 20 28 37 28s33-8 37-28H28Z" fill="currentColor" fillOpacity=".14" />
      <path d="M18 54c15 7 79 7 94 0M26 51h78M50 83h30M56 86h18l-3 84 10 12H49l10-12-3-84ZM42 187h46l-7 10H49l-7-10ZM56 201h18l4 37 23 22H29l23-22 4-37ZM24 265h82l12 12H12l12-12ZM12 282h106" />
      <path d="M59 95h12M58 158h14M51 177h28M54 214h22M48 244h34M35 254h60" opacity=".7" />
      <circle cx="65" cy="65" r="5" />
    </g>
  </svg>
}

export function Ornament({ className = '' }) {
  return <div className={`ornament ${className}`} aria-hidden="true"><span /><Lotus /><span /></div>
}

export function Petals() {
  return <div className="petals" aria-hidden="true">{Array.from({ length: 7 }, (_, i) =>
    <i key={i} style={{ '--petal-x': `${10 + i * 13}%`, '--petal-delay': `${i * -3.1}s`, '--petal-duration': `${19 + i * 2}s` }} />
  )}</div>
}

export function BananaLeaf({ className = '' }) {
  return <svg className={className} viewBox="0 0 170 400" fill="none" aria-hidden="true">
    <path d="M81 398c8-108 14-223-1-350" stroke="#6F7B45" strokeWidth="4" />
    <g fill="#234D36" stroke="#61784A" strokeWidth="1">
      <path d="M85 128C21 118 3 61 10 12c63 7 86 56 75 116Z" />
      <path d="M88 194C26 185 4 140 6 96c60-1 91 47 82 98Z" />
      <path d="M91 258c-59-2-90-43-90-85 64-6 95 30 90 85Z" />
      <path d="M85 140C69 67 102 13 156 0c12 59-15 115-71 140Z" />
      <path d="M89 220c-4-72 28-116 79-125 8 57-28 102-79 125Z" />
      <path d="M91 288c0-70 27-108 77-116 9 56-23 96-77 116Z" />
    </g>
    <g stroke="#96A16A" strokeWidth="1" opacity=".65"><path d="M83 119 17 24m70 153L14 112m76 129L9 188M89 121 149 14m-58 184 71-89m-70 155 69-78" /></g>
  </svg>
}

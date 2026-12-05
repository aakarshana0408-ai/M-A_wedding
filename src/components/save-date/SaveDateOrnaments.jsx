export function SaveDateBranch({ className = '', mirrored = false }) {
  return <svg className={className} width="85" height="28" viewBox="0 0 85 28" fill="none" aria-hidden="true" focusable="false">
    <g transform={mirrored ? 'translate(85) scale(-1 1)' : undefined} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 21C26 22 48 16 80 12" strokeWidth="1.25" />
      <g strokeWidth=".95">
        <path d="M18 21C12 17 10 13 11 9C17 10 21 15 18 21Z" />
        <path d="M29 20C26 13 27 8 31 5C35 11 35 16 29 20Z" />
        <path d="M41 17C36 22 31 24 26 22C29 17 35 15 41 17Z" />
        <path d="M47 17C44 10 46 6 50 3C53 9 53 14 47 17Z" />
        <path d="M61 14C57 20 52 22 47 20C50 15 55 12 61 14Z" />
        <path d="M66 14C64 8 66 4 70 2C73 7 71 12 66 14Z" />
      </g>
      <path d="M75 12C78 8 81 8 83 9C81 12 78 13 75 12Z" fill="currentColor" strokeWidth=".6" />
    </g>
  </svg>
}

function CornerBranch({ transform }) {
  return <g transform={transform} stroke="currentColor" strokeWidth=".9" strokeLinecap="round" strokeLinejoin="round">
    <path d="M0 0C11 4 24 10 41 14M0 0C4 9 9 17 13 27" fill="none" strokeWidth="1" />
    <g fill="currentColor" fillOpacity=".7">
      <path d="M9 4C8 0 10-3 13-4C15 0 14 3 9 4Z" />
      <path d="M17 8C16 3 18 0 21-1C23 3 22 6 17 8Z" />
      <path d="M23 10C22 14 25 17 29 17C29 13 27 10 23 10Z" />
      <path d="M31 12C31 7 34 5 37 5C38 9 35 12 31 12Z" />
      <path d="M6 11C1 10-2 12-2 16C3 17 6 15 6 11Z" />
      <path d="M10 20C13 16 17 16 20 18C18 22 14 23 10 20Z" />
    </g>
    <path d="M39 14C43 12 46 13 47 15C44 17 41 17 39 14Z" fill="currentColor" strokeWidth=".6" />
  </g>
}

export function CountdownCorners({ className = '' }) {
  return <svg className={className} width="800" height="150" viewBox="0 0 800 150" preserveAspectRatio="none" fill="none" aria-hidden="true" focusable="false">
    <CornerBranch transform="translate(17 12)" />
    <CornerBranch transform="translate(783 12) scale(-1 1)" />
    <CornerBranch transform="translate(17 138) scale(1 -1)" />
    <CornerBranch transform="translate(783 138) scale(-1 -1)" />
  </svg>
}

export function Heart({ className = '' }) {
  return <svg className={className} width="64" height="56" viewBox="0 0 64 56" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M32 54C26 48 9 38 4 26C-2 13 5 2 17 2C24 2 29 6 32 12C35 6 40 2 47 2C59 2 66 13 60 26C55 38 38 48 32 54Z" />
  </svg>
}

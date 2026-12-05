function BorderPetal({ transform }) {
  return <g transform={transform} stroke="currentColor" strokeWidth=".9" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke">
    <path d="M0 0C3-10 9-13 15-13C15-7 10-1 0 0ZM0 0C-1-9 1-15 5-18C9-12 7-5 0 0ZM0 0C9 1 15-1 18-5C12-9 5-7 0 0Z" />
    <path d="M0 0 7-7" />
  </g>
}

/** Fine architectural edging, with a small temple-inspired crest. */
export function VenueBorder({ className = '' }) {
  return <svg className={className} width="580" height="680" viewBox="0 0 580 680" preserveAspectRatio="none" fill="none" aria-hidden="true" focusable="false">
    <g stroke="currentColor" strokeLinejoin="round">
      <path d="M48 20H220C241 20 255 16 269 12L290 5L311 12C325 16 339 20 360 20H532Q560 20 560 48V632Q560 660 532 660H48Q20 660 20 632V48Q20 20 48 20Z" strokeWidth="1.05" vectorEffect="non-scaling-stroke" />
      <path d="M49 26H220C242 26 257 22 271 18L290 12L309 18C323 22 338 26 360 26H531Q554 26 554 49V631Q554 654 531 654H49Q26 654 26 631V49Q26 26 49 26Z" strokeWidth=".5" strokeOpacity=".65" vectorEffect="non-scaling-stroke" />
    </g>
    <BorderPetal transform="translate(33 39) rotate(90)" />
    <BorderPetal transform="translate(547 39) rotate(180)" />
    <BorderPetal transform="translate(33 641)" />
    <BorderPetal transform="translate(547 641) rotate(-90)" />
    <path d="m287 659 3-3 3 3-3 3Z" fill="currentColor" />
  </svg>
}

/** A quiet botanical sprig; its colour and overall opacity remain subtle. */
export function VenueBotanical({ className = '' }) {
  return <svg className={className} width="110" height="140" viewBox="0 0 110 140" fill="none" aria-hidden="true" focusable="false">
    <g stroke="#979A77" strokeWidth=".9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 134C33 109 40 91 53 68C64 49 74 31 91 12" />
      <path d="M31 110C28 96 23 87 13 81M43 88C56 85 67 80 75 71M56 64C52 50 47 42 39 36M69 44C80 42 90 37 98 29M80 26C77 16 78 9 82 4" strokeOpacity=".7" />
      <g fill="#B0AF87" fillOpacity=".78">
        <path d="M31 111C20 109 13 98 13 81C24 86 31 97 31 111Z" />
        <path d="M35 103C43 91 54 88 67 89C61 100 50 106 35 103Z" />
        <path d="M43 88C32 82 29 70 31 57C42 64 46 74 43 88Z" />
        <path d="M49 77C58 65 69 63 82 64C75 76 64 81 49 77Z" />
        <path d="M56 64C43 60 37 49 39 36C51 42 57 51 56 64Z" />
        <path d="M62 53C70 42 82 40 94 42C87 53 76 57 62 53Z" />
        <path d="M70 42C62 33 60 22 64 12C73 20 76 31 70 42Z" />
        <path d="M79 28C83 16 91 9 102 7C101 18 93 26 79 28Z" />
      </g>
      <path d="M29 114C23 112 18 111 11 113M59 61C70 60 78 55 84 49M88 16C88 12 88 8 90 5" strokeOpacity=".75" />
      <g fill="#E2D4B4" stroke="#BBA57A" strokeWidth=".7">
        <path d="M11 113C5 114 3 110 4 106C10 105 13 108 11 113Z" />
        <path d="M84 49C86 43 91 42 94 45C92 51 88 53 84 49Z" />
        <path d="M90 5C87 1 90-1 93 1C95 5 93 8 90 5Z" />
      </g>
    </g>
  </svg>
}

/** Small location marker with restrained, symmetrical filigree. */
export function VenuePin({ className = '' }) {
  return <svg className={className} width="70" height="36" viewBox="0 0 70 36" fill="none" aria-hidden="true" focusable="false">
    <path d="M35 32C32 26 24 20 24 13C24 6.9 28.9 2 35 2S46 6.9 46 13C46 20 38 26 35 32Z" fill="currentColor" />
    <circle cx="35" cy="12.5" r="4.5" fill="#FFF3E2" />
    <g stroke="currentColor" strokeWidth=".95" strokeLinecap="round" strokeLinejoin="round">
      <path d="M26 26C18 21 8 28 3 23C.5 20 3 17 6 19M44 26C52 21 62 28 67 23C69.5 20 67 17 64 19" />
      <path d="M23 25C20 21 21 17 24 16C26 19 27 23 23 25ZM47 25C50 21 49 17 46 16C44 19 43 23 47 25Z" />
      <path d="M18 24C14 20 10 21 9 24C12 27 16 28 18 24ZM52 24C56 20 60 21 61 24C58 27 54 28 52 24Z" />
      <path d="M22 29H29M41 29H48M29 34H41" strokeWidth=".65" />
    </g>
  </svg>
}

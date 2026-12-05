const GOLD = '#C99129', INK = '#9F5717', MAROON = '#8B1019'

export function OrnamentalFrame() {
  return <svg className="oh-ornamental-frame" viewBox="0 0 940 1670" preserveAspectRatio="none" fill="none" aria-hidden="true" data-hero-animate>
    <path className="oh-frame-line" pathLength="1" strokeDasharray="1" d="M12 1658V294C12 273 24 258 44 251V181C44 143 76 119 111 119C134 119 155 125 176 136C181 104 202 80 230 69C251 61 270 60 290 61H344L369 34H393C409 10 432-1 470-1C508-1 531 10 547 34H571L596 61H650C670 60 689 61 710 69C738 80 759 104 764 136C785 125 806 119 829 119C864 119 896 143 896 181V251C916 258 928 273 928 294V1658H12Z" stroke="#D38B18" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    <path className="oh-frame-line" pathLength="1" strokeDasharray="1" d="M19 1651V297C19 278 31 264 51 256V181C51 147 79 126 111 126C135 126 156 133 181 146C183 113 205 87 233 76C252 68 271 67 293 68H347L372 41H397C413 16 435 6 470 6C505 6 527 16 543 41H568L593 68H647C669 67 688 68 707 76C735 87 757 113 759 146C784 133 805 126 829 126C861 126 889 147 889 181V256C909 264 921 278 921 297V1651H19Z" stroke="#E9BD65" strokeWidth="1" vectorEffect="non-scaling-stroke" />
  </svg>
}

function Flower({ x, y, scale = 1 }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>{[0, 72, 144, 216, 288].map((angle) => <path key={angle} d="M0 0C-5-2-5-8 0-8C5-8 5-2 0 0Z" transform={`rotate(${angle})`} fill="#EFBEA3" stroke="#D58B58" strokeWidth=".4" />)}<circle r="1.4" fill="#D79A29" /></g>
}
function MedallionFlowers() {
  return <g><path d="M-35 31C-17 43 13 44 34 31" stroke="#B58A29" strokeWidth="1" /><path d="M-28 35C-36 35-40 30-39 26C-31 26-27 30-28 35ZM-22 39C-29 43-35 41-36 37C-30 33-25 35-22 39ZM25 37C31 29 36 28 41 30C38 37 32 39 25 37ZM17 41C24 35 31 37 33 41C26 45 21 45 17 41Z" fill="#9D982D" stroke="#9C7B21" strokeWidth=".5" /><path d="M-17 40C-18 34-14 30-10 30C-9 36-12 40-17 40ZM30 31C31 25 36 22 40 24C38 29 35 32 30 31Z" fill="#C7A440" /><Flower x={-12} y={41} scale={.7} /><Flower x={23} y={36} scale={.65} /><Flower x={-30} y={29} scale={.45} /><path d="M-48-4C-52-7-53-12-49-13C-45-12-44-7-48-4ZM45 10C49 7 53 8 53 12C49 15 46 14 45 10Z" fill="#ECA28D" stroke="none" /></g>
}
function ShivaLingam() {
  return <g stroke={INK} strokeWidth="1.5" fill="none"><path d="M-17 7V-15C-17-30 5-30 5-15V7M-16-14C-11-11-1-11 5-14M-16-8C-10-5-1-5 5-8M-16-2C-10 1-1 1 5-2M-29 12C-29 6-15 3-5 3C7 3 17 6 17 12C17 18 4 21-7 21C-20 21-29 17-29 12ZM-28 11C-18 17 6 17 16 11M-26 19V23C-17 29 6 29 15 23V19M-31 26C-15 33 9 32 21 26M15 8H28L31 12L15 17M24 7V-33M24-36L21-29L24-23L27-29ZM16-35C11-23 15-17 24-18C33-17 37-23 32-35M16-35L16-26M32-35L32-26M19-14H29" /><path d="M21-9C26-7 29-5 26-2" stroke={MAROON} /><path d="M-8-16H-3M-8-10H-3M-8-4H-3" strokeWidth=".7" /></g>
}
function Ganesha() {
  return <g stroke={INK} strokeWidth="1.4" fill="none"><path d="M-11-22L-9-29L-4-31L0-36L4-31L9-29L11-22ZM-9-26H9M-7-30H7M-13-21C-5-25 5-25 13-21M-10-17C-24-26-32-13-25-3C-22 2-15 2-10-3M10-17C24-26 32-13 25-3C22 2 15 2 11-3M-10-20C-15-15-14-7-9-3C-6 0-5 3-7 8C-10 15-7 23 0 24C10 25 16 17 11 12C8 8 3 11 5 15C7 18 11 17 11 14M10-20C15-14 14-7 8-2C4 2 3 6 5 10M-8-12L-4-11M6-12L9-13" /><path d="M0-18V-13M-2-16H2" stroke={MAROON} strokeWidth="1" /><path d="M-10 3C-19 6-20 15-15 20M12 3C20 6 21 14 16 20M-18 5L-25 0L-28-8M18 5L25 0L28-8M-31-9C-27-12-24-11-24-7M25-7C26-12 30-12 32-8M-15 15C-21 18-32 21-29 26C-26 31-12 31-4 28M15 15C21 18 32 21 29 26C26 31 12 31 4 28M-23 24C-17 21-11 22-8 24M23 24C17 21 11 22 8 24M-6 30H6" /><path d="M-30-10L-28-15L-26-10M27-10L29-15L31-10M-21-15C-25-15-26-11-23-8M21-15C25-15 26-11 23-8" strokeWidth=".8" /></g>
}
function MuruganVel() {
  return <g stroke={INK} strokeWidth="1.5" fill="none"><path d="M0-37C-1-29-12-20-12-12C-12-5-7-1 0 0C7-1 12-5 12-12C12-20 1-29 0-37Z" fill="#F6D18A" fillOpacity=".32" /><path d="M0-31C-1-23-6-17-6-11C-6-7-4-4 0-3C4-4 6-7 6-11C6-17 1-23 0-31ZM0-28V30M-3 1H3M-3 5H3M-2 28L0 33L2 28" /><path d="M-1 8C-11 1-22 3-22 10C-22 16-10 18-1 11C8 4 19 3 27 7C19 7 12 12 10 19C5 16 3 12-1 11M-2 11C-10 20-11 28-7 35C-17 31-17 21-10 14M1 10C8 18 10 27 7 34" stroke={MAROON} strokeWidth="1.6" /><path d="M-2 2H2M-2 24H2" strokeWidth=".7" /></g>
}
function SacredMedallion({ x, children }) {
  return <g transform={`translate(${x} 55)`}><circle r="43" stroke="#D49A32" strokeWidth=".9" /><path d="M-39-12A41 41 0 0 1-8-40M8-40A41 41 0 0 1 39-12M40 6A41 41 0 0 1 25 33M-25 33A41 41 0 0 1-40 6" stroke="#E9BD65" strokeWidth=".8" /><path d="M-5-43L0-49L5-43M-3-43L0-46L3-43" stroke={GOLD} strokeWidth=".8" />{children}<MedallionFlowers /></g>
}
export function DivineBlessingSymbols() {
  return <svg className="oh-divine-symbols" viewBox="0 0 480 112" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M160 33V83M320 33V83" stroke="#D39A39" strokeWidth=".8" opacity=".85" /><SacredMedallion x={80}><ShivaLingam /></SacredMedallion><SacredMedallion x={240}><Ganesha /></SacredMedallion><SacredMedallion x={400}><MuruganVel /></SacredMedallion></svg>
}

function Palm({ transform }) {
  return <g transform={transform}>
    <path d="M45 132C55 101 57 69 48 36M52 132C63 101 63 67 51 36" />
    <path d="M49 118L55 121M52 108L58 111M54 97L60 100M55 86L61 89M55 75L61 78M54 64L60 67M52 53L58 56" strokeWidth=".8" />
    <path d="M49 36C36 12 17 14 7 27C20 20 34 23 49 36ZM49 36C32 29 14 34 6 50C19 40 33 38 49 36ZM49 36C35 39 24 52 26 66C32 52 40 43 49 36ZM49 36C47 17 56 5 70 4C59 12 54 23 49 36ZM49 36C60 17 80 18 91 30C76 24 63 27 49 36ZM49 36C69 29 86 40 89 56C77 43 65 38 49 36ZM49 36C64 39 72 53 69 67C64 53 57 44 49 36Z" />
    <path d="M12 26L15 29M19 23L23 27M27 24L29 29M35 28L36 32M12 47L16 49M20 42L23 45M29 39L32 43M29 59L33 59M33 50L37 51M57 19L61 20M62 12L66 14M62 29L63 33M71 26L73 30M81 28L82 32M66 39L65 43M77 43L75 47M84 50L80 52M59 45L55 47M65 54L61 55" strokeWidth=".75" />
    <circle cx="47" cy="40" r="3" /><circle cx="53" cy="40" r="3" /><circle cx="50" cy="45" r="2.7" />
    <path d="M29 133H71M35 136H67" strokeWidth=".8" />
  </g>
}

function Pillar({ x }) {
  return <g transform={`translate(${x})`}>
    <path d="M-7 78H7V83H-7ZM-5 83H5L3.8 117H-3.8ZM-7 117H7V122H-7Z" />
    <path d="M-1.5 87V113M1.5 87V113M-5 79.5H5M-5 120H5" strokeWidth=".65" />
  </g>
}

function Pavilion({ transform }) {
  return <g transform={transform}>
    <path d="M-1 122H50M3 118H46V123H3ZM7 118V86M42 118V86M10 118V88M39 118V88M2 82H47V87H2ZM-1 81L24 62L50 81ZM9 77H40M17 71H32M24 62V57" />
    <path d="M15 117V99C15 86 34 86 34 99V117M19 117V101C19 92 30 92 30 101V117M22 104H27M22 108H27" strokeWidth=".85" />
    <path d="M24 57C21 55 21 52 24 49C27 52 27 55 24 57Z" />
  </g>
}

/** Decorative traditional marriage hall, rather than a depiction of the venue. */
export default function VenueHall({ className = '' }) {
  return <svg className={className} width="440" height="145" viewBox="0 0 440 145" fill="none" aria-hidden="true" focusable="false">
    <g stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      <Palm />
      <Palm transform="translate(440) scale(-1 1)" />
      <Pavilion transform="translate(73)" />
      <Pavilion transform="translate(318)" />
      <path d="M106 135H334M110 130H330V135H110ZM116 125H324V130H116ZM123 121H317V125H123Z" />
      <path d="M117 73H323V78H117ZM111 68H329V73H111ZM127 62H313V68H127ZM143 55H297V62H143ZM164 48H276V55H164ZM183 40H257V48H183ZM195 34H245V40H195Z" />
      <path d="M117 70.5H323M130 64.5H310M148 58H292M169 51H271M188 43H252M199 37H241" strokeWidth=".6" />
      <path d="M210 34C211 28 215 25 220 22C225 25 229 28 230 34M220 22V17M217 18H223M216 32H224" />
      <Pillar x={138} /><Pillar x={183} /><Pillar x={257} /><Pillar x={302} />
      <path d="M146 116V98C146 80 175 80 175 98V116M149 116V99C149 85 172 85 172 99V116M265 116V98C265 80 294 80 294 98V116M268 116V99C268 85 291 85 291 99V116" />
      <path d="M198 121V97C198 82 211 76 220 71C229 76 242 82 242 97V121M202 121V98C202 86 213 80 220 76C227 80 238 86 238 98V121" />
      <path d="M210 120V98C210 87 230 87 230 98V120M220 91V121M211 105H229M212 110H216V117H212ZM224 110H228V117H224Z" strokeWidth=".8" />
      <path d="M153 107H168M153 111H168M272 107H287M272 111H287" strokeWidth=".75" />
      <path d="M128 80V116M312 80V116M123 116H131M309 116H317M193 123H247" strokeWidth=".8" />
      <path d="M125 60V56M135 60V56M305 60V56M315 60V56M157 53V49M283 53V49M177 46V42M263 46V42" strokeWidth=".8" />
      <path d="M84 139H356M102 142H338" strokeWidth=".7" />
    </g>
  </svg>
}

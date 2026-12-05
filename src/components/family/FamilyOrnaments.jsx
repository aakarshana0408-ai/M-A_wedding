import { Lotus } from '../Ornaments'

export function FamilyArch() {
  return <svg className="fa-arch" viewBox="0 0 972 1715" preserveAspectRatio="none" fill="none" aria-hidden="true" data-family-reveal>
    <path d="M62 1694V380C62 331 97 292 149 275V258C149 203 202 159 257 171C265 134 294 114 330 114C345 114 361 118 374 126C386 75 462 73 486 27C510 73 586 75 598 126C612 118 625 114 641 114C678 114 707 134 715 171C769 159 821 203 821 258V275C873 292 910 331 910 380V1694H62Z" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
  </svg>
}

export function FamilyDivider({ className = '', diamond = false }) {
  return <div className={`fa-divider ${className}`} aria-hidden="true" data-family-reveal>
    <span />
    {diamond ? <svg className="fa-diamond" viewBox="0 0 12 12"><path d="M6 0 12 6 6 12 0 6Z" fill="currentColor" /></svg> : <Lotus />}
    <span />
  </div>
}

export function FamilyLabelBranch({ mirrored = false }) {
  return <svg className={`fa-label-branch${mirrored ? ' fa-label-branch-right' : ''}`} viewBox="0 0 88 20" fill="none" aria-hidden="true">
    <path d="M15 10H87" stroke="currentColor" strokeWidth="1.2" />
    <path d="M17 10C10 2 5 2 1 5C5 11 11 12 17 10ZM17 10C10 18 5 18 1 15C5 9 11 8 17 10Z" fill="currentColor" />
  </svg>
}

import { useId } from 'react'

function FineLines({ id, leftEnd = 204, rightStart = 296, y = 26, animateParts = false }) {
  return <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="500" y2="0" gradientUnits="userSpaceOnUse">
        <stop stopColor="currentColor" stopOpacity="0" />
        <stop offset=".22" stopColor="currentColor" />
        <stop offset=".78" stopColor="currentColor" />
        <stop offset="1" stopColor="currentColor" stopOpacity="0" />
      </linearGradient>
    </defs>
    {animateParts ? <>
      <path className="ce-ornament-line-left" d={`M0 ${y}H${leftEnd}`} stroke={`url(#${id})`} strokeWidth="1.2" />
      <path className="ce-ornament-line-right" d={`M${rightStart} ${y}H500`} stroke={`url(#${id})`} strokeWidth="1.2" />
    </> : <path d={`M0 ${y}H${leftEnd}M${rightStart} ${y}H500`} stroke={`url(#${id})`} strokeWidth="1.2" />}
  </>
}

function OpenLotus({ transform, strokeWidth = 1.8 }) {
  return <g transform={transform} stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round">
    <path d="M0 18C-10 8-10-4 0-16C10-4 10 8 0 18Z" />
    <path d="M0 18C-15 15-22 4-21-8C-9-6-1 4 0 18ZM0 18C15 15 22 4 21-8C9-6 1 4 0 18Z" />
    <path d="M0 18C-18 24-31 14-36 4C-22 2-9 8 0 18ZM0 18C18 24 31 14 36 4C22 2 9 8 0 18Z" />
    <path d="M0 18C-7 24-13 24-18 20M0 18C7 24 13 24 18 20M0 18V27" strokeWidth="1.15" strokeLinecap="round" />
  </g>
}

export function LotusDivider({ className = '', animateParts = false }) {
  const lineId = `celebrations-lotus-${useId().replace(/:/g, '')}`
  return <svg className={className} width="500" height="52" viewBox="0 0 500 52" fill="none" aria-hidden="true" focusable="false">
    <FineLines id={lineId} leftEnd={207} rightStart={293} y={26} animateParts={animateParts} />
    {animateParts ? <g className="ce-ornament-centre">
      <path d="M205 26L211 22L217 26L211 30ZM283 26L289 22L295 26L289 30Z" fill="currentColor" />
      <OpenLotus transform="translate(250 24) scale(.83)" />
    </g> : <>
      <path d="M205 26L211 22L217 26L211 30ZM283 26L289 22L295 26L289 30Z" fill="currentColor" />
      <OpenLotus transform="translate(250 24) scale(.83)" />
    </>}
  </svg>
}

export function FloralDivider({ className = '', pendant = false, animateParts = false }) {
  const lineId = `celebrations-floral-${useId().replace(/:/g, '')}`
  return <svg className={className} width="500" height="52" viewBox="0 0 500 52" fill="none" aria-hidden="true" focusable="false" data-ornament-variant={pendant ? 'closing-lotus' : 'lotus'}>
    <FineLines id={lineId} leftEnd={204} rightStart={296} y={26} animateParts={animateParts} />
    <g className={animateParts ? 'ce-ornament-centre' : undefined}>
      <path d="M203 26L209 22L215 26L209 30ZM285 26L291 22L297 26L291 30Z" fill="currentColor" />
      <OpenLotus transform="translate(250 23) scale(.89)" strokeWidth={1.6} />
    </g>
  </svg>
}

export function WeddingFlourish({ className = '', animateParts = false }) {
  return <svg className={className} width="500" height="76" viewBox="0 0 500 76" fill="none" aria-hidden="true" focusable="false">
    <g stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
      <path className={animateParts ? 'ce-ornament-line-left' : undefined} d="M216 47C167 60 101 13 47 17C24 19 13 28 16 36C18 42 25 43 29 38" />
      <path className={animateParts ? 'ce-ornament-line-right' : undefined} d="M284 47C333 60 399 13 453 17C476 19 487 28 484 36C482 42 475 43 471 38" />
    </g>
    <g className={animateParts ? 'ce-ornament-centre' : undefined}>
      <OpenLotus transform="translate(250 33) scale(1.31)" strokeWidth={1.65} />
    </g>
  </svg>
}

export function DateFrame({ className = '' }) {
  return <svg className={className} width="600" height="100" viewBox="0 0 600 100" preserveAspectRatio="none" fill="none" aria-hidden="true" focusable="false">
    <g stroke="currentColor" strokeLinejoin="round" strokeLinecap="round">
      <path d="M60 9H540C545 9 548 13 549 18C566 18 576 29 576 42L585 50L576 58C576 71 566 82 549 82C548 87 545 91 540 91H60C55 91 52 87 51 82C34 82 24 71 24 58L15 50L24 42C24 29 34 18 51 18C52 13 55 9 60 9Z" strokeWidth="1.25" />
      <path d="M17 50C10 43 4 45 2 50C4 55 10 57 17 50ZM583 50C590 43 596 45 598 50C596 55 590 57 583 50Z" strokeWidth="1.1" />
      <path d="M19 48C16 40 12 38 9 41C10 45 13 47 19 48ZM19 52C16 60 12 62 9 59C10 55 13 53 19 52ZM581 48C584 40 588 38 591 41C590 45 587 47 581 48ZM581 52C584 60 588 62 591 59C590 55 587 53 581 52Z" strokeWidth="1" />
    </g>
  </svg>
}

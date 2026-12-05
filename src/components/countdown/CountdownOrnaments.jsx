import { useId } from 'react'

const ANTIQUE_GOLD = '#A96D23'
const MAROON = '#721716'

export function CountdownDivider({ compact = false, className = '' }) {
  const gradientId = `countdown-divider-${useId().replace(/:/g, '')}`

  if (compact) {
    return (
      <svg
        className={className}
        width="220"
        height="32"
        viewBox="0 0 220 32"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="16" x2="220" y2="16" gradientUnits="userSpaceOnUse">
            <stop stopColor={ANTIQUE_GOLD} stopOpacity="0" />
            <stop offset=".18" stopColor="#C38B35" />
            <stop offset=".5" stopColor="#925516" />
            <stop offset=".82" stopColor="#C38B35" />
            <stop offset="1" stopColor={ANTIQUE_GOLD} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M1 16H88M132 16H219" stroke={`url(#${gradientId})`} strokeWidth="1.15" />
        <path d="M87 16L91 13L95 16L91 19Z M125 16L129 13L133 16L129 19Z" fill={ANTIQUE_GOLD} />
        <g stroke={MAROON} strokeWidth="1" strokeLinejoin="round">
          <path d="M110 23C103 18 103 10 110 5C117 10 117 18 110 23Z" />
          <path d="M108 23C100 22 96 17 96 11C103 11 108 16 108 23Z" fill={MAROON} />
          <path d="M112 23C120 22 124 17 124 11C117 11 112 16 112 23Z" fill={MAROON} />
          <path d="M110 24C104 27 100 24 99 21M110 24C116 27 120 24 121 21" strokeLinecap="round" />
          <path d="M110 10C106 14 107 18 110 21C113 18 114 14 110 10Z" fill={MAROON} />
        </g>
        <path d="M110 26V29" stroke={ANTIQUE_GOLD} strokeWidth="1" strokeLinecap="round" />
      </svg>
    )
  }

  return (
    <svg
      className={className}
      width="630"
      height="58"
      viewBox="0 0 630 58"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradientId} x1="7" y1="34" x2="623" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor={ANTIQUE_GOLD} stopOpacity="0" />
          <stop offset=".2" stopColor="#B67A28" />
          <stop offset=".48" stopColor="#A9691B" />
          <stop offset=".63" stopColor="#CF9844" />
          <stop offset=".82" stopColor="#B67A28" />
          <stop offset="1" stopColor={ANTIQUE_GOLD} stopOpacity="0" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${gradientId})`} strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 42H232M398 42H623" strokeWidth="1.35" />
        <path d="M36 44H210M420 44H594" strokeWidth=".5" opacity=".55" />
        <path d="M231 42L236 39L241 42L236 45Z M389 42L394 39L399 42L394 45Z" fill={ANTIQUE_GOLD} stroke="none" />
        <path d="M243 42C253 35 258 36 265 41C270 45 273 46 278 44M387 42C377 35 372 36 365 41C360 45 357 46 352 44" strokeWidth="1.5" />
        <path d="M251 44C253 47 257 47 258 43M379 44C377 47 373 47 372 43" strokeWidth="1" />
        <path d="M315 51C300 37 303 21 315 6C327 21 330 37 315 51Z" strokeWidth="2" />
        <path d="M315 51C293 48 282 34 282 17C299 21 311 33 315 51Z M315 51C337 48 348 34 348 17C331 21 319 33 315 51Z" strokeWidth="1.8" />
        <path d="M315 51C292 56 273 43 266 31C284 29 303 38 315 51Z M315 51C338 56 357 43 364 31C346 29 327 38 315 51Z" strokeWidth="1.8" />
        <path d="M315 15V47M288 26C295 35 303 42 312 48M342 26C335 35 327 42 318 48" strokeWidth=".8" opacity=".75" />
      </g>
    </svg>
  )
}

export function CountdownJoiner({ className = '' }) {
  const gradientId = `countdown-joiner-${useId().replace(/:/g, '')}`

  return (
    <svg
      className={className}
      width="32"
      height="66"
      viewBox="0 0 32 66"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradientId} x1="6" y1="2" x2="25" y2="64" gradientUnits="userSpaceOnUse">
          <stop stopColor="#D4A04D" />
          <stop offset=".42" stopColor="#9A5D1C" />
          <stop offset=".72" stopColor="#C48C34" />
          <stop offset="1" stopColor="#A46922" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${gradientId})`} strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 2V20M16 46V64" />
        <path d="M16 12C15 22 10 25 8 29C11 29 15 27 16 23C17 27 21 29 24 29C22 25 17 22 16 12Z" />
        <path d="M16 54C15 44 10 41 8 37C11 37 15 39 16 43C17 39 21 37 24 37C22 41 17 44 16 54Z" />
        <path d="M16 26L22 33L16 40L10 33Z" />
        <path d="M10 33C6 28 3 29 2 33C3 37 6 38 10 33Z M22 33C26 28 29 29 30 33C29 37 26 38 22 33Z" />
        <path d="M16 30L18.5 33L16 36L13.5 33Z" fill={ANTIQUE_GOLD} stroke="none" />
      </g>
    </svg>
  )
}

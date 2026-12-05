import './monogram.css'

// The supplied artwork selected for the invitation, kept in its original proportions.
export const MONOGRAM_SOURCE = '/images/monogram.png'

export function MonogramArtwork({ unavailable, onError }) {
  return <div className="oh-monogram" data-artwork={unavailable ? 'unavailable' : 'custom'} style={{ '--oh-monogram-image': `url("${MONOGRAM_SOURCE}")` }}>
    <div className="oh-monogram-ink" data-hero-animate>
      <img className="oh-monogram-artwork" data-hero-critical="monogram" src={MONOGRAM_SOURCE}
        alt="Murali krishnan and Archana's custom intertwined gold MA monogram"
        width="1254" height="1254" fetchPriority="high" loading="eager" decoding="async" onError={onError} />
    </div>
    <span className="oh-monogram-light" aria-hidden="true"><span className="oh-monogram-light-band" data-hero-animate /></span>
  </div>
}

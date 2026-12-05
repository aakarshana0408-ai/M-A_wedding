const petals = [
  [9, -3, 18, 6, 24],
  [26, -12, 23, 7, -18],
  [43, -7, 20, 5, 30],
  [64, -16, 25, 7, -26],
  [80, -5, 21, 6, 18],
  [92, -14, 24, 5, -32],
]

// Ambient decoration starts after the opening reveal; it never controls playback.
export function FallingPetals() {
  return <div className="oh-falling-petals" aria-hidden="true">
    {petals.map(([left, delay, duration, size, drift]) => <span key={left} style={{
      '--oh-petal-left': `${left}%`, '--oh-petal-delay': `${delay}s`,
      '--oh-petal-duration': `${duration}s`, '--oh-petal-size': `${size}px`, '--oh-petal-drift': `${drift}px`,
    }} />)}
  </div>
}

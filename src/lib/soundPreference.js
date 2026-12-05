// A fresh invitation visit starts with sound enabled. Keep a guest's choice in
// memory so old browser-storage settings never silently mute a later visit.
let soundEnabledForVisit = true

export function getSoundPreference() {
  return soundEnabledForVisit
}

export function setSoundPreference(enabled) {
  soundEnabledForVisit = Boolean(enabled)
}

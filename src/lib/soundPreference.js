const SOUND_PREFERENCE_KEY = 'wedding-sound-enabled'

export function getSoundPreference() {
  try {
    return window.localStorage.getItem(SOUND_PREFERENCE_KEY) !== 'false'
  } catch {
    return true
  }
}

export function setSoundPreference(enabled) {
  try {
    window.localStorage.setItem(SOUND_PREFERENCE_KEY, String(Boolean(enabled)))
  } catch {
    // Sound still works for this visit when browser storage is unavailable.
  }
}

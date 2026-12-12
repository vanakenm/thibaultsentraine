const PREFIX = 'thibault-sentraine:'

/** Returns null when nothing is stored, or when storage is unreadable. */
export function load<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw === null ? null : (JSON.parse(raw) as T)
  } catch {
    return null
  }
}

export function save(key: string, value: unknown) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
  } catch {
    // Storage full or blocked: the exercise still works, it just isn't kept.
  }
}

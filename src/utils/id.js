/**
 * Creates a unique ID string for prompts and defaults.
 * Uses crypto.randomUUID when available, with a safe fallback.
 * @returns {string} A unique ID string.
 */
export function createId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

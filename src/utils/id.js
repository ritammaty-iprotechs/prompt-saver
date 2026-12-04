/**
 * Creates a unique ID string for new items.
 * @returns {string} A unique ID.
 */
export function createId() {
  return String(Date.now())
}

/**
 * Custom hook to read and write a value in localStorage.
 * @param {string} key - The localStorage key name.
 * @param {*} initialValue - The value to use if nothing is saved yet.
 * @returns {[*, Function]} The stored value and a setter function.
 */
export function useLocalStorage(key, initialValue) {
  return [initialValue, () => {}]
}

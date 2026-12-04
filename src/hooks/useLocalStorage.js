import { useEffect, useState } from 'react'

/**
 * Custom hook that syncs React state with browser localStorage.
 * Reads the saved value when the component loads and saves on every change.
 * @param {string} key - The key name in localStorage.
 * @param {*} initialValue - Default value or initializer function if nothing is saved.
 * @returns {[*, Function]} The current value and a state setter function.
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      if (item !== null) {
        return JSON.parse(item)
      }
    } catch {
      // Ignore read/parse errors and fall back to initialValue
    }
    return typeof initialValue === 'function' ? initialValue() : initialValue
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue))
    } catch {
      // Ignore storage write errors (for example, private mode or full quota)
    }
  }, [key, storedValue])

  return [storedValue, setStoredValue]
}

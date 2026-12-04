/**
 * Shows a small temporary popup message on the screen.
 * @param {object} props - Component props.
 * @param {string} props.message - Text to display inside the toast.
 * @param {'info'|'error'} [props.type='info'] - Visual style of the toast.
 * @returns {JSX.Element|null} The Toast component or null when empty.
 */
function Toast({ message, type = 'info' }) {
  if (!message) return null

  const colorClasses =
    type === 'error'
      ? 'bg-red-600 text-white'
      : 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-5 right-5 z-50 rounded-lg px-4 py-2.5 text-sm font-medium shadow-lg ${colorClasses}`}
    >
      {message}
    </div>
  )
}

export default Toast

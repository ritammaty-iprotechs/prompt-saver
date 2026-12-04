/**
 * Optional context textarea with an ON/OFF toggle ("Add my context").
 * Hides the textarea when OFF.
 * @param {object} props - Component props.
 * @param {boolean} props.enabled - Whether context is turned ON.
 * @param {Function} props.onToggle - Called with the new boolean state.
 * @param {string} props.value - Current context text.
 * @param {Function} props.onChange - Called with the new text when typing.
 * @returns {JSX.Element} The ContextBox component.
 */
function ContextBox({ enabled, onToggle, value, onChange }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor="context-toggle"
          className="text-base font-semibold text-slate-800 dark:text-slate-100"
        >
          Add my context
        </label>

        <button
          id="context-toggle"
          type="button"
          role="switch"
          aria-checked={enabled}
          onClick={() => onToggle(!enabled)}
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
            enabled
              ? 'bg-indigo-600 text-white dark:bg-indigo-500'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
          }`}
        >
          <span>{enabled ? 'ON' : 'OFF'}</span>
        </button>
      </div>

      {enabled && (
        <div className="mt-3">
          <label
            htmlFor="context-input"
            className="block text-xs font-medium text-slate-600 dark:text-slate-400"
          >
            Extra background info (project details, role, or files)
          </label>
          <textarea
            id="context-input"
            rows={3}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Paste optional context here..."
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:ring-indigo-500/40"
          />
        </div>
      )}
    </section>
  )
}

export default ContextBox

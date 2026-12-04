import { useState } from 'react'
import DefaultPromptForm from './DefaultPromptForm'

/**
 * Lets the user pick a default prompt from a dropdown, view its text,
 * and add a new default prompt.
 * @param {object} props - Component props.
 * @param {Array} props.defaults - List of saved default prompt objects.
 * @param {string} props.selectedId - Currently selected default prompt ID.
 * @param {Function} props.onSelect - Called with the new ID when selection changes.
 * @param {Function} props.onAdd - Called with { name, text } to create a new default.
 * @returns {JSX.Element} The DefaultPromptManager component.
 */
function DefaultPromptManager({ defaults, selectedId, onSelect, onAdd }) {
  const [showForm, setShowForm] = useState(false)

  const selectedDefault = defaults.find((item) => item.id === selectedId) || defaults[0] || null

  /**
   * Saves a new default prompt and hides the form.
   * @param {{ name: string, text: string }} data - New default prompt data.
   */
  function handleSaveNew(data) {
    onAdd(data)
    setShowForm(false)
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-semibold text-slate-800">Default Rules</h2>
        <button
          type="button"
          onClick={() => setShowForm((prev) => !prev)}
          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
        >
          {showForm ? 'Close' : '+ New default'}
        </button>
      </div>

      <div className="mt-3">
        <label htmlFor="default-select" className="block text-xs font-medium text-slate-600">
          Choose rule set
        </label>
        <select
          id="default-select"
          value={selectedDefault ? selectedDefault.id : ''}
          onChange={(e) => onSelect(e.target.value)}
          disabled={defaults.length === 0}
          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 disabled:bg-slate-100"
        >
          {defaults.length === 0 ? (
            <option value="">No default rules saved</option>
          ) : (
            defaults.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))
          )}
        </select>
      </div>

      {selectedDefault && (
        <pre className="mt-3 whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-50 p-3 font-sans text-xs leading-relaxed text-slate-700">
          {selectedDefault.text}
        </pre>
      )}

      {showForm && (
        <DefaultPromptForm onSave={handleSaveNew} onCancel={() => setShowForm(false)} />
      )}
    </section>
  )
}

export default DefaultPromptManager

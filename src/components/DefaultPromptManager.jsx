import { useState } from 'react'
import DefaultPromptForm from './DefaultPromptForm'

/**
 * Lets the user pick, add, edit, and delete default prompts.
 * @param {object} props - Component props.
 * @param {Array} props.defaults - List of saved default prompt objects.
 * @param {string} props.selectedId - Currently selected default prompt ID.
 * @param {Function} props.onSelect - Called with the new ID when selection changes.
 * @param {Function} props.onAdd - Called with { name, text } to create a new default.
 * @param {Function} props.onEdit - Called with (id, { name, text }) to update a default.
 * @param {Function} props.onDelete - Called with (id) to delete a default.
 * @returns {JSX.Element} The DefaultPromptManager component.
 */
function DefaultPromptManager({ defaults, selectedId, onSelect, onAdd, onEdit, onDelete }) {
  const [mode, setMode] = useState('idle') // 'idle' | 'add' | 'edit'

  const selectedDefault = defaults.find((item) => item.id === selectedId) || defaults[0] || null

  /**
   * Saves a new default prompt and closes the form.
   * @param {{ name: string, text: string }} data - New default prompt data.
   */
  function handleSaveNew(data) {
    onAdd(data)
    setMode('idle')
  }

  /**
   * Updates the currently selected default prompt and closes the edit form.
   * @param {{ name: string, text: string }} data - Updated default prompt data.
   */
  function handleSaveEdit(data) {
    if (!selectedDefault) return
    onEdit(selectedDefault.id, data)
    setMode('idle')
  }

  /**
   * Asks for confirmation and deletes the selected default prompt.
   */
  function handleDeleteClick() {
    if (!selectedDefault) return
    const confirmed = window.confirm(
      `Delete default rule set "${selectedDefault.name}"? This cannot be undone.`
    )
    if (confirmed) {
      onDelete(selectedDefault.id)
      setMode('idle')
    }
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-semibold text-slate-800 dark:text-slate-100">
          Default Rules
        </h2>
        <button
          type="button"
          onClick={() => setMode((prev) => (prev === 'add' ? 'idle' : 'add'))}
          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          {mode === 'add' ? 'Close' : '+ New default'}
        </button>
      </div>

      <div className="mt-3">
        <label
          htmlFor="default-select"
          className="block text-xs font-medium text-slate-600 dark:text-slate-400"
        >
          Choose rule set
        </label>
        <div className="mt-1 flex items-center gap-2">
          <select
            id="default-select"
            value={selectedDefault ? selectedDefault.id : ''}
            onChange={(e) => {
              onSelect(e.target.value)
              setMode('idle')
            }}
            disabled={defaults.length === 0}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 disabled:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:ring-indigo-500/40 dark:disabled:bg-slate-800/50"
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

          {selectedDefault && (
            <>
              <button
                type="button"
                onClick={() => setMode((prev) => (prev === 'edit' ? 'idle' : 'edit'))}
                className="shrink-0 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                {mode === 'edit' ? 'Cancel' : 'Edit'}
              </button>
              <button
                type="button"
                onClick={handleDeleteClick}
                className="shrink-0 rounded-lg border border-red-200 bg-white px-2.5 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 dark:border-red-900/60 dark:bg-slate-800 dark:text-red-400 dark:hover:bg-red-950/50"
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>

      {selectedDefault && mode !== 'edit' && (
        <pre className="mt-3 whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-50 p-3 font-sans text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
          {selectedDefault.text}
        </pre>
      )}

      {mode === 'add' && (
        <DefaultPromptForm onSave={handleSaveNew} onCancel={() => setMode('idle')} />
      )}

      {mode === 'edit' && selectedDefault && (
        <DefaultPromptForm
          key={selectedDefault.id}
          initialName={selectedDefault.name}
          initialText={selectedDefault.text}
          submitLabel="Update default"
          onSave={handleSaveEdit}
          onCancel={() => setMode('idle')}
        />
      )}
    </section>
  )
}

export default DefaultPromptManager

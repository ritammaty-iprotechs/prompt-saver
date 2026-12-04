import { useState } from 'react'

/**
 * Form to add or edit a default prompt with a name and rules text.
 * @param {object} props - Component props.
 * @param {string} [props.initialName=''] - Starting name when editing.
 * @param {string} [props.initialText=''] - Starting rules text when editing.
 * @param {string} [props.submitLabel='Save default'] - Label for the submit button.
 * @param {Function} props.onSave - Called with { name, text } when valid.
 * @param {Function} props.onCancel - Called when the user cancels.
 * @returns {JSX.Element} The DefaultPromptForm component.
 */
function DefaultPromptForm({
  initialName = '',
  initialText = '',
  submitLabel = 'Save default',
  onSave,
  onCancel,
}) {
  const [name, setName] = useState(initialName)
  const [text, setText] = useState(initialText)
  const [error, setError] = useState('')

  /**
   * Checks inputs and sends the default prompt data to the parent.
   * @param {Event} event - Form submit event.
   */
  function handleSubmit(event) {
    event.preventDefault()
    const cleanName = name.trim()
    const cleanText = text.trim()

    if (!cleanName || !cleanText) {
      setError('Please enter both a name and the rules text.')
      return
    }

    onSave({ name: cleanName, text: cleanText })
    setName('')
    setText('')
    setError('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-3 space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/60"
    >
      <div>
        <label
          htmlFor="default-name"
          className="block text-xs font-medium text-slate-700 dark:text-slate-300"
        >
          Rule Set Name
        </label>
        <input
          id="default-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. React Coding Rules"
          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-indigo-500/40"
        />
      </div>

      <div>
        <label
          htmlFor="default-text"
          className="block text-xs font-medium text-slate-700 dark:text-slate-300"
        >
          Default Rules Text
        </label>
        <textarea
          id="default-text"
          rows={4}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="- Follow step by step..."
          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-indigo-500/40"
        />
      </div>

      {error && <p className="text-xs font-medium text-red-600 dark:text-red-400">{error}</p>}

      <div className="flex items-center gap-2">
        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400"
        >
          {submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

export default DefaultPromptForm

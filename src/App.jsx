import { useCallback, useEffect, useRef, useState } from 'react'
import DefaultPromptManager from './components/DefaultPromptManager'
import ContextBox from './components/ContextBox'
import ContentBox from './components/ContentBox'
import FinalPreview from './components/FinalPreview'
import SavedList from './components/SavedList'
import Toast from './components/Toast'
import { copyTextToClipboard } from './utils/clipboard'
import { useLocalStorage } from './hooks/useLocalStorage'
import { buildFinalPrompt } from './utils/buildFinalPrompt'
import { createId } from './utils/id'

const SEED_DEFAULT_TEXT = `- Follow step by step.
- Explain in simple English.
- Give the answer in key points.
- Keep the same style as the existing codebase.
- Add JSDoc (/** */) comments for every function.`

/**
 * Builds the starter list of default prompts on the first app open.
 * @returns {Array} Array containing the starter "My Daily Rules" prompt.
 */
function createSeedDefaults() {
  return [
    {
      id: createId(),
      name: 'My Daily Rules',
      text: SEED_DEFAULT_TEXT,
      createdAt: Date.now(),
    },
  ]
}

/**
 * Checks if an imported JSON object has the expected Prompt Saver backup shape.
 * @param {*} data - Parsed JSON data from the uploaded file.
 * @returns {boolean} True if the backup structure is valid.
 */
function isValidBackupData(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return false
  }
  if (!Array.isArray(data.ps_defaults) || !Array.isArray(data.ps_saved)) {
    return false
  }
  if (!data.ps_settings || typeof data.ps_settings !== 'object' || Array.isArray(data.ps_settings)) {
    return false
  }

  const validDefaults = data.ps_defaults.every(
    (item) =>
      item &&
      typeof item === 'object' &&
      typeof item.id === 'string' &&
      typeof item.name === 'string' &&
      typeof item.text === 'string'
  )

  const validSaved = data.ps_saved.every(
    (item) =>
      item &&
      typeof item === 'object' &&
      typeof item.id === 'string' &&
      typeof item.title === 'string' &&
      typeof item.finalPrompt === 'string'
  )

  return validDefaults && validSaved
}

/**
 * Main application component for Prompt Saver.
 * Manages state in localStorage and renders the two-column layout.
 * @returns {JSX.Element} The rendered App component.
 */
function App() {
  const [defaults, setDefaults] = useLocalStorage('ps_defaults', createSeedDefaults)
  const [savedPrompts, setSavedPrompts] = useLocalStorage('ps_saved', [])
  const [settings, setSettings] = useLocalStorage('ps_settings', {
    selectedDefaultId: '',
    useContext: false,
  })
  const [content, setContent] = useState('')
  const [context, setContext] = useState('')
  const [toast, setToast] = useState({ message: '', type: 'info' })
  const toastTimerRef = useRef(null)
  const fileInputRef = useRef(null)

  /**
   * Shows a toast message for 2.5 seconds.
   * @param {string} message - Message to show.
   * @param {'info'|'error'} [type='info'] - Toast style.
   */
  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type })
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current)
    }
    toastTimerRef.current = setTimeout(() => {
      setToast({ message: '', type: 'info' })
    }, 2500)
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current)
      }
    }
  }, [])

  const activeDefault =
    defaults.find((item) => item.id === settings.selectedDefaultId) || defaults[0] || null

  const finalPrompt = buildFinalPrompt({
    defaultText: activeDefault ? activeDefault.text : '',
    context,
    useContext: Boolean(settings.useContext),
    content,
  })

  useEffect(() => {
    /**
     * Copies the final prompt when the user presses Ctrl+Enter or Cmd+Enter.
     * @param {KeyboardEvent} event - Global keydown event.
     */
    async function handleKeyDown(event) {
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        if (!finalPrompt.trim()) return
        event.preventDefault()
        const ok = await copyTextToClipboard(finalPrompt)
        if (ok) {
          showToast('Copied!')
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [finalPrompt, showToast])

  /**
   * Updates the selected default prompt ID in settings.
   * @param {string} id - The ID of the chosen default prompt.
   */
  function handleSelectDefault(id) {
    setSettings((prev) => ({ ...prev, selectedDefaultId: id }))
  }

  /**
   * Adds a new default prompt and selects it right away.
   * @param {{ name: string, text: string }} data - The name and text of the new default.
   */
  function handleAddDefault({ name, text }) {
    const newItem = {
      id: createId(),
      name,
      text,
      createdAt: Date.now(),
    }
    setDefaults((prev) => [...prev, newItem])
    setSettings((prev) => ({ ...prev, selectedDefaultId: newItem.id }))
  }

  /**
   * Updates an existing default prompt's name and text.
   * @param {string} id - The ID of the default prompt to update.
   * @param {{ name: string, text: string }} data - Updated name and text.
   */
  function handleEditDefault(id, { name, text }) {
    setDefaults((prev) =>
      prev.map((item) => (item.id === id ? { ...item, name, text } : item))
    )
  }

  /**
   * Deletes a default prompt and picks the first remaining one if needed.
   * @param {string} id - The ID of the default prompt to delete.
   */
  function handleDeleteDefault(id) {
    const remaining = defaults.filter((item) => item.id !== id)
    setDefaults(remaining)
    if (activeDefault && activeDefault.id === id) {
      setSettings((prev) => ({
        ...prev,
        selectedDefaultId: remaining[0] ? remaining[0].id : '',
      }))
    }
  }

  /**
   * Turns the optional context box ON or OFF and saves it in settings.
   * @param {boolean} nextValue - New toggle state.
   */
  function handleToggleContext(nextValue) {
    setSettings((prev) => ({ ...prev, useContext: nextValue }))
  }

  /**
   * Asks for a title and saves the current prompt to localStorage.
   */
  function handleSavePrompt() {
    if (!finalPrompt.trim()) return
    const defaultTitle = content.trim().slice(0, 40) || 'Untitled prompt'
    const entered = window.prompt('Enter a title for this prompt:', defaultTitle)
    if (entered === null) return

    const newItem = {
      id: createId(),
      title: entered.trim() || defaultTitle,
      defaultName: activeDefault ? activeDefault.name : '',
      context: settings.useContext ? context : '',
      content,
      finalPrompt,
      createdAt: Date.now(),
    }

    setSavedPrompts((prev) => [newItem, ...prev])
    showToast('Prompt saved!')
  }

  /**
   * Loads a saved prompt back into the editor boxes.
   * @param {object} item - The saved prompt to load.
   */
  function handleLoadPrompt(item) {
    setContent(item.content || '')
    setContext(item.context || '')

    const matchedDefault = defaults.find((d) => d.name === item.defaultName)
    setSettings((prev) => ({
      ...prev,
      useContext: Boolean(item.context && item.context.trim()),
      selectedDefaultId: matchedDefault ? matchedDefault.id : prev.selectedDefaultId,
    }))
    showToast('Prompt loaded!')
  }

  /**
   * Deletes a saved prompt by ID.
   * @param {string} id - The ID of the saved prompt to remove.
   */
  function handleDeleteSaved(id) {
    setSavedPrompts((prev) => prev.filter((item) => item.id !== id))
  }

  const sortedSavedPrompts = [...savedPrompts].sort((a, b) => b.createdAt - a.createdAt)

  /**
   * Downloads all defaults, saved prompts, and settings as a JSON backup file.
   */
  function handleExportBackup() {
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      ps_defaults: defaults,
      ps_saved: savedPrompts,
      ps_settings: settings,
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'prompt-saver-backup.json'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    showToast('Backup exported!')
  }

  /**
   * Reads an uploaded JSON backup file, validates it, and replaces current data after confirmation.
   * @param {Event} event - File input change event.
   */
  async function handleImportBackup(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    try {
      const rawText = await file.text()
      const parsed = JSON.parse(rawText)

      if (!isValidBackupData(parsed)) {
        showToast('Invalid backup file.', 'error')
        return
      }

      const confirmed = window.confirm(
        'This will replace your current default rules, saved prompts, and settings. Continue?'
      )
      if (!confirmed) return

      setDefaults(parsed.ps_defaults)
      setSavedPrompts(parsed.ps_saved)
      setSettings({
        selectedDefaultId: parsed.ps_settings.selectedDefaultId || '',
        useContext: Boolean(parsed.ps_settings.useContext),
      })
      showToast('Backup imported!')
    } catch {
      showToast('Could not read backup file.', 'error')
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Prompt Saver</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Combine your daily rules with your new task in one click.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportBackup}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Export
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Import
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleImportBackup}
              className="hidden"
              aria-label="Import backup JSON file"
            />
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <DefaultPromptManager
            defaults={defaults}
            selectedId={activeDefault ? activeDefault.id : ''}
            onSelect={handleSelectDefault}
            onAdd={handleAddDefault}
            onEdit={handleEditDefault}
            onDelete={handleDeleteDefault}
          />
          <ContextBox
            enabled={Boolean(settings.useContext)}
            onToggle={handleToggleContext}
            value={context}
            onChange={setContext}
          />
          <ContentBox value={content} onChange={setContent} />
        </div>

        <div className="flex flex-col gap-6">
          <FinalPreview
            finalPrompt={finalPrompt}
            onCopied={() => showToast('Copied!')}
            onSave={handleSavePrompt}
          />
          <SavedList
            items={sortedSavedPrompts}
            onLoad={handleLoadPrompt}
            onDelete={handleDeleteSaved}
            onCopied={() => showToast('Copied!')}
          />
        </div>
      </main>

      <Toast message={toast.message} type={toast.type} />
    </div>
  )
}

export default App

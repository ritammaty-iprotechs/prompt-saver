import { copyTextToClipboard } from '../utils/clipboard'

/**
 * Button that copies the given text to the clipboard.
 * Disabled when the text is empty.
 * @param {object} props - Component props.
 * @param {string} props.text - Text to copy when clicked.
 * @param {Function} [props.onCopied] - Called after a successful copy.
 * @param {string} [props.label='Copy'] - Button text.
 * @param {string} [props.className=''] - Extra CSS classes.
 * @returns {JSX.Element} The CopyButton component.
 */
function CopyButton({ text, onCopied, label = 'Copy', className = '' }) {
  const isEmpty = !text || !text.trim()

  /**
   * Copies text and notifies the parent if it worked.
   */
  async function handleCopy() {
    if (isEmpty) return
    const ok = await copyTextToClipboard(text)
    if (ok && onCopied) {
      onCopied()
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      disabled={isEmpty}
      className={`rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:focus-visible:ring-offset-slate-900 ${className}`}
    >
      {label}
    </button>
  )
}

export default CopyButton

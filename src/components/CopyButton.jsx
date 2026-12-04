/**
 * Copies text to the clipboard with a fallback for older browsers.
 * @param {string} text - The text to copy.
 * @returns {Promise<boolean>} True if copy succeeded, false otherwise.
 */
async function copyTextToClipboard(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fall through to textarea fallback
    }
  }

  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(textarea)
    return ok
  } catch {
    return false
  }
}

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
      className={`rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40 ${className}`}
    >
      {label}
    </button>
  )
}

export default CopyButton

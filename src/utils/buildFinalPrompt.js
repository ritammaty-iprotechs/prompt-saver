/**
 * Joins default rules, optional context, and task content into one final prompt.
 * Skips any empty parts and avoids extra blank lines.
 * @param {object} params - Prompt parts.
 * @param {string} [params.defaultText=''] - Selected default rules text.
 * @param {string} [params.context=''] - Optional context text.
 * @param {boolean} [params.useContext=false] - Whether context is turned ON.
 * @param {string} [params.content=''] - Main task content text.
 * @returns {string} The formatted final prompt.
 */
export function buildFinalPrompt({
  defaultText = '',
  context = '',
  useContext = false,
  content = '',
} = {}) {
  const parts = []

  const cleanDefault = defaultText.trim()
  if (cleanDefault) {
    parts.push(`[DEFAULT RULES]\n${cleanDefault}`)
  }

  const cleanContext = context.trim()
  if (useContext && cleanContext) {
    parts.push(`[CONTEXT]\n${cleanContext}`)
  }

  const cleanContent = content.trim()
  if (cleanContent) {
    parts.push(`[TASK]\n${cleanContent}`)
  }

  return parts.join('\n\n')
}

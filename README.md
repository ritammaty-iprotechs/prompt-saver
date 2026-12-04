# Prompt Saver

**Prompt Saver** helps you save your daily prompt instructions once and combine them automatically with your new task — no more re-typing the same rules every day.

## Final Prompt Formula

```text
Final Prompt = {Default Rules} + {Context (optional)} + {Task}
```

## Features

- **Default Rules Manager:** Comes with a starter `"My Daily Rules"` preset. Create, select, edit, and delete rule sets with confirmation.
- **Optional Context Toggle:** Turn `"Add my context"` ON or OFF. When OFF, the context box is hidden and excluded from the final prompt.
- **Task Input Box:** Large textarea with live character count and a **Clear** button.
- **Live Final Prompt Preview:** Updates as you type with clear `[DEFAULT RULES]`, `[CONTEXT]`, and `[TASK]` labels and no extra blank lines.
- **One-Click Copy & Shortcut:** Copy with `navigator.clipboard` (plus fallback), `"Copied!"` toast, and `Ctrl + Enter` / `Cmd + Enter` keyboard shortcut.
- **Save, Load & Search Prompts:** Save final prompts with a title, load them back into the editor, delete them, or search by title and task content.
- **Backup (Export & Import):** Export all data to `prompt-saver-backup.json` and import JSON backups with validation and confirmation.
- **System Dark Mode:** Automatically follows your OS light/dark theme.
- **Local Storage Persistence:** Everything stays in your browser (`ps_defaults`, `ps_saved`, `ps_settings`) — no backend or login required.

## Tech Stack

- React 19 + Vite (JavaScript)
- Tailwind CSS
- Browser `localStorage`

## How to Run Locally

```bash
npm install
npm run dev
```

## How to Build

```bash
npm run build
```

## Folder Structure

```text
src/
  components/
    ContentBox.jsx
    ContextBox.jsx
    CopyButton.jsx
    DefaultPromptForm.jsx
    DefaultPromptManager.jsx
    FinalPreview.jsx
    SavedItem.jsx
    SavedList.jsx
    Toast.jsx
  hooks/
    useLocalStorage.js
  utils/
    buildFinalPrompt.js
    clipboard.js
    id.js
  App.jsx
  index.css
  main.jsx
```

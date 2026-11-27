import type { Register } from 'claude-code'

// A message counts as "long" past either limit.
const MIN_WORDS = 80
const MIN_CHARS = 500

const INSTRUCTIONS = `[message-sorter] The user's message above is long. HOLD it: do not run tools, edit files or start the work yet.
Reply with only this, in this order:

**Goal** — one sentence: what they ultimately want.
**Facts** — bullet list of the context, constraints and details they gave (no new assumptions).
**Asks** — numbered list of the concrete things they want done.

Then, ONLY if something in the message can genuinely be read two ways, add **Questions** with at most 3 short questions, each naming both readings. If nothing is ambiguous, skip this section entirely — do not invent questions.

Finally, **Clear version** — the whole request rewritten as one tight, unambiguous message (if you asked questions, write it with your best guess and mark the guessed parts).

End by asking them to confirm (or answer the questions) before you proceed. When they confirm, act on the clear version.`

export const register: Register = on => {
  on('prompt.submit', ($, e, next) => {
    if (e.drop !== undefined || e.command || e.origin) return next(e)

    const text = e.text.trim()
    const words = text.split(/\s+/).filter(Boolean).length
    if (words < MIN_WORDS && text.length < MIN_CHARS) return next(e)

    $.ui.toast('Long message held — sorting into Goal / Facts / Asks')
    return next({ ...e, context: [...(e.context ?? []), INSTRUCTIONS] })
  })
}

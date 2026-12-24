# Destructive actions and confirmations

Destructive design balances protection with friction. Make the dangerous action hard to do by accident, easy to recover from when possible, and never annoying for reversible work.

## Choosing the level of protection

- **Undo before confirmation.** Reversible actions happen immediately and offer undo. Confirmations are for irreversible, high-impact, or hard-to-reverse actions.
- **Escalation by severity.** Reversible: act + undo. Risky but recoverable: confirm + remember option. Irreversible or large-scale: explicit confirmation naming count and consequence; for extreme loss, require typing the object name or re-selecting it. Never put a destructive action where the primary action usually sits.
- **Avoid confirmation fatigue.** Never confirm reversible actions, routine saves, or low-risk toggles. Never use a modal for inline edits or routine success; a toast naming what happened is enough. Destructive menu items are separated from normal items and marked with danger color and an icon or label.
- **Give recovery.** Where the platform allows, provide undo, recycle bin, version history, or a grace window before permanent deletion.

## Confirmation anatomy

- **Name the object and consequence.** The dialog identifies exactly what is affected and what will happen, using a verb-first destructive label instead of OK or Yes.
- **Safe defaults.** Style the destructive button as danger and focus the safe action by default. Escape cancels; clicking the backdrop never confirms. Focus is trapped and returned to the trigger.
- **Preserve input on error.** Show errors inline next to the cause with what happened, why, and the next step. Never clear typed content after an error.

## "Don't ask again"

- **When it applies.** When an action is confirmed repeatedly and the consequence is bounded and recoverable, place an unchecked checkbox beside the confirmation actions whose label states the exact scope.
- **Behavior.** It is unchecked by default, persists the preference, applies only to that action class and context, never silently re-enables itself, and can be turned back on in settings.
- **Hard limits.** Never offer it for irreversible data loss, account deletion, or bulk destructive operations; those keep a deliberate confirmation every time.
- **Accessibility.** The checkbox must be keyboard reachable with a visible label and a checked state visible without color.

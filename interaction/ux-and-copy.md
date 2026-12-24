# UX, content, and copywriting

Good UX makes the next step obvious before the user asks. Words, defaults, errors, and feedback are part of the interface, not decoration on top of it.

## Orientation and language

- **Answer in two seconds.** Where am I, what can I do here, and what happens if I do it? If the screen cannot answer, fix structure and labels before styling.
- **Labels name outcomes.** Buttons say the result in the user's words — save changes, create project, delete three files — never OK, Submit, Confirm, or Yes. One verb per button. A dialog's buttons must still make sense with its title hidden.
- **One name through the flow.** The button, its loading state, its confirmation, and the resulting state use the same verb and noun. An action called "Publish" shows "Publishing…" and "Published". Never rename a concept between screens, labels, and messages.
- **One language, one term.** Use one UI language and one term per concept everywhere. Synonyms read as different features. Replace internal system names with the user's words.
- **Navigation orientation.** Active navigation, page title, and breadcrumb agree. The nav label and the destination title use the same words. Depth beyond two levels uses breadcrumbs or search.
- **Tone and voice.** Plain verbs, sentence case, active voice, no hype, no filler. Match the brand's tone but never at the cost of clarity. Each piece of copy does one job: explain, label, guide, or confirm.

## States and feedback

- **Errors do not apologize or blame.** State what happened, why if known, and what to do next, next to the cause. No filler, no vague "Something went wrong" when a cause and fix are known, no internal codes as the only explanation.
- **Empty states teach.** Say what belongs here, why it matters, and offer exactly one primary action. Never show a bare table with headers or the word "No data".
- **Disabled is explained.** Disable a control only when the reason is obvious; otherwise keep it enabled, validate on submit, or state the reason next to it. Never hide a control merely to show it is unavailable.
- **Progressive disclosure.** Common actions visible; rare actions in a clearly labeled overflow or secondary step. Never hide required fields or primary paths.
- **No dead ends.** Every state offers a next action, recovery path, or exit.

## Work protection and honesty

- **Ask once and prefill.** Never request the same information twice or in two places. Prefill what the system knows. Choose safe, sensible defaults.
- **Never lose work.** Auto-save drafts where appropriate, warn on unsaved changes, and never destroy typed text when a dialog or error appears.
- **Forms behave predictably.** Keep submit enabled until the request starts; validate on submit and blur; keep errors inline and focus the first invalid field; never clear input after error; warn before leaving with unsaved input; keep values across re-renders and hydration.
- **Native behavior is UX.** Enter submits, Escape cancels, Tab moves forward, Back works, Ctrl/Cmd+Z undoes, scrollbars scroll, selection and caret behave normally. Do not fight muscle memory.
- **Never fabricate.** No invented testimonials, metrics, customer logos, product screenshots, availability claims, or policies. If real content is missing, use clearly marked placeholder copy that names what is needed and keep its shape realistic.

## Content resilience

- **Make numbers explicit.** Show counts, progress, and steps in figures — results found, items done, steps remaining. Format dates, times, and numbers for the user's locale; use proper punctuation, ellipsis characters, and non-breaking spaces in units, shortcuts, and brand names.
- **Resilient content.** Design every container for short, average, and very long content: wrap, clamp, truncate with a way to read the full value, or scroll inside a controlled region. Handle empty, sparse, dense, and error states. Balance headings and avoid widows.

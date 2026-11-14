# FOOL.md

How to build an interface a first-time user can operate without being taught.

This is not a taste document. `SKILL.md` decides whether an interface is *good*. This one decides whether it is *obvious*. A screen can be beautiful and still make people feel stupid, and that failure is invisible to the person who built it — they already know where everything is. Assume the reader is not that person. Assume they are tired, on a phone, in a hurry, and have never seen this product.

The whole job is one sentence:

> **Every screen must answer three questions without being asked: where am I, what can I do here, what happens if I do it.**

If a screen cannot answer those in about two seconds, no amount of refinement fixes it.

---

## 0. The four rules

Everything below is an elaboration of these. When two rules conflict, the earlier one wins.

1. **Name it in the user's words, not the system's.** A button says what gets done, in the language the user already speaks. "Billing address", not "billing_addr". "Remove 3 files", not "Confirm".
2. **Show, don't make them recall.** Anything the user needs in order to act is on the screen at the moment of acting. Nothing important lives on the previous screen, in a tooltip, in the docs, or in the user's memory.
3. **One screen, one job.** If you cannot name the job in four words, the screen is two screens stacked together.
4. **Never let the user guess what happened.** Every action produces a visible result, and every wait has a visible status. Silence is the most expensive form of feedback.

A fifth, quieter rule that catches most of the rest: **if you had to explain it, it isn't done.** The explanation belongs in the design, not in an onboarding modal.

---

## 1. Before drawing anything — the dumb question test

Write these five sentences in plain language. If any of them needs a diagram, the scope is wrong.

```
Who:      <one specific person, in one situation: "a first-time admin at 2am">
Task:     <the one thing they came to do: "reset a locked account">
Entry:    <where they land and how they got there>
Success:  <what they see that proves it worked>
Failure:  <the most likely way they get stuck, and what the screen does about it>
```

Rules:

- **One primary task per screen.** Not one task per app — one per screen. If the screen serves two tasks, one of them is secondary and must look secondary, or it belongs on another screen.
- **Name the failure before building.** The most common stuck-point determines the layout. Design for the person who is about to get it wrong.
- **Write the button labels before the layout.** If you cannot label an action clearly, it is not clear in your head yet. Labels first, boxes second.
- **No feature without a first-user path.** "It's discoverable" is not a path. If the entry point is a hotkey, a right-click, or a hover, it is not discoverable.

---

## 2. Structure — the screen should teach its own shape

- **One focal element per screen.** The eye lands somewhere first, and that place is where the task happens. Two focal points means the user chooses at random.
- **Top-to-bottom = decision order.** Reading order should equal task order. Anything that must be read *after* something else goes below it. Never ask for information the user can only supply by scrolling back up.
- **Progressive disclosure over completeness.** Show what the common case needs. Put the rest behind "More options", an overflow menu, or a second step. Hiding *rare* things is good design; hiding *required* things is a trap.
- **Never hide what's required.** A field needed to finish must be visible when the user starts, not revealed after they submit.
- **Group by meaning, not by type.** Two fields that belong to the same real-world thing sit together, even if the database stores them in different tables. That is your job, not theirs.
- **Depth ≤ 2.** Home → detail. Anything three levels deep will be lost. Use search, breadcrumbs, or a wider layout instead of a third level.
- **Navigation is a question of "where am I".** Persistent nav, a visible title that matches the nav item the user clicked, and a highlighted current section. If the user cannot point at the screen and say which section they are in, the nav has failed.
- **Labels above fields, always.** Not placeholders, not floating labels that vanish, not left-aligned labels far from the input. A placeholder disappears exactly when the user needs it most — while typing.

Layout defaults that keep people oriented:

| Thing | Default |
|---|---|
| Primary action position | Right side of the content area, or bottom-right of a form; same place on every screen |
| Back / cancel | Left of, or quieter than, the primary — never look equal to it |
| Page title | Top-left, same size on every screen in the flow; it is the anchor |
| Destructive action | Separate from the primary, visually distinct, never adjacent by accident |
| Long forms | Grouped in sections of ≤7 fields, each with a heading that names the real-world thing |
| Nested navigation | One level of tabs or sidebar. Not tabs inside a sidebar inside a menu |

---

## 3. Words — the cheapest usability fix there is

Most "confusing" interfaces are not confusing. They are badly worded.

**Buttons name the outcome.** The label is the result, not the mechanism.

| Don't | Do |
|---|---|
| OK / Submit / Confirm / Yes | Save changes / Create project / Delete 3 files |
| Proceed | Continue to payment |
| Update | Save address |
| Cancel (in a destructive dialog, ambiguous) | Keep the file / Delete the file |
| Advanced | Delivery options |

Rules for buttons:

- **The primary button restates the task.** "Create project" on a screen titled "New project" — the click and the screen agree.
- **A dialog's two buttons must not be "Yes"/"No".** Both must be readable on their own with the dialog title hidden. If they are not, the dialog asks a question the user cannot answer.
- **One verb per button.** "Save and continue" is two actions; decide which one the user expects and do that.
- **Destructive labels are literal.** "Delete project and 42 files" — the count and the consequence, not "Confirm".

**Errors say three things:** what happened, why, and what to do next.

```
✗ Invalid input
✗ Error 422
✓ Password must be at least 12 characters. You entered 8.
✓ We couldn't save your changes because the connection dropped. Your text is still here — try again.
```

**Empty states are the best onboarding you get for free.** A blank screen should say: what goes here, why it matters, and give exactly one action.

```
No invoices yet
Invoices you send to clients appear here.
[Create your first invoice]
```

Not: "No data." Not: an empty table with headers and nothing else.

**Say the number.** "42 results", "3 of 7 done", "2 days left". Vague status is a guess; a number is a fact.

**One language, one term.** If the nav says "Members", the page says "Members", the button says "Add member", and the error says "member" — not "user", "person", "participant", "collaborator". Synonyms read as different features, and users will ask which one they need.

**No internal names.** If the field is called `tenant_id` in the database, it is called "Organisation" on screen. If you catch yourself writing "entity", "record", "metadata", "instance", "resource" — you are describing the system, not the user's world.

---

## 4. State — the difference between "works" and "trustworthy"

An interface that only shows its happy path is a demo. Every element that can change has states, and every one must be visible.

For every interactive element: **default, hover, active, focus-visible, disabled, loading**. For every region that loads data: **loading, empty, error, success**. For every list: **one item, many items, too many items, extremely long text**.

Specifics that people forget:

- **Disabled is not the same as hidden.** A disabled control tells the user the action exists; a hidden one tells them nothing. Disable only when the reason is obvious, and say the reason next to it when it isn't.
- **Loading is not a spinner in the middle of the screen.** Disable the trigger, show progress in the thing that is loading, keep the rest of the screen usable.
- **Skeleton over spinner** for content areas — it shows the shape of what is coming, which is orientation.
- **Never clear the form on error.** Preserve every keystroke. Losing typed text is the single most enraging bug in software.
- **Errors next to the cause.** A message at the top of a 20-field form is a message that says "somewhere in here". Inline, at the field, always.
- **Selection is visible and unmistakable.** If a user cannot tell which item is selected without moving the mouse, the selected state is too weak.
- **Success confirms, then gets out of the way.** A toast that names what happened ("Address saved") beats a modal that demands a click.

---

## 5. Interaction — make the obvious thing easy and the dangerous thing hard

- **Affordance must match reality.** Anything clickable looks clickable: cursor, hover, a visible boundary. Anything that looks clickable must be. A card that is sometimes a link and sometimes not is a lie.
- **Never rely on hover alone.** Everything hover reveals — actions, tooltips, menus, delete buttons — must also be reachable by keyboard and touch. Hover is a shortcut, not a door.
- **Undo beats confirmation.** For anything reversible, act immediately and offer undo. Confirmation dialogs get dismissed reflexively within a week. Reserve a real confirmation for irreversible work, and make the user type or re-select something only when the loss is genuinely unrecoverable.
- **Ask once.** Never ask the same information twice, in two places, or in two steps.
- **Prefill what you can know.** Today's date, the user's own name, the item they right-clicked, the previous choice. Every empty field the user fills with information the system already had is a design failure.
- **Keep the user's work.** Drafts auto-save. Unsaved-change warnings exist. Closing a dialog never destroys typing.
- **Defaults are decisions.** A well-chosen default means the user can press the primary button and be right. A bad default is a trap that most users will fall into.
- **Match the platform.** Escape closes, Enter submits, Tab moves forward, the browser back button works, Cmd/Ctrl+Z undoes, native scrollbars scroll, the OS text selection colour appears. Users do not read instructions — they use muscle memory from every other app they have ever used. Fighting it costs trust instantly.
- **Nothing moves under the cursor.** Buttons must not shift on hover, rows must not reorder on focus, and content must not appear above the thing being clicked.

---

## 6. Reading the screen as a stranger

No single check catches "confusing". This set does, and all six take under a minute.

1. **Two-second test.** Show the screen for two seconds, then hide it. What is this, and what is the main button? If the answer needs a second look, hierarchy is wrong.
2. **Squint test.** Blur it. The task and the primary action should still be the loudest things. If a decoration survives the blur and the button doesn't, the design is inverted.
3. **Grayscale test.** Remove colour. Grouping, priority and state must survive. If "selected" only exists as a colour, it does not exist.
4. **Delete test.** Remove one element. Is anything harder? If not, it was noise. Repeat until removing hurts.
5. **Stranger test.** Hand the screen to someone who has never seen it and say only "do X". Say nothing else. Every question they ask is a label you have to rewrite.
6. **Wrong-path test.** Do the thing a rushed user does: press the primary button with the form half-filled, click the destructive action once, go back mid-flow, reload. Each one must produce a clear, recoverable state.

Then run the specific ones:

- **Read every button label out of context** — cover the page, look only at the label. Still obvious? If not, rewrite it.
- **Read every error as if you were the user.** Does it tell you what to do, or what the developer did wrong?
- **Tab through the whole screen.** Can you reach everything, and can you see where you are at every step?
- **Zoom to 200%** and shrink the window to phone width. Nothing overlaps, nothing clips, nothing disappears.
- **Turn off JavaScript** (or block it). Is the content there? Content that requires a script to become visible is content that fails on a slow connection.
- **Use it with one hand, on a phone, outdoors.** Which controls are unreachable or unreadable?

---

## 7. The floor — things that are never acceptable

Each of these makes a screen unusable for a real group of people, and each is trivially avoidable.

- **Text under 4.5:1 contrast** for body copy; under 3:1 for large text and icons. Placeholder text is body copy.
- **Colour as the only signal.** "Red means error", "green means done", a red asterisk for required, colour-only selected states. Add a word, an icon, or a shape.
- **Placeholder-as-label.** Gone the moment typing starts.
- **Icon-only buttons with no label.** Except universally understood ones (close, search, play, back) — and even those get a `title` or tooltip and an accessible name.
- **Targets under 44×44px on touch**, under 24×24px on pointer.
- **Focus that is invisible or removed.** `outline: none` with no replacement makes keyboard use impossible.
- **A keyboard trap.** Focus must always be able to leave.
- **Auto-playing media, sound, or movement** with no pause control.
- **Content that only appears on hover** with no keyboard or touch path.
- **Timed dialogs** that expire while being read, with no warning.
- **Scrolling text, marquees, carousels that auto-advance** faster than reading speed.
- **A modal for something inline.** Modals interrupt, block, and hide context. Use them for decisions that must be made standalone, and nowhere else.
- **Two scrollbars, or a scroll container inside a page scroll**, unless the inner one is clearly a separate list.
- **Destructive actions that look like normal ones**, or that sit where the primary button usually sits.

---

## 8. Cheap wins, in order

If a screen feels bad and the cause is not obvious, do these in order. Each is independent and each is a real improvement.

1. **Make the primary action visually primary.** Bigger contrast, one filled button, everything else quieter. Half of all "confusing" screens are fixed here.
2. **Rewrite the button labels and the page title** to name the task.
3. **Add the empty and error states.** A screen with no empty state feels broken the first time it's empty, which is the first time anyone sees it.
4. **Add space between groups.** Proximity is the cheapest hierarchy tool that exists. 8px inside a group, 24px between groups.
5. **Add a label to every icon-only control.**
6. **Move errors from the top of the form to the field.**
7. **Delete one thing.** The third paragraph, the second column, the decorative icon, the redundant heading.
8. **Make the numbers explicit.** Result count, progress, counts on destructive actions.
9. **Add undo instead of a confirmation.**
10. **Make the current location visible** — title, active nav item, breadcrumb for depth ≥2.

---

## 9. Delivery checklist

Not a style review — a stranger-usability review. Every line is a yes/no a non-designer could answer by looking at the screen.

- [ ] I can say what this screen is for, in four words.
- [ ] The primary action is obvious in under two seconds, and there is exactly one.
- [ ] Every button label names its outcome; none says OK, Submit, or Yes.
- [ ] Cancelling a dialog's "Yes/No" pair still reads correctly with the title hidden.
- [ ] Every control the user needs is visible when they need it — nothing required is hidden behind a hover, menu, or placeholder.
- [ ] Empty, loading, error, and success states exist for every region that can be all four.
- [ ] Errors are inline, name the cause, and say what to do; nothing the user typed is lost.
- [ ] Every icon-only control has a text label or tooltip.
- [ ] Selected, current, and disabled states are visible without colour.
- [ ] The same concept has the same word on every screen.
- [ ] Nothing destructive looks ordinary, and nothing reversible demands a confirmation.
- [ ] Keyboard: Tab reaches everything, focus is visible everywhere, Escape closes overlays, focus returns where it came from.
- [ ] Native behaviour is unbroken: back button, Enter to submit, Cmd/Ctrl+Z, expected scroll.
- [ ] Works at phone width and at 200% zoom with no overlap, clip, or hidden content.
- [ ] Content is readable and present without JavaScript.
- [ ] A stranger, told only "do this", asked zero questions.

---

## 10. Anti-patterns with their replacements

| Smell | Why it fails | Do instead |
|---|---|---|
| "Are you sure?" on a reversible action | Reflexively dismissed; adds friction, removes none | Do it, show undo |
| Placeholder text as the only label | Vanishes while typing | Persistent label above the field |
| Disabled submit with no explanation | User cannot tell what's missing | Enable it, validate on submit, or say "Add an address to continue" next to it |
| Error toast at the top of the screen | No connection to the cause | Inline, at the field, with the fix |
| Icon-only toolbar with 12 glyphs | Requires decoding | Labelled buttons or 4–6 core actions plus an overflow menu |
| Auto-advancing carousel | Moves under the reader's eyes | Static, or explicit next/prev |
| Modal for a one-field edit | Blocks context for no reason | Inline edit |
| Multi-step wizard with no step count | User cannot estimate the cost | "Step 2 of 4", and let them go back |
| "Advanced settings" full of required options | Settings the user needs, hidden | Promote the required ones; the advanced group holds only genuinely optional things |
| Truncated text with no way to read it | Information withheld | Wrap it, or offer a tooltip/copy/expand |
| Empty table with headers | Looks broken | Empty state with one action |
| Same word, three spellings | Reads as three features | One term, one place to define it |
| Scroll-jacked page | Steals control | Normal scroll |
| Saves on blur silently | User can't tell if it saved | Explicit Save, or a visible "Saved" indicator |

---

## Closing

The measure of a simple interface is not how little it has. It is **how little the user has to figure out.** A screen with many controls can be obvious; a screen with three controls can be a puzzle. Clarity is not minimalism — it is the alignment of what the system does with what the user already expects.

When you are unsure, ask the question the user would ask, in their words, at the moment they would ask it. Then put the answer on the screen. That is the whole method.

---

*Companion to `SKILL.md`. That file decides whether an interface is designed well; this file decides whether it can be used by someone who wasn't in the room when it was built.*

# Typography and typesetting

Typography carries the voice of a piece and most of its legibility. Choose faces for the subject, build a disciplined scale, and set the details with care.

## Choosing typefaces

- **One or two families.** One family with weights is safest. Two are allowed when the role contrast is obvious: distinctive display with neutral body, or UI sans with mono for code, data, and measurement. Never three or more.
- **Match personality to subject.** Serif reads editorial, human, traditional, trustworthy; humanist sans reads warm and approachable; grotesque reads neutral, modern, institutional; geometric sans reads clean, engineered; mono reads technical; display faces carry the loudest voice. Choose from the subject's world, not from habit.
- **Product interfaces use legible, neutral UI faces.** Reserve decorative and worn display faces for marketing, posters, covers, and brand moments. Never set controls, tables, labels, or body copy in an expressive display face.
- **Monospace is a role, not a costume.** Use it for code, identifiers, numeric columns, shortcuts, timestamps, and technical metadata. Never for paragraphs or as generic "technical" styling.
- **CJK and bilingual type.** Choose CJK families with true weights; order Latin first, CJK next, generic fallback last. Never faux bold or italic on CJK; no negative letter-spacing on CJK; body weight at least 400; CJK line height 1.7–1.8; keep Chinese punctuation full-width; balance mixed CJK and Latin spacing; test mixed lines and long compound words.
- **Loading discipline.** Self-host and subset. At most two families and four weights on first paint. Swap with metric-matched fallbacks, preload the above-the-fold face, and never load a multi-megabyte CJK family for a few labels.
- **Distinctiveness without cliché.** When the brief leaves typography open, choose a face whose character belongs to the subject rather than a default system display or a trend clone. When the brand or existing system specifies type, respect it.

## Scale, size, and weight

- **Build a scale.** Use a ratio of 1.2–1.333 for product UI and 1.333–1.5 for marketing or editorial display. Every size comes from the scale; no stray sizes.
- **Limit visible steps.** At most four visible sizes per view; three is typical. Heading levels must differ by at least about 1.25× or clear weight/space contrast to read as different levels.
- **Bodies.** 15–17px web, 13–14px desktop apps, 16px minimum for mobile inputs. Never 12px for reading text, form values, or essential labels. Secondary text 12–13px; metadata 11–12px and never essential.
- **Display.** Marketing display may run 36–72px and never exceeds 96px; app surfaces reduce display sizes by roughly 20–35% and never show a giant marketing hero. Posters and covers scale display type to viewing distance: readable at a glance from several meters, supporting line from arm's length, details up close.
- **Weights.** Two is enough, three maximum. Emphasize with weight, size, or contrast before color. Avoid thin weights on dark backgrounds and for CJK.
- **Fluid display, fixed body.** Large display sizes may scale fluidly with viewport; body text and controls stay fixed for readability.
- **Line height.** 1.5–1.7 for body; 1.7–1.8 for CJK body; 1.05–1.25 for display; 1.3–1.45 for labels, buttons, table cells. Give serif body slightly more leading than sans.

## Finer typesetting

- **Measure.** 60–75 characters per line for prose, 35–50 for sidebars, 45–65 for mobile; tables have no fixed limit. Never run body lines beyond roughly 90 characters.
- **Tracking.** Slightly negative for large display sizes, zero for body and UI, slightly positive for short uppercase labels and small caps. Never stretch letter-spacing to fake emphasis, and never add tracking to CJK body text.
- **Alignment.** Left-align body copy and paragraphs; right-align numbers in tables; center only short headings, calls to action, empty states, and deliberate poster compositions. Justify only with hyphenation and rag control. Avoid centered paragraphs longer than two lines.
- **Line breaks are design.** Break headlines by meaning, not by container width. Avoid single-word widows and orphans; balance heading lines. Keep labels and units together with non-breaking spaces.
- **Punctuation.** Use proper curly quotes, the ellipsis character, en and em dashes correctly; never straight quotes in finished copy; never an ellipsis in place of omitted copy in UI labels. Use the multiplication sign for dimensions and a proper minus where needed.
- **Numerals.** Tabular numerals in tables, metrics, timers, and counters; proportional figures in prose. Right-align numeric columns and align decimals; consistent units and separators.
- **Hierarchy details.** Use three levels (primary, supporting, metadata), not six. A heading is not decoration: if it labels nothing useful, remove it.
- **Type as voice in graphics.** In posters, covers, and editorial pieces, the typeface and its composition are part of the image: scale contrast, deliberate line breaks, cropped or layered type, and grid tension are valid when they serve the message. Never stretch, squeeze, outline, or add drop shadows to type unless the specific style world demands it.

## Common failures

- More than four visible sizes, headings differing by 2px, four weights, or mixed families with no role difference.
- Body text in 12px or light gray; centered paragraphs; lines over 90 characters; orphaned single words.
- Placeholder-style uppercase eyebrows, accenting one word in a headline with color or italic, meta strings joined with middle dots, or arrows appended to labels as decoration.
- CJK faux bold, negative tracking, tight line height, or wrong punctuation.
- Loading critical fonts late with no metric fallback; loading five weights for a brochure page.
- Unreadable text placed directly over busy imagery without a scrim or quiet zone.

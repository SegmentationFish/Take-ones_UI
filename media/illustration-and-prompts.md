# Illustration and image-generation prompts

Image direction is design with visual decisions. Compose the frame, choose a coherent visual language, and describe what should be seen in concrete terms.

## Art direction before words

- **Decide what the image must do.** Identify its purpose (hero, editorial illustration, icon, texture, poster visual, concept reference), audience, aspect ratio, where text will overlay, and what must be instantly legible.
- **Choose one visual idea.** Subject + action + point of view + mood. One focal point, one visual hierarchy, one dominant style. Do not stack multiple unrelated ideas into one frame.
- **Compose first.** Decide framing, camera angle or viewpoint, subject placement, scale, foreground/midground/background layers, leading lines, negative space for copy, and cropping. Describe the composition, not only the subject.
- **Ground the style in the subject.** Choose medium (photography, oil, gouache, risograph, vector, 3D, pencil, ink), texture, line quality, color range, lighting logic, and era from the subject's world. Vague praise adjectives add nothing.
- **Plan the series.** Define a reusable style block (medium, palette, lighting, texture, lens, composition habits) and a variation matrix (subject, action, crop, background) so multiple images stay consistent.

## Prompt architecture

- **Order by visual priority.** Subject and action first; composition and camera second; medium and technique third; lighting fourth; color and atmosphere fifth; constraints, aspect ratio, and exclusions last.
- **Use concrete visible nouns and verbs.** Describe what is in frame, what it is doing, where it sits, how it is lit, and how it is rendered. Replace subjective praise words (beautiful, stunning, masterpiece, ultra-detailed, 8K, trending) with observable qualities: material, light direction, lens, texture, palette, geometry.
- **Keep the prompt coherent.** Limit to roughly three to six dominant clauses. Do not combine contradictory media, lighting, or styles. Every added descriptor must support the same concept.
- **Specify framing and output.** State aspect ratio, full/half/close-up framing, background treatment, negative space, and crop preferences. State what must not appear only when it prevents a likely failure or protects layout.
- **Constraints and ethics.** Avoid imitating a named living artist's style as a shortcut; describe the desired traits instead. Avoid stereotypes, real identifiable people without permission, trademark misuse, and content that violates platform policy. Treat cultural symbols with care.
- **Iterate one variable at a time.** Compare against the intent; change only the failing dimension (composition, light, palette, medium, detail) before adding more words. If an edit is local, describe the preserved parts and the one changed part. Do not pile on edits and lose the working qualities.
- **Control consistency.** Reuse the style block, reference images, seeds, and character descriptions across a series. For character sets, fix proportions, outfit details, palette, and rendering; vary pose, framing, and action.
- **Check the result.** Verify focal point, value structure, text/negative space, anatomy and perspective, edge quality, repetition artifacts, and unintended text or watermarks. Regenerate or edit rather than rationalizing a broken image.

## Composition and visual quality

- **Value structure.** Group the scene into a few light and dark masses (notan) so the focal point separates immediately even in grayscale.
- **Depth layers.** Use foreground, midground, and background separation through scale, overlap, atmospheric perspective, and focus. Avoid a flat everything-sharp frame unless the graphic style calls for it.
- **Lighting logic.** Choose a clear light source, direction, quality (hard/soft), and color temperature; keep shadows consistent with it. Lighting is a compositional tool: it directs the eye and sets mood.
- **Color harmony.** One dominant color family, one supporting tone, one accent. Control saturation so the accent stays scarce. Check that grayscale values still read.
- **Detail hierarchy.** Highest detail and sharpest edges at the focal point; simplify or soften the rest. Clutter everywhere destroys focus.
- **Focal clarity.** One subject or interaction leads; everything else supports it. Avoid competing centers, tangent edges, awkward crops, and busy backgrounds behind text.
- **Stylization coherence.** Shape language, line weight, texture, rendering, and proportion belong to one world. Mixing realistic and cartoon rendering without intent reads as error.

## Graphic and illustration specifics

- **Vector and icon sets.** Consistent stroke or fill logic, geometry, corner rounding, optical sizing, and metaphor style. Icons share one visual grammar across a set.
- **Editorial illustration.** Interpret the idea, not the literal noun. Use metaphor, scale contrast, and a clear focal gesture; leave breathing room for headline and caption if composed for layout.
- **Character and environment design.** Define silhouette, proportions, costume logic, palette, and world rules; keep them consistent across poses and views; design readability at thumbnail size.
- **Texture and finish.** Use grain, halftone, paper, brush, or glow deliberately and consistently; never stack every texture as a shortcut to richness.

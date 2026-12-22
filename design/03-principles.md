# 03 · Principles

Ten principles. Each one names the finding it comes from, what it means in practice,
and what it rules out. Findings are in [02-research.md](02-research.md).

The short version: **Briar is built from what has already lasted. A lighting model,
visible state, and a few glyphs, at low intensity. Everything else is inherited from
the user's platform or left out.**

---

### 1. Build only from survivors

**Because** the conventions that lasted 30 to 45 years are a lighting model, visible
state and a small glyph vocabulary, while every surface treatment that imitated a
material died within 15 years, most within 5.

**So** every visual device in Briar must be on the survivors list or serve one that
is. New ideas get the Lindy test: over 25 years of continuous use is safe as a default;
under 10 belongs in a theme.

**Rules out** gloss, texture, glass, blur, soft extrusion, and anything introduced
with a single OS release.

### 2. Every control has an edge

**Because** a 1px outline has been required since 1987 for a perceptual reason,
dropping button borders was the most criticised change in iOS 7, and weak signifiers
measurably slow people down.

**So** every raised or recessed part has a real 1px border. On a quiet button (`ghost`,
for toolbars and menubars) it is clear until forced colours paint it. Where the edge is
the only thing identifying the control (a field, an unchecked checkbox, a switch track)
it reaches 3:1 against its surroundings.

**Rules out** borderless buttons outside a bar of them, text-only actions that look like
labels, and controls separated from the page by shadow alone.

### 3. One light, from above

**Because** downward shadows are the longest-lived visual device in the audit (1982),
and because people read shading by assuming a single light overhead.

**So** highlights sit on top edges, shadows fall straight down, and there are three
heights only: on the page, floating, modal.

**Rules out** sideways shadows, pointer-following highlights, glows, and more than
three elevations.

### 4. Depth is an edge and a shadow, never a material

**Because** texture and control depth turned out to be separable. In 2011 the Mac
shipped its flattest controls and its heaviest textures together; the textures
lasted two years and the controls carried on.

**So** relief is a border, a gradient of a few percent, and a 1px shadow. It is one
number, and at zero Briar is a complete flat library.

**Rules out** any cue that carries information by shading alone. Forced-colours mode
removes shadows and gradients, so they can only ever be reinforcement.

### 5. Surfaces are opaque

**Because** translucency has shipped three times in twenty years and been pulled back
three times for legibility.

**So** text never sits on a background Briar does not control.

**Rules out** backdrop blur and see-through panels in the base layer.

### 6. State is always visible, and it is a change of posture

**Because** pressed, focused, selected, disabled, default and checked have each been
shown continuously for 30 years or more.

**So** every state has a distinct appearance, and each is expressed by moving the part
between raised, recessed and flush instead of adding decoration. Feedback to a press
begins in the same frame.

**Rules out** hover-only affordances, focus rings removed for looks, and states told
apart by colour alone.

*Honest note: that feedback is immediate is the durable part. That a pressed button
sinks is our idiom; history also has buttons that invert, darken and lift.*

### 7. Use the inherited glyphs unchanged

**Because** the check mark, radio dot, disclosure triangle and proportional scroll
thumb are 35 to 45 years old and came through the flat era untouched.

**So** Briar draws them plainly and does not restyle them.

**Rules out** novel indicators, animated icon morphs, and custom scrollbars that hide
how much there is to scroll.

### 8. Inherit the platform

**Because** using the system's typeface is a 42-year practice while each individual
face lasts about a decade, and because the accent colour has been the user's to
choose since at least 1992.

**So** system font stack, system colour scheme, the user's reduced-motion and contrast
settings, and one accent token that defaults to blue.

**Rules out** a bundled typeface and a brand colour baked into the base.

### 9. Dense, by removing ink and not information

**Because** low density was one of the problems observed when Windows 8 was tested
with experienced users, and because clutter is a failure of design, not a property
of information (Tufte).

**So** 28px controls and 13px text at pointer density, with hit areas that grow to
44px for touch. Spacing and weight separate regions before rules and boxes do.
Control edges are information and stay; dividers between regions mostly are not.

**Rules out** padding as a substitute for hierarchy, and card-inside-card layouts.

### 10. Frequency decides motion

**Because** platform guidance, observed native behaviour and practitioners all agree
that frequent and keyboard-initiated actions should not animate, and because exits
are shorter than entrances in every system that distinguishes them.

**So** menus, lists and highlights appear in one frame. Dialogs and popovers may make
a short entrance from where they were asked for. They leave faster than they came, in
place. Nothing bounces. Under reduced motion, travel goes and fades stay.

**Rules out** animation on anything used many times a session, a fade on a menu the
keyboard closed (H11 says where that stops), springs with overshoot, and any entrance
over 350 ms.

---

## How the principles map to the six tests

| Test from the brief | Principles that enforce it |
| --- | --- |
| Survivorship | 1, 3, 7 |
| Subtraction | 2, 6, 9 |
| Named style | 1, 4, 5 |
| Platform | 8 |
| Degradation | 2, 4, 6 |
| Decade | all of them, checked by eye on board 01 |

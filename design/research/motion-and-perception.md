# Motion, timing, sizing and depth: the evidence base

Research notes for the motion, timing, sizing and depth specification of a lightly-styled component library (buttons, fields, menus, popovers, dialogs, tooltips, drawers, toasts). Compiled 2026-11-19.

## How to read this file

- Every claim carries a link to the page it came from. Numbers are reported as the source states them.
- **Read as full text** means the source's own text was read directly (PDF text extraction or raw page markup). All other sources were read through a page-fetch tool that returns an extract of the page; the numbers were checked against that extract but not against a rendered copy.
- **UNVERIFIED** means the claim could not be confirmed on a primary page in this session. It is recorded so nobody mistakes it for evidence. A consolidated list is in [Could not verify](#could-not-verify).
- **Derived** means the number is arithmetic on verified numbers, not a number a source states.
- "Convention" means a documented default in a shipping system. "Evidence" means a controlled study. The two are kept apart on purpose: most duration numbers in the industry are conventions, not findings.

---

## 1. Response-time thresholds

### The three classic limits

- **Card, Robertson and Mackinlay (1991)**, read as full text. Table 3 of the paper lists three human time constants used to tune their system: perceptual processing 0.1 s, immediate response 1 s, unit task 10 s. The screen must repaint at least every 0.1 s to hold the illusion of animation; agents should give status feedback at intervals no longer than about 1 s; an elementary task should complete within about 10 s (they give 5 to 30 s). [Card et al. 1991][card]
- The same paper says its "immediate response" animations (swinging a 3D tree into view) were designed to take about one second: much shorter and the viewer loses object constancy, much longer and they get bored. That figure is for a large 3D scene change, not a small control. [Card et al. 1991][card]
- **Nielsen** restates the limits as 0.1 s (feels instantaneous, no feedback needed beyond the result), 1.0 s (flow of thought stays unbroken, but the delay is noticed) and 10 s (limit of attention; beyond it show progress and an expected finish). He cites Miller 1968 and Card et al. 1991 as the origin. [NN/g, response times][nng-rt]
- **Miller (1968)**: the original paper was not read (see UNVERIFIED). What was read: Shneiderman's 1984 review, full text, describes Miller's paper as a review listing 17 situations with different response-time needs, attributes the frequently cited 2-second limit to it, and adds that some actions (pressing a key, turning a wheel) carry an expectation of a response within a tenth of a second. [Shneiderman 1984][shn]
- Shneiderman's own guidance when sub-second response is not feasible is to assign commands to response-time classes (2 to 4 s, 4 to 8 s, 8 to 12 s, over 12 s) and to flag large deviations from the mean. [Shneiderman 1984][shn]
- Deber et al. (2015), full text, trace the "textbook" 100 ms latency threshold to Miller's work plus telecommunications audio guidelines. [Deber et al. 2015][deber]

### The Doherty threshold

- The popular statement: productivity soars when computer and user interact at a pace under 400 ms; attributed to Doherty and Thadani, IBM Systems Journal, 1982, replacing an earlier 2,000 ms standard. [Laws of UX][lawsux]
- What the 1982 text itself reports (read via a mirror of the IBM report): at 3.0 s system response a programmer completed about 180 transactions per hour, at 0.3 s about 371 (a 106% increase); it argues that the older belief that up to two seconds is acceptable is not supported, and that gains are largest below one second. The extract contains no 400 ms figure. [Doherty and Thadani 1982, mirror][doherty]
- Conclusion: "400 ms" is a later popular label. The paper's own contrast is 3.0 s against 0.3 s. Treat 400 ms as a convention, not a finding.

### Perceived latency for direct touch and pointer feedback

All from Deber, Jota, Forlines and Wigdor (CHI 2015), read as full text, unless noted. [Deber et al. 2015][deber]

| Condition | Mean just-noticeable latency |
| --- | --- |
| Direct touch, dragging | 11 ms |
| Direct touch, tapping | 69 ms |
| Indirect (touchpad-like), dragging | 55 ms |
| Indirect, tapping | 96 ms |
| Direct combined / indirect combined | 40 ms / 75 ms |

- Earlier results as reported in that paper: Ng et al. (2012) found a 6.04 ms JND for direct dragging; Jota et al. (2013) found 64 ms for direct tapping, dragging performance affected above 25 ms, and tap latency below 24 ms not perceivable; Kaaresoja et al. found an 85 ms lower perception threshold for physical-button visual feedback with perceived quality falling above 100 ms. The paper also gives 50 to 200 ms as the latency range of then-current commercial touch devices. [Deber et al. 2015][deber]
- Annett et al. (2014), full text: for stylus inking, the median perceivable latency was about 53 ms across tasks, rising to 97 ms when the hand and stylus were hidden; it notes the earlier assumption that about 100 ms was adequate for direct interaction. [Annett et al. 2014][annett]
- Platform guidance that matches: the Windows desktop UX guide asks for hover, click and selection feedback to begin within 50 ms of the event, and for those feedback animations themselves to last under 50 ms. [Win32 UX guide, animations][win-anim]
- Apple's 2018 fluid-interfaces talk asks designers to hunt for delay in every tap and press, to highlight a button on touch-down, and to confirm the action on touch-up. It also notes that supporting double-tap delays single taps by about half a second. [WWDC 2018, session 803][wwdc803]

**So what, in numbers:** Start press, hover and selection feedback in **under 50 ms, never later than 100 ms** (Windows guideline of 50 ms; Deber's 69 ms direct-tap JND; the 0.1 s limit of Card and Nielsen). Anything that tracks a pointer or finger must update **every frame with no easing or transition on the tracked property** (11 ms direct-drag JND cannot be met any other way). Show a busy indicator after **1 s**, a determinate progress indicator approaching **10 s** (Nielsen; Card). Do not cite 400 ms as research.

---

## 2. Animation duration guidance and rationale

### Nielsen Norman Group

- Most UI animation should fall in 100 to 500 ms; pick the shortest that is not jarring. About 100 ms for simple feedback such as a checkbox or toggle; 200 to 300 ms for substantial changes such as a modal arriving; around 400 ms only for large travel on large screens; 500 ms starts to feel like a drag. [NN/g, animation duration][nng-dur]
- Entrances should run slightly longer than exits; the example given is a popup taking 300 ms to appear and 200 to 250 ms to leave. Ease-out for entering, ease-in for leaving, never linear. The more often an animation is seen, the shorter and subtler it should be. The article observes that animations are far more often too long than too short. [NN/g, animation duration][nng-dur]

### Material Design

- **Material 1 duration and easing page** (still online): mobile transitions about 300 ms; large or full-screen about 375 ms; elements entering the screen 225 ms; elements leaving 195 ms; tablet about 30% longer (390 ms); wearables about 30% shorter (210 ms); desktop 150 to 200 ms; anything over 400 ms may feel too slow. Stated reason for the shorter exit: a leaving element needs less of the user's attention. Stated reason for faster desktop motion: transitions are less noticeable there and should respond immediately. [Material 1, duration and easing][m1]
- Material 1 curves: standard `cubic-bezier(0.4, 0.0, 0.2, 1)`, deceleration `cubic-bezier(0.0, 0.0, 0.2, 1)`, acceleration `cubic-bezier(0.4, 0.0, 1, 1)`, sharp `cubic-bezier(0.4, 0.0, 0.6, 1)`. [Material 1, duration and easing][m1]
- MUI ships those numbers as defaults: shortest 150, shorter 200, short 250, standard 300, complex 375, enteringScreen 225, leavingScreen 195 (ms), with the same four curves. [MUI transitions][mui-trans]
- **Material 3 tokens** (from the Material Components Android motion document): durations short1 to short4 = 50, 100, 150, 200 ms; medium1 to medium4 = 250, 300, 350, 400 ms; long1 to long4 = 450, 500, 550, 600 ms; extra-long1 to extra-long4 = 700, 800, 900, 1000 ms. Easing: standard `cubic-bezier(0.2, 0, 0, 1)`, standard decelerate `cubic-bezier(0, 0, 0, 1)`, standard accelerate `cubic-bezier(0.3, 0, 1, 1)`, emphasized decelerate `cubic-bezier(0.05, 0.7, 0.1, 1)`, emphasized accelerate `cubic-bezier(0.3, 0, 0.8, 0.15)`. [Material Components Android, Motion.md][m3-android]
- Material 3 spring tokens from the same document: default spatial damping 0.9, stiffness 700; fast spatial 0.9 / 1400; slow spatial 0.9 / 300; "effects" springs (opacity, colour) use damping 1 with stiffness 1600 (default), 3800 (fast), 800 (slow). [Material Components Android, Motion.md][m3-android] Derived reading: spatial motion is allowed a slight overshoot (damping below 1), opacity and colour are not.
- UNVERIFIED: the Material 2 "speed" page and the Material 3 "easing and duration" page render client-side and could not be read, so the per-component mapping (which token a menu or dialog uses) and Material 3's own wording on enter/exit asymmetry are not confirmed here. [M2 speed][m2-speed] [M3 easing and duration][m3-easing]

### Apple

- The Human Interface Guidelines motion page gives no durations. Its rules: add motion only with purpose; keep feedback animations brief and precise; avoid adding motion to frequent interactions; never make people wait for an animation before they can act; make motion optional. [Apple HIG, motion][hig-motion]
- Apple's numbers live in spring parameters. SwiftUI's documented `spring(response:dampingFraction:blendDuration:)` defaults are response 0.5 s and damping fraction 0.825. [SwiftUI spring][swiftui-spring]
- WWDC 2023 "Animate with springs": configure by duration and bounce; bounce 0 is the general-purpose default; 0.15 reads as brisk rather than bouncy; 0.3 is noticeably bouncy; above about 0.4 is risky for UI. Springs are preferred because they carry velocity through interruptions. [WWDC 2023, session 10158][wwdc10158]

### IBM Carbon

- Productive motion is for task-focused moments and should feel efficient and subtle; expressive motion is reserved for occasional significant moments. [Carbon motion][carbon]
- Duration tokens and their stated uses: fast-01 70 ms (micro-interactions such as buttons and toggles); fast-02 110 ms (micro-interactions such as fades); moderate-01 150 ms (small expansion, short-distance movement); moderate-02 240 ms (expansion, system communication, toast); slow-01 400 ms (large expansion, important notifications); slow-02 700 ms (background dimming). [Carbon motion][carbon]
- Curves, productive: standard `cubic-bezier(0.2, 0, 0.38, 0.9)`, entrance `cubic-bezier(0, 0, 0.38, 0.9)`, exit `cubic-bezier(0.2, 0, 1, 0.9)`. Expressive: standard `cubic-bezier(0.4, 0.14, 0.3, 1)`, entrance `cubic-bezier(0, 0, 0.3, 1)`, exit `cubic-bezier(0.4, 0.14, 1, 1)`. [Carbon motion][carbon]

### Microsoft

- Fluent 2 guidance is qualitative (functional, natural, consistent, appealing; larger elements get more time) and gives no numbers on the page. [Fluent 2 motion][fluent-motion]
- Fluent UI web tokens: durationUltraFast 50, Faster 100, Fast 150, Normal 200, Gentle 250, Slow 300, Slower 400, UltraSlow 500 (ms). [Fluent tokens, durations][fluent-dur]
- Fluent curves: decelerateMax `cubic-bezier(0.1, 0.9, 0.2, 1)`, decelerateMid `cubic-bezier(0, 0, 0, 1)`, decelerateMin `cubic-bezier(0.33, 0, 0.1, 1)`, accelerateMax `cubic-bezier(0.9, 0.1, 1, 0.2)`, accelerateMid `cubic-bezier(1, 0, 1, 1)`, accelerateMin `cubic-bezier(0.8, 0, 0.78, 1)`, easyEase `cubic-bezier(0.33, 0, 0.67, 1)`, easyEaseMax `cubic-bezier(0.8, 0, 0.2, 1)`. [Fluent tokens, curves][fluent-curves]
- The Fluent web Button transitions background, border and colour with durationFaster (100 ms) and curveEasyEase, dropping to 0.01 ms under reduced motion. [Fluent Button styles][fluent-button]
- WinUI 3 named durations: ControlNormalAnimationDuration 250 ms, ControlFastAnimationDuration 167 ms, ControlFasterAnimationDuration 83 ms. Entering objects use `cubic-bezier(0, 0, 0, 1)`; exiting objects use `cubic-bezier(1, 0, 1, 1)`. [WinUI timing and easing][winui-timing]
- The older Windows desktop UX guide, read as full text: most animations should run 100 to 300 ms, preferably 167 or 250 ms; use about 100 ms for frequent operations; a wait is tolerated only if it is 200 ms or less; start within 50 ms; under 50 ms an animation is too brief to comprehend as a transition. [Win32 UX guide, animations][win-anim]

### Radix, shadcn/ui, Vercel, Linear

- **Radix Primitives** are unstyled and ship no motion tokens. The tooltip documentation's illustrative snippet uses a 0.6 s duration with `cubic-bezier(0.16, 1, 0.3, 1)`; it is an example, not a default. [Radix Tooltip][radix-tooltip]
- **Radix Themes** (source): dialog content opens in 200 ms and closes in 100 ms, from `opacity 0, translateY(5px), scale(0.97)` to rest, closing to `scale(0.99)`; overlay fades in 200 ms and out 160 ms; tooltip opens in 140 ms with slide plus fade; all on `cubic-bezier(0.16, 1, 0.3, 1)` and all inside `prefers-reduced-motion: no-preference`. [Radix Themes, base-dialog.css][rt-dialog] [Radix Themes, tooltip.css][rt-tooltip]
- **shadcn/ui** (source, new-york-v4): dialog content is `duration-200` with fade plus zoom from and to 95% in both directions; tooltip and overlays set no duration and so inherit the animation utility's fallback of 150 ms with `ease`; sheet is 500 ms opening and 300 ms closing on `ease-in-out`. [shadcn dialog][sh-dialog] [shadcn tooltip][sh-tooltip] [shadcn sheet][sh-sheet] [tw-animate-css][tw-animate]
- Tailwind's `transition` utility defaults to 150 ms and `cubic-bezier(0.4, 0, 0.2, 1)`. [Tailwind transition-property][tw-transition]
- shadcn's drawer and toast are Vaul and Sonner. Vaul: 0.5 s on `cubic-bezier(0.32, 0.72, 0, 1)` for drawer and overlay, both directions. Sonner: transform, opacity and height 400 ms with the default `ease`; swipe-out 200 ms `ease-out`; default toast lifetime 4000 ms, 3 visible toasts, 14 px gap. [Vaul style.css][vaul] [Sonner styles.css][sonner-css] [Sonner Toaster docs][sonner-docs]
- Radix Toast defaults: lifetime 5000 ms, swipe threshold 50 px. [Radix Toast][radix-toast]
- **Vercel** publishes Web Interface Guidelines without durations: animate only to clarify cause and effect; animate `transform` and `opacity`; never `transition: all`; animations must be interruptible by input; honour reduced motion; delay spinners about 150 to 300 ms and keep them visible at least about 300 to 500 ms. [Vercel Web Interface Guidelines][vercel-wig]
- UNVERIFIED: no published Geist motion token page and no published Linear motion tokens were found. Do not attribute durations to either.
- Expert opinion (Emil Kowalski, author of Sonner and Vaul): keep UI animation under 300 ms; a 180 ms dropdown feels better than a 400 ms one; press feedback as `scale(0.97)`; never enter from `scale(0)`, start at 0.9 or higher; ease-out for entering and exiting; popovers should scale from their trigger. [Kowalski, 7 practical animation tips][emil-tips]

### Comparison table

Values are milliseconds as published. "in / out" means enter / exit. A dash means the source gives no number for that category. Token ladders are shown where a system does not map tokens to components on the page read.

| Source | Small popups (tooltip, menu, popover) | Dialogs / modals | Sheets / drawers | Toasts | Micro-feedback (press, toggle) | Curves |
| --- | --- | --- | --- | --- | --- | --- |
| NN/g ([link][nng-dur]) | popup example 300 in / 200 to 250 out | 200 to 300 | up to about 400 for large travel | — | about 100 | ease-out in, ease-in out |
| Material 1 ([link][m1]) | desktop 150 to 200 | 225 in / 195 out (mobile) | 300; full-screen 375 | — | — | in `(0, 0, 0.2, 1)`; out `(0.4, 0, 1, 1)`; standard `(0.4, 0, 0.2, 1)` |
| MUI defaults ([link][mui-trans]) | — | enteringScreen 225 / leavingScreen 195 | 225 / 195 | — | shortest 150 | same as Material 1 |
| Material 3 tokens ([link][m3-android]) | ladder: short 50 to 200 | ladder: medium 250 to 400 | ladder: long 450 to 600 | — | short1 50, short2 100 | standard `(0.2, 0, 0, 1)`; in `(0.05, 0.7, 0.1, 1)`; out `(0.3, 0, 0.8, 0.15)`; springs damping 0.9 / 1.0 |
| Apple ([link][hig-motion], [spring][swiftui-spring]) | no numbers | no numbers | no numbers | — | "brief" | spring: response 0.5 s, damping 0.825 default; bounce 0 recommended |
| Carbon ([link][carbon]) | 110 (fade), 150 (small expansion) | 240 (expansion) | 400 (large expansion) | 240 | 70 | productive in `(0, 0, 0.38, 0.9)`; out `(0.2, 0, 1, 0.9)` |
| Fluent 2 web ([dur][fluent-dur], [curves][fluent-curves]) | ladder: 100 to 200 | ladder: 200 to 300 | ladder: 300 to 500 | — | Button 100 | easyEase `(0.33, 0, 0.67, 1)`; decelerateMid `(0, 0, 0, 1)`; accelerateMid `(1, 0, 1, 1)` |
| WinUI 3 ([link][winui-timing]) | 83 or 167 | 250 | 250 | — | 83 | in `(0, 0, 0, 1)`; out `(1, 0, 1, 1)` |
| Win32 UX guide ([link][win-anim]) | 100 for frequent operations | 167 or 250 | up to 300 | — | under 50 | fast start, soft landing |
| Radix Themes ([dialog][rt-dialog], [tooltip][rt-tooltip]) | tooltip 140 in, no exit found | 200 in / 100 out; overlay 200 / 160 | — | — | — | `(0.16, 1, 0.3, 1)` |
| shadcn/ui ([dialog][sh-dialog], [sheet][sh-sheet], [tooltip][sh-tooltip]) | 150, `ease` (inherited) | 200 both ways | sheet 500 in / 300 out, `ease-in-out`; Vaul drawer 500 both ways, `(0.32, 0.72, 0, 1)` ([link][vaul]) | Sonner 400, `ease`; swipe-out 200 `ease-out` ([link][sonner-css]) | Tailwind 150, `(0.4, 0, 0.2, 1)` ([link][tw-transition]) | as listed |
| Vercel Geist | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED |
| Linear | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED |

For Material 3, Carbon, Fluent, WinUI and the Win32 guide, the popup, dialog and drawer cells are the published tokens or ranges whose stated use best fits that category. None of the pages read maps tokens to named components, so treat those cells as an interpretation, not a vendor statement.

**So what, in numbers:** Micro-feedback **50 to 100 ms** (Win32 under 50; Carbon 70; Fluent 100; NN/g about 100). Small popups **100 to 150 ms in, 0 to 100 ms out** (Radix Themes 140; shadcn 150; Carbon 110 to 150; Win32 100 for frequent operations). Dialogs **200 to 250 ms in, 100 to 200 ms out** (Radix Themes 200/100; shadcn 200; Material 1 225/195; WinUI 250; NN/g 200 to 300). Drawers and sheets **250 to 400 ms in, 200 to 300 ms out**; the 500 ms convention (Vaul, shadcn sheet) sits above the ceiling that NN/g (500 drags) and Material 1 (over 400 feels slow) both name, and is defensible only for gesture-driven, spring-like motion that is interruptible. Toast enter **240 to 400 ms** (Carbon 240; Sonner 400), lifetime **4 to 5 s** (Sonner 4000; Radix 5000). Exit shorter than enter, because a leaving element needs less attention (Material 1; NN/g). Enter on a decelerating curve, exit on an accelerating one (NN/g, Material, Carbon, WinUI agree).

---

## 3. Physical, interruptible motion

### Apple, "Designing Fluid Interfaces" (WWDC 2018)

Read via the session transcript page. [WWDC 2018, session 803][wwdc803]

- Principles named: respond instantly; allow redirection and interruption at any moment; one-to-one tracking of the touch; spatial consistency (things leave and return along the same path); hinting in the direction of the gesture; lightweight input amplified by momentum; soft, rubber-banding boundaries; project the end point from velocity rather than position alone.
- Springs are described by damping and response rather than duration. Start at 100% damping (no overshoot); the talk's point is that a spring need not overshoot. Its example: opening a panel by tap uses 100% damping because a tap carries no momentum; dismissing it by swipe uses 80% so the motion acknowledges the gesture's velocity.
- No numeric response value and no numeric deceleration rate appear in the transcript extract; any such number attributed to this talk is UNVERIFIED.
- Hysteresis before a swipe is recognised is given as usually 10 points.
- WWDC 2023 adds the reason springs suit interruption: a spring keeps both position and velocity continuous when retargeted mid-flight, which a fixed easing curve cannot. [WWDC 2023, session 10158][wwdc10158]

### Chang and Ungar (1993), "Animation: From Cartoons to the User Interface"

Read as full text. [Chang and Ungar 1993][chang]

- Three principles carried over from cartoon animation: **solidity** (objects never teleport, appear from nothing or wink out; arrivals and departures are smooth), **exaggeration** (anticipation: a small, quick contrary movement before a major one), and **reinforcement** (slow in and slow out, arcs, follow-through).
- Every movement in their system uses slow in and slow out; they note the slow ends are still quite fast.
- Their system was tuned to 20 to 30 frames per second, with motion blur used to connect large jumps.
- The limits they draw are the important part for a UI library: these techniques are **not applied to objects the user is directly moving**; animation must be fast enough that the user is not consciously waiting; and when the user wants to act before an animation ends, control passes to them immediately.

### When animation helps comprehension, and when it does not

- **Tversky, Morrison and Betrancourt (2002)**, abstract read as full text: graphics work when they follow the Congruence Principle (form matches the concept) and the Apprehension Principle (accurately perceived and appropriately conceived). Studies claiming a benefit of animation over static graphics usually had the animated condition carry more information or interactivity. Animations are often too complex or too fast to be perceived accurately. Interactivity may offset this. The case where animation may truly help is real-time reorientation in time and space. [Tversky et al. 2002][tversky]
- **Heer and Robertson (2007)**, read as full text: animated transitions between statistical graphics significantly improved graphical perception over static switches; staged transitions were preferred and usually more accurate, with exceptions; all transitions used slow-in slow-out. Experiment 1 used 1.25 s animations; experiment 2 lengthened them to 2 s to fit staging. They cite earlier work finding simple transitions of about 1 s performed best, and warn of the trade-off: too slow bores and costs time, too fast raises errors. They also note that animation supports object constancy and that constancy is abused when one object is morphed into an unrelated one. [Heer and Robertson 2007][heer]
- Card et al. (1991) give the same reason for their roughly one-second transitions: shorter and the viewer loses object constancy. [Card et al. 1991][card]

Reading these together: the comprehension studies used animations around 1 s because viewers had to track many objects through an unfamiliar change. A popover has one object, a known origin and a change the user caused. The comprehension benefit that survives at 150 ms is the one Tversky and Chang both name: showing **where a thing came from and where it went**. That argues for origin-aware scale and short translation, and against decorative motion.

**So what, in numbers:** Default spring damping ratio **1.0** (no overshoot); permit **0.8 to 0.9** only for motion released from a gesture with velocity (Apple 100% and 80%; SwiftUI default 0.825; Material 3 spatial 0.9). Perceptual spring duration **0.3 to 0.5 s** (SwiftUI default response 0.5 s). **No easing, delay or transition on anything the pointer is dragging** (Chang and Ungar; Apple one-to-one tracking). Every enter and exit must be **interruptible and retarget from its current value** (Chang and Ungar; Apple; Vercel guidelines). Enter from **scale 0.95 to 0.97 and 4 to 8 px of translation toward the trigger**, never from scale 0 (solidity; Radix Themes 0.97 and 5 px; shadcn 0.95). Reserve durations near **1 s** for transitions where the viewer must track several objects (Heer and Robertson; Card).

---

## 4. When not to animate

### Frequency of use

- Apple's motion guidance: "In apps, generally avoid adding motion to UI interactions that occur frequently." It also says not to make people wait for an animation, especially one they will see repeatedly. [Apple HIG, motion][hig-motion]
- Windows desktop UX guide, full text: frequency of occurrence increases the need for subtlety; use about 100 ms for frequent operations; do not make users wait for a program's animations. [Win32 UX guide, animations][win-anim]
- NN/g: the more often an animation is seen, the shorter and subtler it should be. [NN/g, animation duration][nng-dur]
- Expert opinion: interactions used hundreds of times a day (a command palette) should not animate at all; hover effects used many times a day are better without transition; keyboard-initiated actions should not animate, because they are repeated so often that motion makes the interface feel slow and detached from the keypress. [Kowalski, You don't need animations][emil-no]
- Expert description of macOS: context menus appear with no animation; on selection the chosen item briefly flashes and the menu fades out; the application switcher never animates. [Rauno Freiberg, Invisible details of interaction design][rauno]

### What the operating systems actually do

- **macOS menus.** Corroboration of the blink-then-fade sequence: a Mozilla bug on native macOS menus identifies the blink animation played when an item is clicked followed by the menu's fade-out, and estimates about 400 ms of main-thread blocking around a menu click. That is a jank estimate, not a measured animation length. [Mozilla bug 1355061][moz-menu]
- UNVERIFIED: exact macOS durations for menu fade-out, the selection blink, popover show and hide, and the default tooltip delay. No Apple documentation stating them was found.
- **Windows menus.** The system exposes a master switch for menu animation, a choice of fade or slide, a separate "selection fade" in which the chosen item lingers briefly and fades after the menu is dismissed, and a separate tooltip animation switch with the same fade-or-slide choice. [SystemParametersInfo][win-spi]
- **Windows submenu delay.** `MenuShowDelay` under `HKCU\Control Panel\Desktop` defaults to 400 ms (archived Windows 2000 documentation; the current API page gives no default). [MenuShowDelay][win-menudelay] [SystemParametersInfo][win-spi]
- **Windows tooltips.** Defaults derive from the double-click time: initial delay equals it, auto-dismiss is ten times it, reshow is one fifth of it. With the default 500 ms double-click time that is 500 ms initial, 5000 ms auto-dismiss and 100 ms reshow. The UX guide states the same defaults (0.5 s, 0.1 s, 5 s) and warns that shorter initial delays cause tips to appear by accident. [TTM_SETDELAYTIME][win-ttm] [Win32 UX guide, tooltips][win-tips]
- **iOS.** Supporting double-tap delays the single tap by about half a second; a swipe begins after about 10 points of movement. [WWDC 2018, session 803][wwdc803]

### Hover reveal timing

- NN/g: give hover feedback within 0.1 s; wait about 0.3 to 0.5 s with the cursor stopped before revealing hidden content; render it within 0.1 s once triggered; keep it open until the cursor has been outside trigger and content for more than 0.5 s; reveal on click or tap within 0.1 s with no delay. [NN/g, timing for exposing hidden content][nng-timing]
- Web library tooltip defaults: Radix `delayDuration` 700 ms and `skipDelayDuration` 300 ms; Base UI delay 600 ms, close delay 0, provider timeout 400 ms; MUI enter 100 ms, next 0, leave 0, touch enter 700 ms and touch leave 1500 ms; React Aria 1500 ms; shadcn/ui overrides Radix to 0. [Radix Tooltip][radix-tooltip] [Base UI Tooltip][baseui-tooltip] [MUI Tooltip API][mui-tooltip] [React Aria useTooltipTrigger][aria-tooltip] [shadcn tooltip][sh-tooltip]
- WAI-ARIA Authoring Practices describe a tooltip as appearing after a small delay, closing on Escape, and never taking focus. [APG tooltip pattern][apg-tooltip]

**So what, in numbers:** **0 ms** for anything keyboard-initiated and for surfaces opened many times a session (command palette, context menu open, hover highlight). Menu open **0 ms** as the platform-faithful default, with an optional close fade of **100 to 150 ms** (macOS behaviour as described; Windows selection fade). First tooltip delay **500 to 700 ms** (Windows 500; Base UI 600; Radix 700; NN/g 300 to 500); later tooltips within a **300 to 400 ms** window open with **0 to 100 ms** delay and no enter animation (Windows reshow 100; Radix 300; Base UI 400). Tooltips on keyboard focus: **0 ms**. Submenu open delay **400 ms** only when no pointer-direction logic exists (Windows); see section 9.

---

## 5. Accessibility constraints on motion

- **WCAG 2.3.3 Animation from Interactions (AAA):** motion animation triggered by interaction can be disabled unless essential. Motion animation means added steps that create the illusion of movement or smooth transition; an element that simply appears does not count. Colour and opacity changes are outside the definition; the page's errata remove blur from that exemption. Symptoms named: distraction, dizziness, nausea, headache. Sufficient technique: honour `prefers-reduced-motion`. [WCAG 2.3.3][wcag233] [Technique C39][c39]
- **WCAG 2.2.2 Pause, Stop, Hide (A):** anything moving, blinking or scrolling that starts automatically, lasts more than 5 seconds and runs alongside other content needs a way to pause, stop or hide it. A loader that is the only content is exempt. [WCAG 2.2.2][wcag222]
- **What the media query means:** the user prefers an interface that removes, reduces or replaces motion-based animation. MDN's own example replaces a pulsing animation with a slower dissolve. [MDN prefers-reduced-motion][mdn-prm]
- **What to replace motion with:** Apple's accessibility guidance under Reduce Motion is to tighten springs to remove bounce, track gestures directly, avoid animating depth changes, avoid animating into and out of blur, and replace x, y and z transitions with fades. [Apple HIG, accessibility][hig-a11y]
- **Triggers:** WebKit lists scaling and zooming, spinning and vortex effects, multi-speed or multi-directional movement such as parallax, plane-shifting pseudo-3D, and peripheral motion. It advises removing only the animations known to be triggers rather than all animation. [WebKit, Responsive Design for Motion][webkit-motion]
- Val Head's analysis ranks three factors: the share of the screen that moves, mismatch between motion and the user's own direction or speed, and the perceived distance travelled. Opacity and colour changes and small movements are generally safe. [A List Apart, Designing Safer Web Animation][ala]
- Prevalence, secondary source: as many as 35% of US adults aged 40 or over have experienced some vestibular dysfunction, attributed by the article to vestibular.org; the primary study was not read. [A11y Project, vestibular disorders][a11y-vest]
- Implementation notes from shipped code: Radix Themes defines its animations only inside `prefers-reduced-motion: no-preference`; Fluent's Button drops to 0.01 ms rather than `none`; Sonner sets transitions and animations to `none`. Near-zero durations keep `animationend` and `transitionend` handlers firing. [Radix Themes, base-dialog.css][rt-dialog] [Fluent Button styles][fluent-button] [Sonner styles.css][sonner-css] [web.dev, prefers-reduced-motion][webdev-prm]

**So what, in numbers:** Under `prefers-reduced-motion: reduce`: translation and scale distance **0**; keep an opacity cross-fade of **100 to 200 ms** (Apple: replace with fades; WCAG: opacity is not motion animation); spring damping **1.0**, no overshoot; no parallax, no zoom, no full-surface slide; drawers and sheets fade instead of travelling. Nothing auto-playing longer than **5 s** without a control (WCAG 2.2.2). Use a near-zero duration rather than removing the animation where code waits on end events.

---

## 6. Depth and light perception

### The light-from-above prior

- **Ramachandran (1988)**, Nature 331, 163 to 166. The paper sits behind a login wall and was not read; what follows is from database records and later papers. It reports that shape from shading is resolved globally under the assumption of a single light source, so shaded discs lit from the top read as bumps and the inverted ones as dents. [Ramachandran 1988][rama] UNVERIFIED against the primary text.
- **Sun and Perona (1998)**, Nature Neuroscience 1(3), 183 to 184: the preferred lighting direction is not directly overhead but shifted to the left, the same bias appears in two millennia of art, and it correlates with handedness (abstract as returned by search; primary page not read). [Sun and Perona 1998][sun98]
- The authors' 1996 symposium abstract gives numbers: 12 naive subjects, search among shaded discs across 12 lighting directions, best performance with lighting from about 20 degrees left of vertical; right-handers preferred a larger leftward angle than left-handers. [Sun and Perona 1996][sun96]
- UNVERIFIED: the often-repeated "30 to 60 degrees left of vertical" for the 1998 paper, and the roughly 26 degrees attributed to Mamassian and Goutcher (2001). McCourt et al. (2013) characterise both papers only as showing a slight light-from-left bias, without angles. [McCourt et al. 2013][mccourt]
- **Adams, Graf and Ernst (2004)**, Nature Neuroscience 7(10), 1057 to 1058: the light-from-above prior can be modified by experience (as summarised by McCourt et al. 2013; primary page not read, so the training method and size of the shift are UNVERIFIED). [McCourt et al. 2013][mccourt] [Adams et al. 2004][adams]

What this implies for a component library: viewers resolve ambiguous shading by assuming one light, above. A surface with a lighter top edge and a shadow beneath reads as raised; the inverse reads as recessed or pressed. Mixing directions within one screen breaks the single-source assumption. The leftward bias is small, varies with handedness and is adaptable, so it does not justify a horizontal shadow offset; it only says a slight leftward source would not look wrong.

### Do shading and elevation cues help people find controls?

- NN/g eyetracking study: 71 users, 9 live pages each in a strong-signifier and a weak-signifier version. Weak versions cost 22% more task time and 25% more fixations (both significant), and 6 of 9 pairs showed more scattered gaze. The strong versions added shadows, gradients and slightly 3D buttons along with other cues, so the study does not isolate shading. Flat designs held up when density was low, layout conventional and targets high-contrast. [NN/g, flat UI elements][nng-flat]
- Burmistrov et al. (INTERACT 2015) compared flat and traditional design and report more errors identifying clickable objects on flat pages; seen only as the authors' slides and search summaries, so the specific rates are UNVERIFIED. [Burmistrov et al. 2015][burm]
- Shadows vanish in forced-colours mode (`box-shadow` is forced to `none`), so elevation can never be the only boundary cue. [MDN forced-colors][mdn-fc]

**So what, in numbers:** One light source for the whole system, positioned **above, horizontal offset 0** (Ramachandran; Sun and Perona's leftward bias of about 20 degrees is small and handedness-dependent). Shadows have a **positive y offset only**; top-edge highlights and bottom-edge shade on raised surfaces; invert the pair only for pressed or inset states. Expect affordance cues collectively to be worth roughly **20% in search time** on dense pages (NN/g 22% and 25%), with shading unproven in isolation. Never let a shadow be the only edge (forced colours; section 8).

---

## 7. Target size and density

### Fitts's law

- Movement time grows with the logarithm of distance over target width: T = a + b log2(2D / W), with a and b depending on the pointing device; for rectangular targets the smaller dimension stands in for W. Larger targets are faster and produce fewer errors; screen edges behave as very large targets for a mouse but not for touch; invisible padding helps only if users perceive the larger area. [NN/g, Fitts's law][nng-fitts]
- Related: the steering law (time rises with tunnel length and falls with tunnel width) governs menus and sliders; NN/g recommends generous vertical padding on menu items for that reason. [NN/g, steering law][nng-steer]

### Standards and platform minimums

| Source | Minimum | Notes |
| --- | --- | --- |
| WCAG 2.2, 2.5.8 Target Size (Minimum), AA ([link][wcag258]) | 24 by 24 CSS px | Smaller targets pass if a 24 px circle centred on each does not intersect another target or its circle. Inline links, unmodified browser controls and essential cases are exempt. |
| WCAG 2.2, 2.5.5 Target Size (Enhanced), AAA ([link][wcag255]) | 44 by 44 CSS px | Same exemptions except spacing. |
| Apple, iOS and iPadOS ([link][hig-a11y]) | 44 by 44 pt default, 28 by 28 pt minimum | About 12 pt of padding around bezelled elements, 24 pt around unbezelled. |
| Apple, macOS ([link][hig-a11y]) | 28 by 28 pt default, 20 by 20 pt minimum | |
| Android accessibility ([link][android-target]) | 48 by 48 dp | Stated as about 9 mm physical. |
| Windows desktop UX guide ([link][win-layout]) | 16 by 16 relative px for any interactive control | At least 5 px between controls that do not touch. |
| Vercel guidelines ([link][vercel-wig]) | hit area at least 24 px; 44 px on mobile | Expand the hit area when the visual is smaller. |

- Research behind the touch numbers, secondary: Parhi, Karlson and Bederson (MobileHCI 2006) recommend 9.2 mm targets for single taps and 9.6 mm for serial taps in one-handed thumb use (from the publisher record via search; paper not read). [Parhi et al. 2006][parhi]

### Conventional control heights

| System | Heights | Source |
| --- | --- | --- |
| Windows desktop (9 pt Segoe UI, 96 dpi) | command button 75 by 23; text box and drop-down 23 high; check box and radio 17 | [Win32 UX guide, layout][win-layout] |
| macOS today | default control size 28 pt, minimum 20 pt | [Apple HIG, accessibility][hig-a11y] |
| Carbon | 24, 32, 40, 48 (plus 64 and 80 full-bleed) | [Carbon button][carbon-btn] |
| Radix Themes | sizes 1 to 4 = 24, 32, 40, 48; default is size 2 (32) | [Radix Themes, base-button.css][rt-button] [spacing][rt-space] [Button][rt-button-doc] |
| shadcn/ui | xs 24, sm 32, default 36, lg 40 | [shadcn button][sh-button] |
| Fluent 2 web | small about 24, medium about 32, large about 40 (derived: line heights 16 / 20 / 22 plus vertical padding 3 / 5 / 8 on each side, plus border) | [Fluent Button styles][fluent-button] [Fluent tokens, fonts][fluent-fonts] |

- UNVERIFIED: classic Mac OS push-button height, the Aqua regular / small / mini point heights, and the macOS 26 control-size change. Apple documents the control size classes (mini, small, regular, large) but the pages found give no point heights. [SwiftUI controlSize][swiftui-controlsize]

### Dense for pointers, generous for touch

- `@media (pointer: coarse)` matches when the primary pointing device has limited accuracy; MDN's own example doubles a checkbox from 15 px to 30 px for coarse pointers. `any-pointer` tests all devices rather than the primary one. [MDN pointer][mdn-pointer]
- The spacing rule in 2.5.8 makes invisible hit-area expansion a conforming technique: the visual can stay small as long as the activatable area, or the clear space around it, reaches 24 px. [WCAG 2.5.8][wcag258]
- Apple's fluid-interfaces talk recommends extra margin around the tap area and cancelling when the finger drags off. [WWDC 2018, session 803][wwdc803]
- Caveat from Fitts's-law guidance: an expanded hit area speeds people up only when they can see or learn that it is larger. [NN/g, Fitts's law][nng-fitts]

**So what, in numbers:** Pointer-density control heights **24 (compact), 28 to 32 (default), 36 to 40 (large)** (Carbon and Radix Themes 24/32/40; shadcn 36; macOS 28; Windows 23). Absolute floor for any hit area **24 by 24 CSS px** (WCAG 2.5.8 AA). Under `pointer: coarse`, raise the hit area to **44 px minimum, 48 px preferred** (Apple 44 pt; WCAG 2.5.5; Android 48 dp, about 9 mm), by height or by an invisible expanded hit region, keeping neighbouring hit regions from overlapping. Checkbox and radio glyphs **16 to 17 px** with the label included in the target (Windows 17; 16 px floor).

---

## 8. Contrast and borders

- **WCAG 1.4.3 Contrast (Minimum), AA:** text needs 4.5:1; large text (18 pt, or 14 pt bold; about 24 px and 18.5 px) needs 3:1. Inactive components, decoration and logotypes are exempt. Ratios are not rounded: 4.499:1 fails. The 4.5 figure compensates for the contrast loss of roughly 20/40 vision. [WCAG 1.4.3][wcag143]
- **WCAG 1.4.11 Non-text Contrast, AA:** the visual information needed to identify a component and its states needs 3:1 against adjacent colours; not rounded. A visible boundary is not always required: a button identified by its text passes without a border. But where the border or fill edge is the only thing identifying the control, as with most text fields, that edge must reach 3:1, so a faint grey hairline around an input fails. Focus indicators must reach 3:1. Disabled controls and unmodified browser defaults are exempt. Thin lines render fainter through anti-aliasing, so exceeding the minimum is advised. [WCAG 1.4.11][wcag1411]
- **Content on hover or focus (1.4.13, AA):** tooltips and popovers must be dismissible without moving the pointer, hoverable, and persistent until dismissed or no longer relevant; a timed auto-hide while the trigger is still hovered fails. [WCAG 1.4.13][wcag1413]
- **APCA status:** APCA is not in the WCAG 3 draft; it was dropped in 2023 and as of April 2026 the draft says the contrast algorithm is still to be determined. Keep meeting WCAG 2, and document any APCA-driven colour that fails it. [Adrian Roselli, WCAG3 contrast as of April 2026][roselli]
- APCA's own guidance, for reference only: Lc 90 preferred and Lc 75 minimum for body text; Lc 60 for other content text; Lc 45 for large text and fine pictograms; Lc 30 for large solid non-text elements and placeholder text; Lc 15 as the floor of visibility. [APCA easy intro][apca]
- Vercel's guidelines prefer APCA over WCAG 2 and ask that hover, active and focus states have more contrast than rest. [Vercel Web Interface Guidelines][vercel-wig]
- **Forced colours:** the browser replaces `color`, `background-color`, `border-color`, `outline-color` and SVG fill and stroke with system colours, forces `box-shadow` and `text-shadow` to `none`, and drops non-URL background images such as gradients. System colours are assigned by native element semantics, not ARIA roles. MDN's example of the fix is a button whose edge was a shadow gaining a real border under `forced-colors: active`. Use the query for small repairs, not a separate design. [MDN forced-colors][mdn-fc]

**So what, in numbers:** Text **4.5:1** (3:1 at 24 px or 18.5 px bold and above). The identifying edge of any field, unchecked checkbox, switch track or outline-only button **3:1 against its surroundings**; purely decorative dividers are exempt. Focus indicator **3:1**. Every control keeps a real **1 px border, transparent if need be**, so forced-colours mode can paint it; nothing relies on shadow or background fill alone for its boundary or its state. Treat APCA as a secondary check only (not adopted by W3C as of April 2026).

---

## 9. Menus and hover

### The submenu aim problem

- Moving diagonally from a parent item to its submenu crosses sibling items; a naive menu switches submenu on the way. NN/g frames this with the steering law and credits older Mac OS menus, designed by Bruce Tognazzini, with a vector-based triangular buffer that tolerated the diagonal; it says later macOS versions lost it. NN/g's recommendation for hierarchical menus is a short hover delay or a triangular buffer, plus generous item padding and no more than two levels. [NN/g, steering law][nng-steer]
- NN/g's timing article describes the same technique: keep the submenu open while the cursor stays inside the triangle formed by its current position and the near corners of the submenu. [NN/g, timing for exposing hidden content][nng-timing]
- Ben Kamens's jQuery-menu-aim implements it by detecting the direction of mouse movement rather than relying on timeouts, and credits Amazon's department dropdown as the inspiration. His blog post describing Amazon's behaviour could not be fetched (HTTP 403), so its specific numbers are UNVERIFIED. [jQuery-menu-aim README][menu-aim] [Kamens, Breaking down Amazon's mega dropdown][kamens]
- The delay-only alternative: Windows waits 400 ms by default before opening a submenu. [MenuShowDelay][win-menudelay]

### Hover intent

- jQuery hoverIntent defaults: poll every 100 ms, treat the pointer as intending to hover when it has moved less than 6 px between polls, and apply no delay on leave. [hoverIntent][hoverintent]
- NN/g: 0.3 to 0.5 s of stopped cursor before reveal; over 0.5 s outside before hide. [NN/g, timing for exposing hidden content][nng-timing]

### Tooltip grouping

- The pattern (first tooltip delayed, neighbours instant) is a documented default in several systems: Windows reshow delay 100 ms against a 500 ms initial delay; Radix `skipDelayDuration` 300 ms; Base UI provider timeout 400 ms; MUI `enterNextDelay`. [TTM_SETDELAYTIME][win-ttm] [Radix Tooltip][radix-tooltip] [Base UI Tooltip][baseui-tooltip] [MUI Tooltip API][mui-tooltip]
- Vercel's guidelines state it as a rule, and Kowalski adds that the instant tooltips should also skip their enter animation. [Vercel Web Interface Guidelines][vercel-wig] [Kowalski, 7 practical animation tips][emil-tips]
- WCAG 1.4.13 constrains the close side: the pointer must be able to travel from trigger onto the revealed content without it vanishing. [WCAG 1.4.13][wcag1413]

**So what, in numbers:** Submenus: implement a **safe triangle** and open the hovered submenu with **0 to 100 ms** delay; without one, fall back to a **300 to 400 ms** open delay (Windows 400; NN/g 300 to 500). Close a submenu or hover card only after the pointer has been outside for **300 to 500 ms** (NN/g over 0.5 s). Hover intent: pointer speed under **6 px per 100 ms** (hoverIntent). Tooltip group: first **500 to 700 ms**, then instant for neighbours reached within **300 to 400 ms** of the last close, with the animation skipped.

---

## 10. Typography for UI

- **Apple:** default text size 13 pt on macOS (minimum 10 pt) and 17 pt on iOS and iPadOS (minimum 11 pt). macOS body style is 13 pt on a 16 pt line; callout 12 on 15; subheadline 11 on 14; footnote 10 on 13. iOS body is 17 pt on 22 pt leading. Avoid ultralight, thin and light weights at small sizes. Text should be enlargeable by at least 200%. [Apple HIG, typography][hig-type] [Apple HIG, accessibility][hig-a11y]
- **Windows desktop:** layout metrics are specified for 9 pt Segoe UI at 96 dpi (12 px, derived). [Win32 UX guide, layout][win-layout]
- **Web conventions at 14 px:** Ant Design 14 px on a 22 px line, raised from 12 px on a stated viewing-distance argument (about 50 cm); Fluent 2 web 14 px on 20 px (base300), with 12 on 16 and 16 on 22 either side; Radix Themes step 2 is 14 px on 20 px, step 1 is 12 on 16, step 3 is 16 on 24; shadcn's button uses the 14 px text size. [Ant Design, font][ant-font] [Fluent tokens, fonts][fluent-fonts] [Radix Themes, typography][rt-type] [shadcn button][sh-button]
- **The 16 px input threshold:** Safari on iOS zooms the viewport when a focused input's font size is 15 px or less and does not at 16 px or more. Vercel's guidelines make 16 px the minimum for inputs on mobile. [CSS-Tricks, 16px or larger text prevents iOS form zoom][css-16] [Vercel Web Interface Guidelines][vercel-wig]
- **Line height:** WCAG 1.4.12 does not set a line height; it requires that nothing breaks when a user sets line height to 1.5, paragraph spacing to 2, letter spacing to 0.12 and word spacing to 0.16 times the font size. Fixed-height controls must therefore tolerate taller lines. [WCAG 1.4.12][wcag1412]
- Line-height ratios in the conventions above (derived): macOS body 16/13 = 1.23; Fluent and Radix 20/14 = 1.43; Ant 22/14 = 1.57; iOS body 22/17 = 1.29.
- **Tabular numerals:** `font-variant-numeric: tabular-nums` gives digits equal width so columns align; Ant Design and Vercel both prescribe it for numbers that are compared or that change in place. [MDN font-variant-numeric][mdn-fvn] [Ant Design, font][ant-font] [Vercel Web Interface Guidelines][vercel-wig]
- **System font stack versus a bundled typeface:** a system stack needs no font download and renders in each platform's native UI face; `system-ui` is the generic keyword for it. Ant Design, Radix Themes and Fluent all default to a system stack. The cost is that the face, and so its metrics, differ by OS and change with OS releases. [CSS-Tricks, system font stack][css-sys] [Ant Design, font][ant-font] [Radix Themes, typography][rt-type] [Fluent tokens, fonts][fluent-fonts]
- Apple's system fonts are variable with dynamic optical sizing and size-specific tracking, which a bundled static face does not reproduce. [Apple HIG, typography][hig-type]
- No controlled study comparing 13 px and 14 px UI text was found. These sizes are conventions. The only evidential claim located is Ant Design's viewing-distance rationale, which is the vendor's own.

**So what, in numbers:** Default UI text **13 to 14 px** for pointer density (macOS 13; Fluent, Radix, Ant 14), never below **11 to 12 px** for secondary text (Apple minimums 10 to 11; Windows 12). Line height **1.4 to 1.5** for wrapping text (20/14 in Fluent and Radix) and a **16 to 20 px** line box for single-line control labels (macOS 13/16; web 14/20). Inputs **16 px minimum under coarse pointers** to avoid iOS focus zoom. `tabular-nums` on any number that updates in place or sits in a column. Default to a **system font stack**: no network cost, native rendering, and the platform vendor maintains it; size controls from line height and padding rather than font metrics so the OS-to-OS difference does not shift layout.

---

## Where sources disagree

1. **Doherty threshold.** Laws of UX states under 400 ms. The 1982 paper compares 3.0 s with 0.3 s and its text contains no 400 ms figure. [Laws of UX][lawsux] [Doherty and Thadani 1982, mirror][doherty]
2. **What counts as instant.** Miller, Card and Nielsen say 100 ms. Measured touch JNDs are 69 ms for a tap and 11 ms for a drag; Windows guidance says 50 ms. Deber et al. reconcile this: 100 ms was derived from indirect input and holds there (96 ms). [Deber et al. 2015][deber] [NN/g, response times][nng-rt] [Win32 UX guide, animations][win-anim]
3. **How long an animation should be.** Comprehension research uses about 1 s (Card), 1.25 s and 2 s (Heer and Robertson). UI guidance says 100 to 300 ms and calls 500 ms a drag. The contexts differ: multi-object tracking against single-object, self-caused change. [Heer and Robertson 2007][heer] [NN/g, animation duration][nng-dur]
4. **Enter and exit asymmetry.** NN/g, Material 1 and Radix Themes make exits shorter (300 against 200 to 250; 225 against 195; 200 against 100). shadcn's dialog is symmetric at 200 ms and Vaul is symmetric at 500 ms. Carbon and Fluent express the asymmetry in curves, not durations. [Material 1][m1] [Radix Themes, base-dialog.css][rt-dialog] [shadcn dialog][sh-dialog] [Vaul style.css][vaul]
5. **Drawer duration.** Vaul and shadcn's sheet use 500 ms. NN/g says 500 ms feels like a drag and Material 1 says over 400 ms may feel too slow. [Vaul style.css][vaul] [shadcn sheet][sh-sheet] [NN/g, animation duration][nng-dur] [Material 1][m1]
6. **Tooltip delay.** 0 (shadcn), 100 (MUI), 300 to 500 (NN/g), 500 (Windows), 600 (Base UI), 700 (Radix), 1500 ms (React Aria). Sources in section 4.
7. **Tooltip auto-dismiss.** Windows removes a tooltip after 5 s by default. WCAG 1.4.13 requires hover content to persist while the trigger is hovered. [Win32 UX guide, tooltips][win-tips] [WCAG 1.4.13][wcag1413]
8. **Minimum target.** 24 px (WCAG AA), 28 pt (Apple's iOS minimum), 44 (Apple default, WCAG AAA), 48 dp (Android). Sources in section 7.
9. **Reduced motion: remove or replace.** web.dev and Sonner remove; Apple and MDN replace with fades or gentler motion; WebKit says remove only known triggers. Sources in section 5.
10. **Contrast model.** Vercel prefers APCA; W3C has not adopted it and WCAG 2 ratios remain the conformance target. [Vercel Web Interface Guidelines][vercel-wig] [Roselli][roselli]
11. **Press feedback duration.** Under 50 ms (Win32), 70 ms (Carbon), 83 ms (WinUI), 100 ms (Fluent, NN/g), 150 ms (Tailwind default). Sources in section 2.
12. **Light direction.** Straight above (Ramachandran) against above-left by about 20 degrees (Sun and Perona), with larger angles in circulation that could not be confirmed. Sources in section 6.

## Could not verify

- Miller (1968) in the original. All statements about it here come through Shneiderman (1984), Nielsen and Deber et al. Original: [ACM DL][miller]. The claim that Miller's figures were experience-based rather than measured was seen only in search snippets.
- That Doherty and Thadani (1982) state 400 ms, and its exact venue (IBM Systems Journal per Laws of UX; an IBM report number per IBM's own hosted copy, which failed to load).
- Ng et al. (2012) and Jota et al. (2013) in the original; their numbers are as reported by Deber et al. (2015) and Annett et al. (2014), which differ slightly in wording (6 ms threshold against "1 versus 6 ms").
- Material 2 speed page values, and the Material 3 mapping of tokens to components and its enter/exit wording.
- Any published motion tokens for Vercel Geist or for Linear.
- Core Animation and AppKit default animation duration (commonly given as 0.25 s); the Apple reference pages read do not state it.
- Numeric spring response values or deceleration rates in the WWDC 2018 talk.
- macOS timings: menu fade-out, selection blink, popover show and hide, default tooltip delay (`NSInitialToolTipDelay` exists per community posts; no default found). The classic Mac OS menu-blink preference was seen only in a search snippet of a Mozilla bug.
- Windows default mouse hover time (commonly given as 400 ms); the API page gives no default.
- Ramachandran (1988), Sun and Perona (1998) and Adams, Graf and Ernst (2004) in the original (login wall). The "30 to 60 degrees" and Mamassian and Goutcher's angle are unconfirmed, as are the training method and effect size in Adams et al.
- Burmistrov et al. (2015) error rates; Parhi et al. (2006) in the original; the 35% vestibular prevalence figure at its primary source.
- Kamens's Amazon post (HTTP 403) and any original Tognazzini write-up of the triangular buffer.
- Classic Mac OS and Aqua control heights in points; the macOS 26 control-size change; Material 3 button container height.
- Fitts's law in MacKenzie's Shannon formulation (source page returned 404); the formula given is NN/g's.
- The Radix tooltip docs' 0.6 s example value (reported by the page extract, not cross-checked against the rendered page) and the Radix Themes popover and menu animation values (the files read define none).

---

## Defensible defaults

| Property | Recommended value or range | Source |
| --- | --- | --- |
| Feedback onset after press, hover, select | under 50 ms; never over 100 ms | [Win32 UX][win-anim]; [Deber 2015][deber]; [Card 1991][card]; [NN/g][nng-rt] |
| Dragged or gesture-tracked properties | update every frame; no easing or transition | [Deber 2015][deber] (11 ms JND); [Chang and Ungar][chang]; [WWDC 2018][wwdc803] |
| Busy indicator threshold | show after 1 s; determinate progress near 10 s | [NN/g][nng-rt]; [Card 1991][card] |
| Spinner anti-flicker | delay 150 to 300 ms; minimum visible 300 to 500 ms | [Vercel guidelines][vercel-wig] (convention) |
| Micro-feedback duration (press, toggle, hover colour) | 50 to 100 ms | [Win32 UX][win-anim]; [Carbon][carbon]; [Fluent][fluent-button]; [NN/g][nng-dur] |
| Press scale | 0.97 | [Kowalski][emil-tips] (expert convention) |
| Tooltip, menu, popover enter | 100 to 150 ms; 0 ms when keyboard-initiated or high-frequency | [Radix Themes][rt-tooltip]; [shadcn][tw-animate]; [Carbon][carbon]; [Apple HIG][hig-motion]; [Kowalski][emil-no] |
| Tooltip, menu, popover exit | 0 to 100 ms | [Radix Themes][rt-dialog]; [NN/g][nng-dur]; [Material 1][m1] |
| Dialog enter / exit | 200 to 250 ms / 100 to 200 ms | [Radix Themes][rt-dialog]; [shadcn][sh-dialog]; [Material 1][m1]; [WinUI][winui-timing]; [NN/g][nng-dur] |
| Drawer or sheet enter / exit | 250 to 400 ms / 200 to 300 ms; up to 500 ms only if spring-like and interruptible | [NN/g][nng-dur]; [Material 1][m1]; [Carbon][carbon]; [Vaul][vaul]; [shadcn][sh-sheet] |
| Toast enter; lifetime | 240 to 400 ms; 4 to 5 s | [Carbon][carbon]; [Sonner][sonner-css]; [Sonner docs][sonner-docs]; [Radix Toast][radix-toast] |
| Upper bound for any routine UI transition | 400 ms | [Material 1][m1]; [NN/g][nng-dur] |
| Enter easing | strong decelerate, e.g. `cubic-bezier(0.16, 1, 0.3, 1)`, `(0, 0, 0, 1)` or `(0.05, 0.7, 0.1, 1)` | [Radix Themes][rt-dialog]; [WinUI][winui-timing]; [Material 3][m3-android] |
| Exit easing | accelerate, e.g. `(0.3, 0, 1, 1)` or `(0.2, 0, 1, 0.9)` | [Material 3][m3-android]; [Carbon][carbon] |
| On-screen move or resize easing | standard, e.g. `(0.2, 0, 0, 1)` or `(0.4, 0, 0.2, 1)` | [Material 3][m3-android]; [Material 1][m1] |
| Spring damping ratio | 1.0 default; 0.8 to 0.9 only when released from a gesture | [WWDC 2018][wwdc803]; [SwiftUI][swiftui-spring]; [Material 3][m3-android] |
| Spring perceptual duration | 0.3 to 0.5 s | [SwiftUI][swiftui-spring]; [WWDC 2023][wwdc10158] |
| Enter transform | scale from 0.95 to 0.97, 4 to 8 px translate, origin at trigger; never scale 0 | [Radix Themes][rt-dialog]; [shadcn][sh-dialog]; [Chang and Ungar][chang] |
| Interruptibility | every transition retargets from its current value; input is never blocked | [Chang and Ungar][chang]; [Apple HIG][hig-motion]; [Vercel guidelines][vercel-wig] |
| Reduced motion | translate and scale to 0; opacity cross-fade 100 to 200 ms; damping 1.0 | [Apple HIG a11y][hig-a11y]; [WCAG 2.3.3][wcag233]; [MDN][mdn-prm] |
| Auto-running motion | pause control if over 5 s | [WCAG 2.2.2][wcag222] |
| Tooltip delay, first in group | 500 to 700 ms | [Windows][win-ttm]; [Base UI][baseui-tooltip]; [Radix][radix-tooltip] |
| Tooltip delay, subsequent | 0 to 100 ms within 300 to 400 ms of last close; no animation | [Windows][win-ttm]; [Radix][radix-tooltip]; [Base UI][baseui-tooltip]; [Kowalski][emil-tips] |
| Tooltip persistence | no timed auto-hide; Escape dismisses; hoverable | [WCAG 1.4.13][wcag1413]; [APG][apg-tooltip] |
| Submenu open | safe triangle with 0 to 100 ms; otherwise 300 to 400 ms | [NN/g steering][nng-steer]; [menu-aim][menu-aim]; [Windows][win-menudelay] |
| Hover-content close grace | 300 to 500 ms outside | [NN/g timing][nng-timing] |
| Light direction | above, horizontal offset 0; one direction system-wide | [Ramachandran 1988][rama]; [Sun and Perona 1996][sun96] |
| Elevation as sole boundary | not allowed; pair with a border | [MDN forced-colors][mdn-fc]; [WCAG 1.4.11][wcag1411] |
| Control height, pointer | 24 compact; 28 to 32 default; 36 to 40 large | [Carbon][carbon-btn]; [Radix Themes][rt-space]; [shadcn][sh-button]; [Apple][hig-a11y]; [Windows][win-layout] |
| Minimum hit area, any pointer | 24 by 24 CSS px | [WCAG 2.5.8][wcag258] |
| Minimum hit area, coarse pointer | 44 px; 48 px preferred | [Apple][hig-a11y]; [WCAG 2.5.5][wcag255]; [Android][android-target] |
| Density switch | `@media (pointer: coarse)` plus invisible hit-area expansion | [MDN pointer][mdn-pointer]; [WCAG 2.5.8][wcag258] |
| Text contrast | 4.5:1; 3:1 at 24 px or 18.5 px bold and above | [WCAG 1.4.3][wcag143] |
| Control boundary, state and focus contrast | 3:1 against adjacent colours | [WCAG 1.4.11][wcag1411] |
| Forced colours | real 1 px border on every control (transparent allowed); no shadow- or fill-only edges | [MDN forced-colors][mdn-fc] |
| UI text size | 13 to 14 px; secondary no smaller than 11 to 12 px | [Apple][hig-type]; [Fluent][fluent-fonts]; [Radix Themes][rt-type]; [Ant][ant-font] |
| Input text size under coarse pointer | 16 px minimum | [CSS-Tricks][css-16]; [Vercel guidelines][vercel-wig] |
| Line height | 1.4 to 1.5 wrapping; 16 to 20 px line box for control labels; must survive 1.5 | [Fluent][fluent-fonts]; [Apple][hig-type]; [WCAG 1.4.12][wcag1412] |
| Numerals | `tabular-nums` where numbers align or update in place | [MDN][mdn-fvn]; [Ant][ant-font] |
| Typeface | system font stack | [CSS-Tricks][css-sys]; [Radix Themes][rt-type]; [Fluent][fluent-fonts]; [Ant][ant-font] |

---

## Sources

Research papers

- Card, Robertson, Mackinlay (1991), The Information Visualizer, an Information Workspace, CHI '91: <https://courses.ischool.berkeley.edu/i213/s99/Readings/p181-card.pdf>
- Miller (1968), Response time in man-computer conversational transactions (not read): <https://dl.acm.org/doi/10.1145/1476589.1476628>
- Shneiderman (1984), Response Time and Display Rate in Human Performance with Computers: <https://www.cs.umd.edu/users/ben/papers/Shneiderman1984Response.pdf>
- Doherty and Thadani (1982), The Economic Value of Rapid Response Time (mirror): <https://jlelliotton.blogspot.com/p/the-economic-value-of-rapid-response.html>
- Deber, Jota, Forlines, Wigdor (2015), How Much Faster is Fast Enough?, CHI '15: <https://www.tactuallabs.com/papers/howMuchFasterIsFastEnoughCHI15.pdf>
- Annett, Ng, Dietz, Bischof, Gupta (2014), How Low Should We Go? Understanding the Perception of Latency While Inking: <https://sites.ualberta.ca/~wfb/publications/C-2014-GI-Latency.pdf>
- Chang and Ungar (1993), Animation: From Cartoons to the User Interface, UIST '93: <https://bibliography.selflanguage.org/_static/animation.pdf>
- Tversky, Morrison, Betrancourt (2002), Animation: can it facilitate?: <https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf>
- Heer and Robertson (2007), Animated Transitions in Statistical Data Graphics: <https://idl.cs.washington.edu/files/2007-AnimatedTransitions-InfoVis.pdf>
- Ramachandran (1988), Perception of shape from shading (not read): <https://www.nature.com/articles/331163a0>
- Sun and Perona (1998), Where is the sun? (not read): <https://resolver.caltech.edu/CaltechAUTHORS:20140730-101723189>
- Sun and Perona (1996), Where is the Sun?, symposium record: <https://authors.library.caltech.edu/records/32233-1te38>
- Adams, Graf, Ernst (2004), Experience can change the 'light-from-above' prior (not read): <https://www.nature.com/articles/nn1312>
- McCourt, Blakeslee, Padmanabhan (2013), Lighting direction and visual field modulate perceived intensity of illumination: <https://www.frontiersin.org/articles/10.3389/fpsyg.2013.00983/full>
- Burmistrov et al. (2015), Flat Design vs Traditional Design (not read): <https://flatisbad.com/publications/Burmistrov-INTERACT15.pdf>
- Parhi, Karlson, Bederson (2006), Target Size Study for One-Handed Thumb Use (not read): <https://dx.doi.org/10.1145/1152215.1152260>

Nielsen Norman Group

- Response times, the 3 important limits: <https://www.nngroup.com/articles/response-times-3-important-limits/>
- Executing UX animations, duration and motion characteristics: <https://www.nngroup.com/articles/animation-duration/>
- Timing guidelines for exposing hidden content: <https://www.nngroup.com/articles/timing-exposing-content/>
- The steering law: <https://www.nngroup.com/articles/steering-law/>
- Fitts's law: <https://www.nngroup.com/articles/fitts-law/>
- Flat UI elements attract less attention and cause uncertainty: <https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/>
- Laws of UX, Doherty threshold: <https://lawsofux.com/doherty-threshold/>

Apple

- HIG, Motion: <https://developer.apple.com/design/human-interface-guidelines/motion>
- HIG, Accessibility: <https://developer.apple.com/design/human-interface-guidelines/accessibility>
- HIG, Typography: <https://developer.apple.com/design/human-interface-guidelines/typography>
- WWDC 2018 session 803, Designing Fluid Interfaces: <https://developer.apple.com/videos/play/wwdc2018/803/>
- WWDC 2023 session 10158, Animate with springs: <https://developer.apple.com/videos/play/wwdc2023/10158/>
- SwiftUI `spring(response:dampingFraction:blendDuration:)`: <https://developer.apple.com/documentation/swiftui/animation/spring(response:dampingfraction:blendduration:)>

Google and Material

- Material 1, Duration and easing: <https://m1.material.io/motion/duration-easing.html>
- Material 2, Speed (not readable): <https://m2.material.io/design/motion/speed.html>
- Material 3, Easing and duration (not readable): <https://m3.material.io/styles/motion/easing-and-duration/applying-easing-and-duration>
- Material Components Android, Motion.md: <https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md>
- MUI, Transitions: <https://mui.com/material-ui/customization/transitions/>
- MUI, Tooltip API: <https://mui.com/material-ui/api/tooltip/>
- Android Accessibility Help, touch target size: <https://support.google.com/accessibility/android/answer/7101858>

Microsoft

- Win32 UX guide, Animations and transitions: <https://learn.microsoft.com/en-us/windows/win32/uxguide/vis-animations>
- Win32 UX guide, Tooltips and infotips: <https://learn.microsoft.com/en-us/windows/win32/uxguide/ctrl-tooltips-and-infotips>
- Win32 UX guide, Layout: <https://learn.microsoft.com/en-us/windows/win32/uxguide/vis-layout>
- TTM_SETDELAYTIME: <https://learn.microsoft.com/en-us/windows/win32/controls/ttm-setdelaytime>
- SystemParametersInfoW: <https://learn.microsoft.com/en-us/windows/win32/api/winuser/nf-winuser-systemparametersinfow>
- MenuShowDelay (Windows 2000 archive): <https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-2000-server/cc978617(v=technet.10)>
- WinUI, Timing and easing: <https://learn.microsoft.com/en-us/windows/apps/design/motion/timing-and-easing>
- Fluent 2, Motion: <https://fluent2.microsoft.design/motion>
- Fluent UI tokens, durations: <https://github.com/microsoft/fluentui/blob/master/packages/tokens/src/global/durations.ts>
- Fluent UI tokens, curves: <https://github.com/microsoft/fluentui/blob/master/packages/tokens/src/global/curves.ts>
- Fluent UI tokens, fonts: <https://github.com/microsoft/fluentui/blob/master/packages/tokens/src/global/fonts.ts>
- Fluent UI Button styles: <https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-button/library/src/components/Button/useButtonStyles.styles.ts>

IBM Carbon

- Motion overview: <https://carbondesignsystem.com/elements/motion/overview/>
- Button style: <https://carbondesignsystem.com/components/button/style/>

Radix, Base UI, shadcn/ui, Tailwind, Sonner, Vaul, Vercel

- Radix Primitives, Tooltip: <https://www.radix-ui.com/primitives/docs/components/tooltip>
- Radix Primitives, Toast: <https://www.radix-ui.com/primitives/docs/components/toast>
- Radix Themes, base-dialog.css: <https://github.com/radix-ui/themes/blob/main/packages/radix-ui-themes/src/components/_internal/base-dialog.css>
- Radix Themes, tooltip.css: <https://github.com/radix-ui/themes/blob/main/packages/radix-ui-themes/src/components/tooltip.css>
- Radix Themes, base-button.css: <https://github.com/radix-ui/themes/blob/main/packages/radix-ui-themes/src/components/_internal/base-button.css>
- Radix Themes, Button: <https://www.radix-ui.com/themes/docs/components/button>
- Radix Themes, Spacing: <https://www.radix-ui.com/themes/docs/theme/spacing>
- Radix Themes, Typography: <https://www.radix-ui.com/themes/docs/theme/typography>
- Base UI, Tooltip: <https://base-ui.com/react/components/tooltip>
- React Aria, useTooltipTrigger: <https://react-aria.adobe.com/Tooltip/useTooltipTrigger>
- shadcn/ui dialog.tsx: <https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/ui/dialog.tsx>
- shadcn/ui sheet.tsx: <https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/ui/sheet.tsx>
- shadcn/ui tooltip.tsx: <https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/ui/tooltip.tsx>
- shadcn/ui button.tsx: <https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/ui/button.tsx>
- tw-animate-css: <https://github.com/Wombosvideo/tw-animate-css/blob/main/src/tw-animate.css>
- Tailwind CSS, transition-property: <https://tailwindcss.com/docs/transition-property>
- Sonner styles.css: <https://github.com/emilkowalski/sonner/blob/main/src/styles.css>
- Sonner, Toaster docs: <https://sonner.emilkowal.ski/toaster>
- Vaul style.css: <https://github.com/emilkowalski/vaul/blob/main/src/style.css>
- Vercel, Web Interface Guidelines: <https://vercel.com/design/guidelines>
- Ant Design, Font: <https://ant.design/docs/spec/font>

W3C and MDN

- WCAG 2.2 Understanding 1.4.3 Contrast (Minimum): <https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html>
- 1.4.11 Non-text Contrast: <https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html>
- 1.4.12 Text Spacing: <https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html>
- 1.4.13 Content on Hover or Focus: <https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html>
- 2.2.2 Pause, Stop, Hide: <https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html>
- 2.3.3 Animation from Interactions: <https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html>
- 2.5.5 Target Size (Enhanced): <https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html>
- 2.5.8 Target Size (Minimum): <https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html>
- Technique C39: <https://www.w3.org/WAI/WCAG22/Techniques/css/C39>
- WAI-ARIA APG, Tooltip pattern: <https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/>
- MDN, prefers-reduced-motion: <https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion>
- MDN, forced-colors: <https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors>
- MDN, pointer: <https://developer.mozilla.org/en-US/docs/Web/CSS/@media/pointer>
- MDN, font-variant-numeric: <https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric>
- web.dev, prefers-reduced-motion: <https://web.dev/articles/prefers-reduced-motion>

Other

- WebKit, Responsive Design for Motion: <https://webkit.org/blog/7551/responsive-design-for-motion/>
- A List Apart, Designing Safer Web Animation for Motion Sensitivity: <https://alistapart.com/article/designing-safer-web-animation-for-motion-sensitivity/>
- The A11y Project, Understanding vestibular disorders: <https://www.a11yproject.com/posts/understanding-vestibular-disorders/>
- Adrian Roselli, WCAG3 Contrast as of April 2026: <https://adrianroselli.com/2026/04/wcag3-contrast-as-of-april-2026.html>
- APCA, easy intro: <https://git.apcacontrast.com/documentation/APCAeasyIntro>
- Emil Kowalski, You don't need animations: <https://emilkowal.ski/ui/you-dont-need-animations>
- Emil Kowalski, 7 practical animation tips: <https://emilkowal.ski/ui/7-practical-animation-tips>
- Rauno Freiberg, Invisible details of interaction design: <https://rauno.me/craft/interaction-design>
- Mozilla bug 1355061 (macOS native menu blink and fade): <https://bugzilla.mozilla.org/show_bug.cgi?id=1355061>
- jQuery-menu-aim README: <https://github.com/kamens/jQuery-menu-aim>
- Ben Kamens, Breaking down Amazon's mega dropdown (not readable, HTTP 403): <https://bjk5.com/post/44698559168/breaking-down-amazons-mega-dropdown>
- jQuery hoverIntent: <https://briancherne.github.io/jquery-hoverIntent/>
- CSS-Tricks, 16px or larger text prevents iOS form zoom: <https://css-tricks.com/16px-or-larger-text-prevents-ios-form-zoom/>
- CSS-Tricks, System font stack: <https://css-tricks.com/snippets/css/system-font-stack/>

[card]: https://courses.ischool.berkeley.edu/i213/s99/Readings/p181-card.pdf
[miller]: https://dl.acm.org/doi/10.1145/1476589.1476628
[shn]: https://www.cs.umd.edu/users/ben/papers/Shneiderman1984Response.pdf
[doherty]: https://jlelliotton.blogspot.com/p/the-economic-value-of-rapid-response.html
[deber]: https://www.tactuallabs.com/papers/howMuchFasterIsFastEnoughCHI15.pdf
[annett]: https://sites.ualberta.ca/~wfb/publications/C-2014-GI-Latency.pdf
[chang]: https://bibliography.selflanguage.org/_static/animation.pdf
[tversky]: https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf
[heer]: https://idl.cs.washington.edu/files/2007-AnimatedTransitions-InfoVis.pdf
[rama]: https://www.nature.com/articles/331163a0
[sun98]: https://resolver.caltech.edu/CaltechAUTHORS:20140730-101723189
[sun96]: https://authors.library.caltech.edu/records/32233-1te38
[adams]: https://www.nature.com/articles/nn1312
[mccourt]: https://www.frontiersin.org/articles/10.3389/fpsyg.2013.00983/full
[burm]: https://flatisbad.com/publications/Burmistrov-INTERACT15.pdf
[parhi]: https://dx.doi.org/10.1145/1152215.1152260
[nng-rt]: https://www.nngroup.com/articles/response-times-3-important-limits/
[nng-dur]: https://www.nngroup.com/articles/animation-duration/
[nng-timing]: https://www.nngroup.com/articles/timing-exposing-content/
[nng-steer]: https://www.nngroup.com/articles/steering-law/
[nng-fitts]: https://www.nngroup.com/articles/fitts-law/
[nng-flat]: https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/
[lawsux]: https://lawsofux.com/doherty-threshold/
[hig-motion]: https://developer.apple.com/design/human-interface-guidelines/motion
[hig-a11y]: https://developer.apple.com/design/human-interface-guidelines/accessibility
[hig-type]: https://developer.apple.com/design/human-interface-guidelines/typography
[wwdc803]: https://developer.apple.com/videos/play/wwdc2018/803/
[wwdc10158]: https://developer.apple.com/videos/play/wwdc2023/10158/
[swiftui-spring]: https://developer.apple.com/documentation/swiftui/animation/spring(response:dampingfraction:blendduration:)
[swiftui-controlsize]: https://developer.apple.com/documentation/swiftui/view/controlsize(_:)
[m1]: https://m1.material.io/motion/duration-easing.html
[m2-speed]: https://m2.material.io/design/motion/speed.html
[m3-easing]: https://m3.material.io/styles/motion/easing-and-duration/applying-easing-and-duration
[m3-android]: https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md
[mui-trans]: https://mui.com/material-ui/customization/transitions/
[mui-tooltip]: https://mui.com/material-ui/api/tooltip/
[android-target]: https://support.google.com/accessibility/android/answer/7101858
[win-anim]: https://learn.microsoft.com/en-us/windows/win32/uxguide/vis-animations
[win-tips]: https://learn.microsoft.com/en-us/windows/win32/uxguide/ctrl-tooltips-and-infotips
[win-layout]: https://learn.microsoft.com/en-us/windows/win32/uxguide/vis-layout
[win-ttm]: https://learn.microsoft.com/en-us/windows/win32/controls/ttm-setdelaytime
[win-spi]: https://learn.microsoft.com/en-us/windows/win32/api/winuser/nf-winuser-systemparametersinfow
[win-menudelay]: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-2000-server/cc978617(v=technet.10)
[winui-timing]: https://learn.microsoft.com/en-us/windows/apps/design/motion/timing-and-easing
[fluent-motion]: https://fluent2.microsoft.design/motion
[fluent-dur]: https://github.com/microsoft/fluentui/blob/master/packages/tokens/src/global/durations.ts
[fluent-curves]: https://github.com/microsoft/fluentui/blob/master/packages/tokens/src/global/curves.ts
[fluent-fonts]: https://github.com/microsoft/fluentui/blob/master/packages/tokens/src/global/fonts.ts
[fluent-button]: https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-button/library/src/components/Button/useButtonStyles.styles.ts
[carbon]: https://carbondesignsystem.com/elements/motion/overview/
[carbon-btn]: https://carbondesignsystem.com/components/button/style/
[radix-tooltip]: https://www.radix-ui.com/primitives/docs/components/tooltip
[radix-toast]: https://www.radix-ui.com/primitives/docs/components/toast
[rt-dialog]: https://github.com/radix-ui/themes/blob/main/packages/radix-ui-themes/src/components/_internal/base-dialog.css
[rt-tooltip]: https://github.com/radix-ui/themes/blob/main/packages/radix-ui-themes/src/components/tooltip.css
[rt-button]: https://github.com/radix-ui/themes/blob/main/packages/radix-ui-themes/src/components/_internal/base-button.css
[rt-button-doc]: https://www.radix-ui.com/themes/docs/components/button
[rt-space]: https://www.radix-ui.com/themes/docs/theme/spacing
[rt-type]: https://www.radix-ui.com/themes/docs/theme/typography
[baseui-tooltip]: https://base-ui.com/react/components/tooltip
[aria-tooltip]: https://react-aria.adobe.com/Tooltip/useTooltipTrigger
[sh-dialog]: https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/ui/dialog.tsx
[sh-sheet]: https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/ui/sheet.tsx
[sh-tooltip]: https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/ui/tooltip.tsx
[sh-button]: https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/ui/button.tsx
[tw-animate]: https://github.com/Wombosvideo/tw-animate-css/blob/main/src/tw-animate.css
[tw-transition]: https://tailwindcss.com/docs/transition-property
[sonner-css]: https://github.com/emilkowalski/sonner/blob/main/src/styles.css
[sonner-docs]: https://sonner.emilkowal.ski/toaster
[vaul]: https://github.com/emilkowalski/vaul/blob/main/src/style.css
[vercel-wig]: https://vercel.com/design/guidelines
[ant-font]: https://ant.design/docs/spec/font
[wcag143]: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
[wcag1411]: https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
[wcag1412]: https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html
[wcag1413]: https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html
[wcag222]: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
[wcag233]: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
[wcag255]: https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html
[wcag258]: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
[c39]: https://www.w3.org/WAI/WCAG22/Techniques/css/C39
[apg-tooltip]: https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/
[mdn-prm]: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
[mdn-fc]: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors
[mdn-pointer]: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/pointer
[mdn-fvn]: https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric
[webdev-prm]: https://web.dev/articles/prefers-reduced-motion
[webkit-motion]: https://webkit.org/blog/7551/responsive-design-for-motion/
[ala]: https://alistapart.com/article/designing-safer-web-animation-for-motion-sensitivity/
[a11y-vest]: https://www.a11yproject.com/posts/understanding-vestibular-disorders/
[roselli]: https://adrianroselli.com/2026/04/wcag3-contrast-as-of-april-2026.html
[apca]: https://git.apcacontrast.com/documentation/APCAeasyIntro
[emil-no]: https://emilkowal.ski/ui/you-dont-need-animations
[emil-tips]: https://emilkowal.ski/ui/7-practical-animation-tips
[rauno]: https://rauno.me/craft/interaction-design
[moz-menu]: https://bugzilla.mozilla.org/show_bug.cgi?id=1355061
[menu-aim]: https://github.com/kamens/jQuery-menu-aim
[kamens]: https://bjk5.com/post/44698559168/breaking-down-amazons-mega-dropdown
[hoverintent]: https://briancherne.github.io/jquery-hoverIntent/
[css-16]: https://css-tricks.com/16px-or-larger-text-prevents-ios-form-zoom/
[css-sys]: https://css-tricks.com/snippets/css/system-font-stack/

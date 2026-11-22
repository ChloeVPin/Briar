# Era and canon: evidence for a timeless component library

Research compiled 19 November 2026. Scope: what mainstream interface design of roughly 2007 to 2012 did, what the flat turn changed and cost, which conventions have outlived every style, and what the design canon says about longevity.

## How to read this document

- Every factual claim carries a source key such as [A4]. Keys resolve to URLs in the Sources section at the end.
- Quotes are limited to one short phrase per source. Each quote was string-matched against the live page or against text extracted from the source PDF.
- **UNVERIFIED** marks a claim that could not be confirmed against a source that was actually opened. These are collected in section 5.
- "Secondary" means the claim rests on a summary (often Wikipedia or trade press) and not on the maker's own document.
- Three books (Bringhurst, Tufte's *Envisioning Information*, Kay's essay) were checked against scanned copies on third-party hosts. The Sources list gives the canonical URL for each work and says so.

---

## Part 1. Era study

### 1.1 Mac OS X Aqua, 2000 to 2012: a style that flattened for a decade before "flat"

**Introduction and stated reasoning.** Aqua was shown in January 2000 and shipped in Mac OS X 10.0 in 2001. Its opening vocabulary was gel-like controls, translucent menus, pinstriped window backgrounds, and soft drop shadows that separated the active window from the others [A1]. Steve Jobs told Fortune that the buttons would "look so good you'll want to lick them" [A2]. The same article reports Apple's software chief describing the goal as an interface that was better but still familiar, and notes that the translucency echoed the iMac hardware of the time [A2]. So the documented reasoning was appeal and approachability, plus continuity with the product line. It was not a usability argument.

**Concrete devices, 10.0.** Gel buttons with gloss, blue and graphite accents, pinstripes, translucent menus, drop shadows under windows [A1].

**The flattening, release by release** (all [A1] unless noted):

| Release | Year | What changed |
|---|---|---|
| 10.2 Jaguar | 2002 | Flatter buttons and menus. Transparency reduced, which toned down the pinstripes. |
| 10.3 Panther | 2003 | Buttons look sunken into the surface. Pinstripes much subtler. Tabs flattened. Brushed metal spreads to Finder and Safari. |
| 10.4 Tiger | 2005 | Unified titlebar and toolbar. Pinstripes removed from the menu bar. Tabs become segmented buttons. |
| 10.5 Leopard | 2007 | Pinstripes removed entirely. Aqua and brushed-metal windows merge into one gray look. Drop shadows get thicker. |
| 10.6 Snow Leopard | 2009 | Almost no change. |
| 10.7 Lion | 2011 | Push buttons get smaller corner radii and a flatter, only slightly glossy finish. Scrollbars become thin overlay bars that hide. Aqua blue is removed from sliders and menu arrows, and sidebar icons go monochrome [A3]. In the same release Apple adds leather, paper, and linen textures to Calendar, Contacts, Notes, Notification Center, and Launchpad. |
| 10.8 Mountain Lion | 2012 | Minor. The Dock gets a frosted-glass look. |
| 10.9 Mavericks | 2013 | Leather, paper, and linen textures removed. |
| 10.10 Yosemite | 2014 | Controls and icons flattened. Gel effects gone from most controls. "Vibrancy" (saturated blur) on sidebars, Dock, and menu bar. System font becomes Helvetica Neue. |
| 10.11 El Capitan | 2015 | System font becomes San Francisco. Vibrancy reduced in places. Toolbar buttons regain a slight gloss. |

Two findings matter for a library that wants to borrow from 2007 to 2012:

1. Aqua's controls lost gloss, colour, or radius in almost every release from 2002 to 2011. The Mac of 2009 to 2012 was already a restrained system: gray unified chrome, 1px outlines, subtle vertical gradients, small radii. The "lickable" look was gone well before iOS 7.
2. Lion had the flattest controls Aqua had yet shipped and the heaviest textures. Texture and control depth are separable. The textures lasted two years on the Mac (2011 to 2013). The control conventions carried on.

### 1.2 Classic Mac baseline, 1984 to 1997 (context for the survivorship audit)

The 1987 Apple Human Interface Guidelines describe a black-and-white system built from outlines: "Outlines of menus, windows, and alert and dialog boxes should remain in black." The stated reason is perceptual: edges formed by colour difference alone are hard for the eye to focus on [A4]. The same book tells designers to design in black and white first, to treat colour as supplementary, and never to let colour be the only thing that distinguishes two objects [A4].

The 1992 edition gives control metrics (standard push button height 20 pixels) and states the lighting rule for the platform: "the light source always comes from the upper-left corner of the screen", so drop shadows fall to the lower right [A5]. The Mac OS 8 guidelines (1997) document the gray "platinum" appearance, a control they call the disclosure triangle, and a coloured keyboard focus ring [A6].

### 1.3 iPhone OS 1 to iOS 6, 2007 to 2012

- **Sizing.** Apple's guidance is that controls measure at least 44 by 44 points so a finger can hit them accurately [A13].
- **Realism and texture.** NN/g's history places the peak of skeuomorphism in the early 2010s, with bookshelf e-readers and leather-bound, paper-textured note apps as the type specimens [N7]. Named iOS examples: Notes as a yellow ruled pad, Newsstand as wooden shelves, Game Center covered in felt [A12].
- **Who drove it.** Wikipedia's account, citing press reports, is that the style was favoured by Steve Jobs and championed by Scott Forstall, and that Jony Ive disliked the ornamentation [SK] (secondary). On 29 October 2012 Apple announced that Forstall would leave and that Ive would lead Human Interface across the company [A10].
- **Stated reasoning.** The clearest statement from the makers comes retrospectively, from the people who removed it. Ive said in 2013 that "people had already become comfortable with touching glass", so physical-looking buttons were no longer needed [A11] (reported second-hand from a USA Today interview). That is an implicit account of why the realism existed: it taught a new input method.
- **UNVERIFIED in this pass:** primary documentation of specific iOS 1 to 6 devices such as the gloss overlay on icons, pinstriped grouped tables, linen in Notification Center, and stitched leather. The two best trade-press sources (Fast Company 2012, AppleInsider 2022) refused automated access.

### 1.4 Windows Vista and 7 "Aero", 2006 to 2012

- **Dates and name.** Aero shipped with Vista in 2006 and was revised for Windows 7 in 2009. The name is a backronym for Authentic, Energetic, Reflective, Open [M1].
- **Devices.** Translucent glass window frames, animation, live taskbar thumbnails, Flip 3D, and Segoe UI as the system font with the default size raised from 8pt to 9pt [M1].
- **Stated reasoning.** Microsoft's Windows 7 era guidelines are more restrained than the look suggests. They describe a trend toward a simpler, cleaner appearance with fewer graphics and lines, recommend glass only in small, deliberate doses to reduce the visual weight of a frame, and say of shadows outside their one sanctioned use: "Consider shadows to be visual clutter in other circumstances." [M2]
- **The inherited 3D model.** The 1995 Windows guidelines define the bevel system Aero softened: "The light source in Windows comes from the upper left." Raised and sunken edges are built from single-pixel lines in highlight and shadow colours, and the guidelines say to add enough detail to suggest the real-world object and no more [M4].
- **End.** Aero Glass was removed before Windows 8 shipped. Transparency went everywhere except the taskbar, which lost its blur [M1]. Microsoft's Jensen Harris described the simulated-material style as "dated and cheesy" in May 2012 [M7] (secondary: quoted from press coverage; the original blog post could not be retrieved).

### 1.5 Android Gingerbread to Holo, 2010 to 2014

- **Gingerbread** (December 2010) simplified the colour scheme around a black background, described as adding vividness and contrast to the notification bar and menus [G3] (secondary).
- **Holo** arrived with Ice Cream Sandwich on 19 October 2011, building on Honeycomb. Its devices were neon blue accents, hard edges, drop shadows, and the new Roboto typeface, designed for high-resolution screens [G1]. Wikipedia notes it was not yet a flat style [G1].
- **Stated reasoning.** Matias Duarte framed the work around the question "what is the soul of the new machine", and user studies had found Android too complicated [G2] (secondary).
- **End.** Holo was discontinued in 2014 and replaced by Material Design [G1]. Lifespan about three years.
- **UNVERIFIED:** Duarte's own words from his October 2011 interview with The Verge, including his criticism of iOS. The site refused automated access.

### 1.6 webOS, 2009

Palm announced webOS in January 2009 and shipped the Pre on 6 June 2009. Its lasting contributions were behavioural, not stylistic: apps as cards that are flicked between and flicked away, gesture navigation, and unobtrusive notifications. Wikipedia states that cards and gesture navigation later became standard on iOS, Windows Phone, and Android [P1] (secondary). The behaviour outlived the product, which is itself a data point for Part 2.

### 1.7 The web: Web 2.0 gloss, jQuery UI, Bootstrap 2

- **The Web 2.0 look.** A 2012 retrospective lists its devices as glass buttons, beveled edges, reflections, special-offer badges, loud gradients, and diagonal background patterns, and reports a "de-shinification of the Web" after Elliot Jay Stocks's call to destroy the look [W5]. The call is dated to 2007 by contemporary blog coverage (UNVERIFIED against the talk itself). Peak roughly 2005 to 2008 and lifespan about five to seven years are estimates from these two dates.
- **jQuery UI ThemeRoller** (June 2008) turned the era's surface treatments into a menu. Its background textures were named Flat, Glass, Highlight Soft, Highlight Hard, Inset Soft, and Inset Hard, plus patterns such as Gloss Wave [W4].
- **Bootstrap 2** is the best-documented snapshot of the late-era web control, because the source is still online. In v2.3.2 [W1]:
  - Base type is 14px on a 20px line, in Helvetica Neue, Helvetica, Arial. Base radius is 4px.
  - A button has 4px by 12px padding, a 1px border whose bottom edge is 10% darker, a vertical gradient, a 1px inset top highlight at 20% white, and a faint drop shadow (1px offset, 2px blur, 5% black).
  - Pressed state swaps the highlight for an inset shadow (2px offset, 4px blur, 15% black).
  - A text input is 30px tall with a 1px border and a 1px inset top shadow at 7.5% black. Focus adds an 8px blue outer glow in place of the browser outline [W1] [W2].
- **Bootstrap 3** (19 August 2013) went flat, kept the old look as an optional theme, and presented the change as "Don't call it a trend" [W3].

Bootstrap 2's recipe is worth recording precisely because it is so small: one hairline border, one 1px highlight, one faint shadow, one gradient of a few percent. None of it is gloss or texture.

### 1.8 The flat turn, 2010 to 2014

**What happened.**

| Date | Event | Source |
|---|---|---|
| 2006, 2010 | Zune, then Windows Phone 7 formalises the "Metro" language | [W6] |
| Feb 2011 | Windows Phone design team publishes Metro's principles | [M5] |
| Oct 2011 | Android Holo | [G1] |
| May 2012 | Microsoft announces Aero Glass will be dropped | [M7] |
| 26 Oct 2012 | Windows 8 released | [W8] |
| 29 Oct 2012 | Ive takes over Human Interface at Apple | [A10] |
| 10 Jun 2013 | iOS 7 announced | [A9] |
| 19 Aug 2013 | Bootstrap 3 | [W3] |
| 25 Jun 2014 | Material Design announced | [G6] |
| 2014 | OS X Yosemite brings the iOS 7 look to the Mac | [A1] |

**What was argued for it.**

- *Honesty to the medium.* Metro's "authentically digital" principle: "A user interface is created of pixels", so it should not imitate materials with shading and gloss [M5]. The cited inspirations were the International Style, Müller-Brockmann, and Vignelli's transit signage [M5].
- *Content before chrome.* Users want the content, not the buttons, so non-content visuals should go [M5]. The Windows Phone guidelines call for design that is undecorated and free of chrome, with ample empty space [M6].
- *Users had learned.* Ive's argument that touch no longer needed physical metaphor [A11].
- *Order over ornament.* Ive, at the iOS 7 launch, described simplicity as "bringing order to complexity" and not merely the absence of clutter [A9].
- *Cost of the alternative.* NN/g's own history grants that heavy skeuomorphism produced cluttered interfaces and slower loads, and looked dated once the novelty wore off [N7].
- *Practicality.* Flat styles adapt more easily to many screen sizes and load faster [W6] (secondary).

**What was argued against it.**

- Jakob Nielsen tested Windows 8 with 12 experienced users in November 2012 and reported that there was "no pseudo-3D or lighting model to cast subtle shadows" to show what was clickable. Users overlooked commands that looked like labels, and low information density forced constant scrolling [M8].
- NN/g's appraisal of iOS 7 (October 2013) found that borderless buttons could read as plain text and that "Early experience with applications redesigned for iOS 7 is fairly negative." It also credited the content-first intent and noted that Apple's own apps kept some cues: blue text, table arrows, toggles [A14].
- Bruce Tognazzini's 2014 revision of his First Principles calls flat design a fashion that took hold in 2013, and says "Fashion should never trump usability" [C15].
- Material Design is itself a critique of pure flat from inside the flat camp. Its introduction says "Surfaces and edges of the material provide visual cues that are grounded in reality." [G4], and its lead designer is quoted as saying that seams and shadows tell you what you can touch [G6].
- Even Metro's own guidelines contain the requirement that pure flat made hard to meet: make it obvious what is tappable and what is static [M6].

### 1.9 The evidence on what flat design cost

| Study | Method | Result | Limits |
|---|---|---|---|
| NN/g, Moran, 2017 [N1] | Eye tracking, 71 users, 9 pairs of real pages differing only in signifier strength, between-subjects, findability tasks | 22% more time and 25% more fixations on weak-signifier versions, both significant at p < 0.05. Gaze spread wider on the weak version in 6 of 9 pairs and never the reverse. | Short single-page tasks. The authors expect a smaller slowdown in real use. Wrong clicks not measured. Findability, not discoverability. |
| Burmistrov et al., INTERACT 2015 [E1] | Lab experiment with eye tracking: search for a word in text, an icon in a grid, and clickable objects on web pages, flat versus traditional | "A search for flat icons takes twice as long as for realistic icons". Clickable objects on flat pages took longer to identify with significantly more errors. Flat text showed higher cognitive load. | The flat text condition used condensed, light, and ultralight variants of one typeface, so that result is partly about font weight. Tasks were artificial. |
| NN/g, Moran, 2015 [N4] | Qualitative usability sessions | "Users are forced to explore pages to determine what's clickable." Younger adults were faster at it but did not like it more. | Observational. |
| Nielsen, 2012 [M8] | 12 experienced users on Windows 8 | Missed commands, misread tabs, unrecognised flat icons, low density. | Small sample, one product. |
| Sun Microsystems, 1995, as cited by NN/g [N3] | A/B change from flat to 3D buttons on one site | Clicks rose by 416%. | Second-hand, old, one site. NN/g says the effect is smaller today. |

Summary of NN/g's position: "Flat interfaces often use weak signifiers." [N1] The cost is uncertainty about what is clickable, not flatness as such. The same study says flat can work when density is low, layout is conventional, and targets have high contrast [N1]. NN/g's recommended fix is semi-flat: "Flat 2.0 provides an opportunity for compromise" [N2], with hairline borders, consistent colour, and conventional placement as the cheapest signifiers [N3].

**UNVERIFIED:** Spiliotopoulos et al. (2018), a comparative study of skeuomorphic and flat design, could not be opened. No peer-reviewed study was found that measured the cost in a long-running real product.

### 1.10 The partial return of depth, 2014 to 2026

- **Material elevation (2014).** Depth returns as a system. Every surface has a height in dp, and the shadow is the cue for that height. Resting values: raised button 2, card 2, app bar 4, menu 8, navigation drawer 16, dialog 24. A raised button rises to 8 when pressed [G5]. Later versions: Material 2 (2018) with more white space and rounder corners, Material You (2021) with wallpaper-derived colour, Material 3 Expressive (2025) [G6] (secondary). **UNVERIFIED:** the current Material 3 elevation page would not render its body text, so its level values are not reported here.
- **Fluent (2017).** Microsoft re-adds blurred translucency ("Acrylic"), drop shadows, and pointer-following highlights that Metro had removed. Wikipedia describes this as bringing back Aero's approach on Metro's bones [M9] (secondary). Windows 8 itself had kept small, subtle window shadows, and Windows 10 made them much larger [M10].
- **macOS Big Sur (2020).** Apple called it its "biggest update to design in more than a decade" [A15]. Changes included a detached, rounded Dock, squircle icons with more depth, rounder windows, and a blurred transparent menu bar [A1].
- **Neumorphism (2019 to 2021).** Elements share the background colour and are separated only by a paired light and dark soft shadow, so they appear extruded or pressed in [X2]. The accessibility critique was immediate. Axess Lab ran examples through a low-vision simulator and found buttons and cards nearly invisible, cited the WCAG requirement of 3:1 contrast for interface components, and concluded "we don't need less legible interfaces" [X1]. Adoption fell quickly by 2021 [X2]. Lifespan about two years.
- **Glassmorphism (2020 onward).** NN/g defines it as translucency plus background blur used to create depth, and lists the failure mode: text over uncontrolled backgrounds loses contrast [N5]. The term is credited to Michal Malewicz in 2020, with Aero as precursor [X3] (secondary).
- **Liquid Glass (2025).** Announced 9 June 2025 for iOS 26 and macOS Tahoe 26. A translucent material that refracts what is behind it and shows specular highlights. Apple's design head called it "our broadest software design update ever" [A16].
  - *Criticism.* NN/g (October 2025): translucent controls over busy content are hard to read, floating bars cover content, controls animate on their own, tap targets are crowded and smaller than guidelines recommend, and controls appear and resize unpredictably. "Motion for motion's sake is not usability." [N6]
  - *Apple's response.* iOS 26.1 added a Tinted option after testers asked for "a more opaque look for Liquid Glass" [A17]. The design lead responsible, Alan Dye, left for Meta in December 2025 and was replaced by Stephen Lemay [A18]. iOS 27 (June 2026) added a transparency slider, stronger diffusion of content behind glass, darker edges for separation, and a uniform toolbar backing for legibility [A19].

The pattern across Aero (2006 to 2012), Yosemite vibrancy (2014, reduced 2015 [A1]), and Liquid Glass (2025, retuned within 12 months [A17] [A19]) is the same each time: translucency ships, legibility complaints follow, opacity is added back.

---

## Part 2. Survivorship audit

The question: which conventions appear in the earliest documented GUIs, were still present in 2007 to 2012, survived the flat era (roughly 2012 to 2016), and are present today?

### 2.1 Conventions that survived

| # | Convention | Earliest documented appearance | Through the flat era? | Today | Verdict |
|---|---|---|---|---|---|
| 1 | **Light from above, shadows fall down (and right)** | The 1982 Macintosh window code draws a drop shadow on the right and bottom edges only [A7]. Stated as a rule in 1992 [A5] and for Windows in 1995 [M4]. | Yes. Material kept a lighting model and made shadow the cue for height [G4] [G5]. Windows 8 kept subtle window shadows [M10]. | Vercel's guidelines ask for layered shadows that mimic ambient and direct light [C24]. | **Durable, 40+ years.** It also has a perceptual basis: people assume a single light from above when reading shape from shading (Ramachandran 1988), with a leftward bias reported by Sun and Perona (1998) [E2]. The prior is learned and can shift [E2] [E3], which is a reason not to fight it. |
| 2 | **Drop shadow under floating windows and menus** | 1px shadow under standard windows, 2px under one dialog type, in code dated 1982 [A7]. Pop-up menus marked by a one-pixel drop shadow in 1987 [A4]. | Weakest here, but yes. Windows 8 reduced it to small and subtle [M10]. Material made it central: menu at 8dp, dialog at 24dp [G5]. | Present on every major desktop platform. Fluent restored it [M9]. Windows 10 enlarged it [M10]. | **Durable, 40+ years.** Hard 1px offset became soft blur with Aqua in 2000 [A1]. The existence of the shadow is durable. Its softness and size are fashion. |
| 3 | **1px outlines on controls and floating surfaces** | Required in 1987, with a perceptual reason: colour-only edges are hard to focus on [A4]. Windows 95 builds every edge from single-pixel lines [M4]. | Partly. iOS 7 dropped button borders, and that was the most criticised change [A14]. NN/g then recommended hairline borders as the cheapest signifier for flat designs [N3]. | Vercel: combine borders with shadows, and use semi-transparent borders for edge clarity [C24]. | **Durable for control and surface edges.** Separator lines between regions are not durable. They keep being reduced, most recently by Linear in 2026 [C26]. |
| 4 | **Blue as the default selection and accent colour** | Not original. Selection on the early Mac was inverse video [A4], and the 1992 default highlight was black, user-changeable [A5]. Blue arrives with Windows 3.1 (1992) for selected and active states and with Mosaic (1993) for links [B1]. | Yes. Holo used blue accents [G1]. iOS 7 used blue text as its main tappability cue [A14]. | Blue links have been the browser default since 1993 [B1]. Current platform accent defaults are not sourced here (UNVERIFIED). | **Durable, about 33 years, as a default.** The older invariant is "selection is a solid fill with contrasting text", which goes back to inverse video. User choice of the colour dates from at least 1992 [A5] and 1997 [A6]. Nobody knows why blue was chosen [B1]. |
| 5 | **Menu item blinks when chosen** | Documented in 1987 [A4] and 1992 [A5]. The Toolbox exposed the count (default 3, set in the General Controls panel) [A8]. | On the Mac, apparently yes. | Third parties describe a single accent-colour blink on current macOS menus [B8]. | **Durable on one platform, about 40 years.** UNVERIFIED in current Apple documentation. It never became a cross-platform convention, so treat it as optional idiom, not as a universal. |
| 6 | **Keyboard focus indicator (focus ring)** | Windows used a dotted outline box for input focus by 1995 [M4]. The Mac added a coloured focus ring in 1997, one ring at a time, colour user-selectable [A6]. | Yes, under pressure. Authors had been removing outlines for looks, which is what `:focus-visible` (in all browsers since March 2022) was designed to fix [B5]. Bootstrap 2 already replaced the outline with a glow [W2]. | Required by WCAG 2.0 (2008) and later [B4]. Apple: macOS and iPadOS show focus by drawing a ring [A21]. Vercel: a "visible, unobscured focus ring" on every focusable element [C24]. | **Durable, about 30 years, and now normative.** |
| 7 | **Check marks, check boxes, radio buttons** | All three are specified in 1987, including the check mark in menus [A4]. Radio buttons are drawn as a circle that holds a dot when selected [B2]. | Yes. Windows specified both in 1995 [M4]. Yosemite (2014), a flat-era release, kept both and only added animation [A1]. | Still described as the standard form [B2]. | **Durable, 39+ years documented.** Origin at Xerox PARC or on the Lisa is asserted by general histories but is UNVERIFIED here. |
| 8 | **Disclosure triangle or chevron** | System 7 Finder list views, 1991 [B6] [B7]. Named "outline triangle" in 1992 [A5] and "disclosure triangle" in 1997 [A6]. | Yes. iOS 7 kept table-view arrows, and NN/g counted them among its remaining tappability cues [A14]. | Apple still specifies the triangle: pointing inward when closed, down when open [A20]. HTML's `details` element is defined as a disclosure widget [B9]. | **Durable, about 35 years.** |
| 9 | **Scrollbar: a thumb in a track on the right edge, sized to the visible fraction** | Proportional thumb in Smalltalk, 1977. Right-hand placement in the Xerox Star, 1981 to 1982. Macintosh 1984. Proportional thumbs in GEM (1985) and Windows 95 [B3]. | Partly. The thumb and its meaning survived. Arrow buttons and permanent visibility did not: Lion removed the arrows and made the bar a hiding overlay in 2011, following iOS [B3] [A3]. | Unchanged in principle since 2011 [B3]. | **The thumb is durable (about 45 years). The chrome around it is not.** |
| 10 | **A dedicated system UI typeface** | Chicago, drawn for the 1984 Mac and built to survive a 1-bit screen, including when dimmed [A23]. | Yes, though each face was replaced. | San Francisco on Apple platforms since 2015 [A22]. | **The practice is durable (42 years). Individual faces are not:** Chicago 13 years [A23], Helvetica Neue on the Mac about one year [A1], Droid replaced by Roboto in 2011 [G1], Segoe UI since Vista [M1]. |
| 11 | **Immediate visible press feedback** | Buttons invert when clicked, and for long enough to be seen when triggered from the keyboard [A5]. Windows 95 defines a pressed appearance built from sunken borders [M4]. | Yes, but the direction changed. A Material raised button lifts from 2dp to 8dp when pressed [G5]. | Still the stated baseline. Tognazzini's target: acknowledge every click within 50 milliseconds [C15]. | **Feedback is durable (40+ years). Whether the control sinks, darkens, inverts, or lifts is fashion.** Bootstrap 2 sank it with an inset shadow [W1]. |
| 12 | **Tooltip after a hover delay** | Balloon Help in System 7 (1991) is the close precursor [B10]. Tooltips are a standard control in the 1995 Windows guidelines [M4]. | Not removed. Microsoft's Windows 7 era guidance stayed in publication throughout [M3]. | Windows default timings: appear after the pointer rests for 0.5 s, hide after 5 s [M3]. | **Durable on pointer platforms, about 31 years.** First appearance before Windows 95 is UNVERIFIED. |
| 13 | **Dimming the page behind a modal** | Younger than the others. Popularised on the web by the Lightbox script, which works by "dimming out the rest of the web page" [B11]. The 1987 guidelines describe modal dialogs without it [A4]. | Yes. | Built into the web platform as `::backdrop`, shown only for dialogs opened modally, in all browsers since March 2022 [B12]. | **Probably durable, about 20 years.** Shorter record than the rest, so a weaker Lindy case. Original Lightbox release year is UNVERIFIED. |
| 14 | **Unavailable items stay in place and are dimmed** | 1987: disabled actions are not removed, only dimmed, to preserve a stable layout [A4]. | Yes. Bootstrap 2 fades disabled buttons to 50% [W2]. | No source found that contradicts it. | **Durable, 39+ years.** |
| 15 | **The default action is visibly distinguished** | 1987: the default button gets a double outline [A4]. | Yes. Bootstrap 2 ships a distinct primary button [W2]. | No source found that contradicts it. | **Durable, 39+ years.** The treatment (outline, fill, colour) varies. |

**Reading the table.** The survivors are not styles. They fall into three groups:

- *A lighting and layering model:* one light from above, shadows under things that float, edges drawn with a line. (Rows 1 to 3.)
- *State made visible:* selected, focused, pressed, disabled, default, checked, expanded. (Rows 4, 6, 7, 8, 11, 14, 15.)
- *A small fixed vocabulary of glyphs and behaviours:* check, dot, triangle, thumb, tooltip, scrim. (Rows 7, 8, 9, 12, 13.)

Where a survivor wobbled, it wobbled in 2012 to 2014, and the wobble is where the measured usability cost appears (section 1.9). Borderless buttons and shadowless surfaces are the two cases.

### 2.2 Devices that died or became date-stamps

| Device | Appeared | Gone or dated by | Approximate lifespan | Source |
|---|---|---|---|---|
| Heavy bevels (two stacked 1px edges) on every control | Specified for Windows in 1995 | NN/g uses the Windows 95 dialog as its example of excess. Start and end dates beyond 1995 are UNVERIFIED. | Roughly a decade as the unquestioned default (estimate) | [M4] [N2] |
| Aqua pinstripes | 2000 | Reduced from 2002, removed entirely in 2007 | 7 years | [A1] |
| Aqua gel and gloss on controls | 2000 | Flattened in 2011, gone in 2014 | 11 to 14 years, declining throughout | [A1] [A3] |
| Brushed metal windows | Spread in 2003 | Merged into unified gray in 2007 | 4 to 5 years at its peak | [A1] |
| Web 2.0 glass buttons, reflections, badges | About 2005 | Called out in 2007, reported gone by 2012 | 5 to 7 years | [W5] |
| ThemeRoller "Glass" and "Gloss Wave" textures | 2008 | Superseded by flat frameworks from 2013 | About 5 years | [W4] [W3] |
| Aero Glass | 2006 | Removed 2012 | 6 years | [M1] [M7] |
| Leather, paper, linen on the Mac | 2011 | Removed 2013 | 2 years | [A1] |
| Felt, wooden shelves, ruled paper on iOS | 2007 to 2010 (start dates UNVERIFIED) | Removed with iOS 7 in 2013 | 3 to 6 years | [A12] [N7] |
| Holo neon blue on black | 2011 | 2014 | 3 years | [G1] |
| Pure flat: no borders, no shadows, thin type | 2010 (Metro), 2013 (iOS 7) | Qualified by Material in 2014 and Fluent in 2017 | 4 to 7 years in pure form | [M5] [G5] [M9] |
| Long shadows on flat icons | About 2013 | End date UNVERIFIED. NN/g already cited it in 2015 as flat 2.0 going wrong. | A few years | [N2] |
| Neumorphic soft extrusion | 2019 | Declined by 2021 | About 2 years | [X2] [X1] |
| Frosted glass, wave 1: Aero | 2006 | 2012 | 6 years | [M1] |
| Frosted glass, wave 2: iOS 7 translucency, Yosemite vibrancy, Acrylic | 2013 to 2017 | Yosemite's vibrancy was reduced a year later. The idea persisted in weaker form. | Ongoing, repeatedly toned down | [A9] [A1] [M9] |
| Frosted glass, wave 3: Liquid Glass | June 2025 | Opt-out added within 5 months, material retuned within 12 | Too early to call | [A16] [A17] [A19] |

**Reading the table.** Every entry is a *surface treatment that imitates a material*: gloss, gel, metal, glass, leather, linen, felt, soft plastic. Median lifespan is around five years. None reached 15. The two entries that are not materials (heavy bevels and pure flat) are the two extremes of signifier strength, and both were corrected toward the middle.

### 2.3 Answer: what is durable and what is fashion

- **Durable:** that a control has an edge. That floating things cast a shadow downward. That state is visible. That a handful of glyphs mean what they have meant since 1984 to 1991. That the system's own typeface is used. Each has 30 to 45 years of continuous use and survived the one period that tried to remove it.
- **Fashion:** what the surface is made of, how soft the shadow is, how round the corner is, which typeface is the system face this decade, whether a pressed button sinks or lifts, and how much of the background shows through.
- **A useful boundary case:** translucency. It has returned three times in 20 years and been pulled back three times for the same reason (legibility). It is recurrent, not durable.

---

## Part 3. The canon on longevity and restraint

Each entry gives the idea that bears on making UI that lasts, then the source. "Primary" means the author's own text was read.

### 3.1 Industrial and graphic design

**Dieter Rams, ten principles** (formulated from the late 1970s). Primary, via Vitsoe [C1].
- *Long-lasting:* "It avoids being fashionable and therefore never appears antiquated."
- *As little design as possible:* concentrate on the essential and leave out the rest. Less, and better.
- *Unobtrusive:* products are tools, neither decoration nor art, so their design should be neutral and restrained and leave room for the user.
- *Understandable* and *honest:* the product should explain itself and should not look more capable than it is.
- Use: these five together are a brief for a component library. Note that "understandable" stands beside "as little as possible". Rams does not license removing the cues that make a thing self-explanatory.

**Massimo Vignelli, *The Vignelli Canon*** (print edition from Lars Müller Publishers [C2b]; free PDF from the Vignelli Center). Primary [C2].
- *Timelessness:* "We are definitively against any fashion of design and any design fashion." He prefers primary shapes and colours because their formal values do not date.
- *Discipline:* attention to detail is a set of self-imposed rules, and quality is the sum of all details.
- *A few typefaces:* he showed a career's work set in four (Garamond, Bodoni, Century Expanded, Helvetica) and says he could get by with about a dozen. The point is structure over novelty.
- *Type sizes:* no more than two on a page as a rule, with contrast of scale (for example text and a heading at twice the size) instead of many steps.
- *White space:* he treats it as the element that gives structure and hierarchy, not as leftover.
- Caution for a dense library: Vignelli's white space is about hierarchy on a printed page. It is not an argument for low density.

**Jasper Morrison and Naoto Fukasawa, Super Normal** (first shown at Axis Gallery, Tokyo, 2006). Primary for Morrison [C3].
- Some objects, often anonymous, prove more durable and satisfying in daily use than designed rivals. Studying why helps avoid "the designer's trap of placing too much importance on how things look".
- Use: the normal form of a control (a button that looks like a button) is the result of long selection. Deviation needs a reason.

**Naoto Fukasawa, "without thought".**
- Design should start from people's unconscious behaviour [C5] (secondary description). In his own words, when it works, "The design will dissolve into the behavior." [C4]
- Use: the test of a component is that nobody remarks on it.
- UNVERIFIED: a primary text by Fukasawa that uses the phrase "without thought".

**Kenya Hara, emptiness.**
- His books *White* and *Designing Design* treat emptiness as central to Japanese aesthetics and to design, and tie white to simplicity and subtlety [C6] [C7] (publisher descriptions, not the books). The usual reading, that an empty form is valuable because it can receive many meanings and uses, is UNVERIFIED against his text.
- Use: a lightly styled library is an "empty" one in Hara's sense. It should accept a product's content and brand without competing.
- UNVERIFIED: Hara's own wording. Only the publisher's pages were read.

**Josef Müller-Brockmann, grid systems** (author of *Grid Systems in Graphic Design*).
- The grid expresses an attitude. His list of what it implies includes "the will to penetrate to the essentials, to concentrate", along with systematising, objectivity over subjectivity, and integrating colour, form, and material [C8] (the 1981 essay "Grid and Design Philosophy", read in a reprinted excerpt).
- Use: spacing, sizing, and alignment should come from one small system. Metro cited him as a direct source [M5].

**Robert Bringhurst, *The Elements of Typographic Style*** (first published 1992; version 3.0 read). Primary, checked against a scan [C9].
- Typography's traditional goal is durability: "not immunity to change, but a clear superiority to fashion".
- First principle: typography exists to honour content.
- Scale: do not compose without a scale. A scale is a fixed set of harmonious sizes, like a musical scale.
- Rhythm: choose a basic leading, then add and remove vertical space only in measured intervals, as tempo is kept in music.
- Use: a short modular type scale and one baseline unit. Bootstrap 2's 14px on 20px is an instance [W1].

**Edward Tufte.**
- *Data-ink* (*The Visual Display of Quantitative Information*, 1983): maximise the share of ink that carries information and remove decoration that does not [C11] (publisher page and Wikipedia, not the book).
- *1 + 1 = 3* (*Envisioning Information*, 1990, chapter on layering and separation). Primary, checked against a scan [C10]. Two marks placed together create a third thing, the shape between them, and most of that surplus is noise. Dark grid lines are his standing example: a grid should be muted relative to the data it organises. The remedy is layering and separation by weight and colour.
- The same chapter argues against minimalism as a goal: "Clutter and confusion are failures of design, not attributes of information." Simpleness is an aesthetic preference, not a strategy for clarity.
- Use: this is the best single authority for a dense library. Keep the information. Reduce the non-information ink between it. Control outlines are signifiers and carry information. Decorative separators between regions mostly do not.

### 3.2 Interaction design and HCI

**Don Norman, affordances and signifiers.** Primary [C12] [C13] [C14].
- 1988: he introduced "affordance" to design.
- 1999: he corrected the usage. A designer who adds a button to a screen has not added an affordance, only a visible convention. "Please don't confuse affordance with perceived affordances." [C13]
- 2008: "Forget affordances: what people need, and what design must provide, are signifiers." A signifier is any perceivable cue, deliberate or accidental [C12].
- 2013: the revised *Design of Everyday Things* makes signifiers its main addition. "Affordances define what actions are possible." Signifiers tell people how to discover them [C14].
- Use: the flat-era failure was a signifier failure. The action was still possible. Nothing said so. This is the vocabulary NN/g uses [N1].

**Bruce Tognazzini, First Principles of Interaction Design** (revised March 2014). Primary [C15].
- Aesthetics: "Fashion should never trump usability". Test any visual change against the old design.
- Discoverability: if users cannot find it, it does not exist. Hiding controls adds complexity.
- Consistency: the most important kind is consistency with what users expect.
- Latency: acknowledge every click within 50 milliseconds.
- Fitts's Law: make important targets large.

**Jef Raskin, *The Humane Interface*** (2000). Secondary summary [C16].
- *Habituation:* people form habits around anything they do repeatedly, so an interface should let habits form safely.
- *Monotony:* one way to do each thing, so that the habit is always the right one.
- *Modelessness:* eliminate modes, or use quasimodes that last only while a key is held.
- Confirmation dialogs fail because dismissing them becomes a habit. Prefer undo.
- Use: a component that looks or behaves differently across products defeats habituation. Stable appearance is a usability property, not only an aesthetic one.
- UNVERIFIED: Raskin's own wording.

**Apple Human Interface Guidelines, 1987 and 1992.** Primary, from the books [A4] [A5].
- The 1987 list: metaphors from the real world, direct manipulation, see-and-point (instead of remember-and-type), consistency, WYSIWYG, user control, feedback and dialog, forgiveness, perceived stability, aesthetic integrity [A4].
- *Perceived stability:* a finite set of objects and actions that stay put. Unavailable actions are dimmed, not removed [A4].
- *Aesthetic integrity* (1992 wording): information is well organised and consistent with principles of visual design, and the screen should be pleasant to look at for a long time [A5].
- *Modelessness* is included as a design strategy in both editions [A4] [A5].
- The 1987 colour rules (design in black and white first, limit colour, keep outlines, never let colour be the only distinction) predate WCAG 2.0 (2008) by two decades [A4] [B4].
- Use: "pleasant to look at for a long time" is the earliest platform statement of the timelessness goal, and it sits next to stability and feedback, not apart from them.

**Xerox Star and Alan Kay.**
- "Designing the Star User Interface" (Byte, 1982) lists its goals: a familiar conceptual model, seeing and pointing instead of remembering and typing, WYSIWYG, universal commands, consistency, simplicity, modeless interaction, and user tailorability [C17]. It carries Kay's maxim that "simple things should be simple; complex things should be possible" [C17].
- Kay's 1989 essay gives the theory behind icons and direct manipulation: "doing with images makes symbols". Start from the concrete and manipulable, and let abstraction follow. He also recounts how overlapping windows made interaction modeless, which led to a campaign against modes [C18] (checked against a scan).
- Use: the Apple 1987 list is the Star list with small changes. These principles are about 45 years old and are the oldest things in this document still in force.

**Susan Kare, icon clarity.**
- Her stated method is to think hard about a metaphor that makes sense and then express it within a small grid. Her advice: "don't try to be original, just try to be good" [C19].
- Chicago, her 1984 system font, was shaped by a functional constraint (legibility on a 1-bit screen, including when dimmed), which is why it looks the way it does [A23] (secondary).
- UNVERIFIED: the often-repeated comparison of her icons to traffic signs in her own words. The Stanford oral-history transcript could not be opened.

### 3.3 A way to reason about longevity

**The Lindy effect.** For things that do not wear out, such as ideas and conventions, expected remaining life grows with age so far. Formally the expected remaining life is proportional to current age. The name comes from Albert Goldman (1964), was reused by Mandelbrot (1982), and was popularised in this form by Taleb in *Antifragile* (2012) [C20] (secondary).
- Use: it turns the survivorship table into a forecast. A convention that has lasted 40 years is a better bet for the next 20 than one that has lasted 4. Applied to Part 2: outlines, downward shadows, focus rings, check marks, and disclosure triangles are safe. Scrims are probably safe. Any material effect under 10 years old is not.
- Limit: it is a heuristic about base rates, not a law. It says nothing about why a thing lasts.

### 3.4 Modern writing on durable, "boring" interfaces

- **Frank Chimero, "The Web's Grain"** (2015) [C21]. The web has a grain: fluid, vertical, without fixed edges. Design that works with it lasts longer than design that imposes a fixed canvas. Use: components should size from content and container, not from a frame.
- **Josh Clark (Big Medium), "The Most Exciting Design Systems Are Boring"** (2017) [C27]. A design system's job is to hold solved problems. "The job is not to invent, but to curate." Patterns should be extracted from shipped code. (Clark is Brad Frost's collaborator. A piece on this theme by Frost himself was not found: UNVERIFIED.)
- **Cap Watkins, "The Boring Designer"** [C28]. "Choose obvious over clever every time."
- **Linear.** The 2024 redesign aimed to reduce visual noise, keep alignment, and increase hierarchy and density, and deliberately limited how much brand colour tints the neutrals in order to look more neutral [C25]. The 2026 refresh states two principles: do not compete for attention you have not earned, and "Structure should be felt not seen". In practice: dimmer navigation, fewer separators, smaller and fewer icons, warmer and less saturated grays [C26]. Use: this is Tufte's layering applied to app chrome, and it increases density while reducing ink.
- **Vercel, Web Interface Guidelines** [C24]. A checklist with many of the survivors written as rules: a "visible, unobscured focus ring" on every focusable element, hit targets of at least 24px (44px on mobile), layered shadows that imitate ambient and direct light, borders combined with shadows, tabular numerals, and animation only where it clarifies cause and effect.
- **Rauno Freiberg, "Invisible Details of Interaction Design"** (2023) [C22]. Frequency decides whether to animate. A keyboard action "feels less visceral, and more mechanical" than touch, so motion on it reads as delay. macOS context menus appear without animation for this reason.
- **Emil Kowalski, "Great animations"** [C23]. Keep UI animation under about 300ms, use ease-out, and "never animate keyboard initiated actions".
- **Rasmus Andersson, Inter** [C29]. A typeface drawn as a workhorse for interfaces: tall x-height at text sizes, tabular numbers, a separate display cut. Use: evidence that current UI type practice optimises for small-size legibility, as Chicago did in 1984. UNVERIFIED: no essay by Andersson on durable design was located, only the typeface page.

---

## 4. Implications for a timeless component library

Each implication states a rule, the evidence, and how it could be shown wrong.

1. **Every interactive control has a visible edge at rest.** Keep a 1px outline (or an equivalent fill boundary with at least 3:1 contrast against its surround).
   *Evidence:* outlines required since 1987 for a perceptual reason [A4]. Removing them was the most criticised part of iOS 7 [A14]. Weak signifiers cost 22% in time [N1], and clickable objects on flat pages drew more errors [E1]. WCAG's 3:1 rule for components [X1].
   *Falsified if:* first-click tests show no difference in time or errors between outlined and borderless versions of the same screens.

2. **One light, from above. Shadows fall downward only.** Use at most three elevations: resting control, floating surface (menu, popover, tooltip), modal.
   *Evidence:* 1982 code [A7], 1992 and 1995 rules [A5] [M4], Material's elevation table [G5], and the perceptual light-from-above prior [E2]. This is the longest-lived visual device in the audit.
   *Falsified if:* users rank floating surfaces as correctly "above" the page equally often with no shadow, or with shadows cast upward.

3. **Depth comes from edge plus shadow, never from material.** No gloss, reflection, texture, or gel. If a gradient is used, keep it within a few percent of lightness, as Bootstrap 2 did [W1].
   *Evidence:* every material treatment in table 2.2 died, with a median life near five years and none past 15. The Bootstrap 2 recipe (hairline border, 1px top highlight, faint shadow) contains no material and is the part of 2012 that still reads as neutral.
   *Falsified if:* a material surface treatment introduced before 2015 is still a platform default in 2030.

4. **Surfaces are opaque by default. Text never sits on an uncontrolled background.** Translucency, if offered, is a theme option with an opaque fallback.
   *Evidence:* three waves of glass, three retreats: Aero removed after 6 years [M1], Yosemite vibrancy reduced after one [A1], Liquid Glass given an opt-out in 5 months and retuned in 12 [A17] [A19]. NN/g's contrast findings [N5] [N6].
   *Falsified if:* a translucent default survives five years on a major platform without added opacity controls.

5. **Never separate a control from its background by shadow alone.** Same-colour extrusion is out.
   *Evidence:* neumorphism lasted about two years and failed low-vision simulation [X1] [X2].
   *Falsified if:* shadow-only controls pass 3:1 non-text contrast and match outlined controls in findability tests.

6. **Every state is visible and distinct: hover, pressed, focused, selected, disabled, default.** Pressed feedback appears within 50ms. Disabled items stay in place and dim. Keyboard focus always shows a ring, drawn with `:focus-visible`.
   *Evidence:* inversion on press since 1984 to 1992 [A5], dimming since 1987 [A4], focus rings since 1995 to 1997 [M4] [A6] and required since 2008 [B4], Tognazzini's 50ms [C15].
   *Falsified if:* removing any one state leaves task time and error rate unchanged for keyboard and pointer users.

7. **Use the inherited glyphs unchanged.** Check mark for on, dot in a circle for one-of-many, triangle or chevron that rotates for disclosure, a proportional thumb for scrolling.
   *Evidence:* 35 to 45 years each, unchanged through the flat era (table 2.1, rows 7 to 9). Lindy favours them [C20]. Super Normal and Kare argue for the normal form over the original one [C3] [C19].
   *Falsified if:* users identify a novel glyph for any of these as quickly as the conventional one without training.

8. **Selection is a solid accent fill with contrasting text. The accent defaults to blue and is one token the product can change.**
   *Evidence:* solid-fill selection since inverse video [A4]. Blue as default since 1992 to 1993 [B1]. User-selectable highlight colour since at least 1992 [A5].
   *Falsified if:* a non-blue default measurably improves recognition of selected and interactive elements for new users.

9. **Use the platform's system font stack and a short fixed scale.** Two or three text sizes, one line-height unit, tabular numerals for data.
   *Evidence:* a dedicated system face is a 42-year practice, but each face lasts about a decade (Chicago 13 years, Helvetica Neue on the Mac one) [A23] [A1] [A22]. Naming a typeface dates a library. Deferring to the system does not. Scale and rhythm from Bringhurst and Vignelli [C9] [C2].
   *Falsified if:* a bundled typeface chosen today is still unremarkable in 2040.

10. **Stay dense, and get there by removing non-information ink, not information.** Desktop controls around 28 to 32px tall with hit areas of at least 24px. Touch targets of 44pt. Prefer spacing and weight to rules and boxes between regions.
    *Evidence:* 20px buttons in 1992 [A5], 30px inputs in Bootstrap 2 [W1], 44pt on touch [A13], 24px minimum [C24]. Low density was a measured complaint against Windows 8 [M8]. Tufte on clutter and on 1 + 1 = 3 [C10]. Linear's 2024 to 2026 direction [C25] [C26].
    *Falsified if:* a lower-density layout of the same screen yields faster task completion for experienced users.

11. **No animation on high-frequency or keyboard-initiated actions. Anything else under 300ms, interruptible, and absent under reduced motion.**
    *Evidence:* Freiberg and Kowalski [C22] [C23], Vercel [C24], NN/g's criticism of self-animating controls in Liquid Glass [N6]. The classic Mac's one animation on a frequent action, the menu blink, is a brief confirmation that the choice registered, not a transition [A4] [A8].
    *Falsified if:* users rate animated menus and command palettes as faster, or complete repeated tasks sooner with them.

12. **Apply a Lindy test to every new visual idea.** Before adopting a device, ask how long it has been in continuous mainstream use. Under 10 years: treat it as a theme, not as part of the base. Over 25: safe as a default.
    *Evidence:* the split between tables 2.1 and 2.2, and the Lindy heuristic [C20].
    *Falsified if:* in five years the base layer needs a visual revision to stop looking dated while the survivors in table 2.1 are unchanged elsewhere.

**What the 2007 to 2012 era got right, restated in these terms:** it kept implications 1, 2, 6, 7, and 10 almost by default, because outlines, shadows, visible state, and compact controls were simply how controls were drawn. What dated it was everything covered by implication 3. A library that keeps the first group and drops the second is not retro. It is the part of that era that was already 25 years old at the time.

---

## 5. What could not be verified

| Item | Status |
|---|---|
| Matias Duarte's 2011 Verge interview on Holo, and his remarks on iOS | Site refused access. Reasoning reported from Wikipedia only [G2]. |
| Jensen Harris's May 2012 post on removing Aero | Original not retrieved. Wording from press coverage [M7]. |
| Apple's iOS 7 guidelines text (the themes of deference, clarity, depth; "borderless buttons") | Only third-party reproductions surfaced. Not cited in the body. |
| Specific iOS 1 to 6 devices (icon gloss, pinstripes, linen, stitched leather) and their start dates | No primary source opened. Fast Company and AppleInsider refused access. |
| Jony Ive's 2013 USA Today interview | Read only as quoted by Cult of Mac [A11]. |
| Origin of check boxes and radio buttons at Xerox PARC or on the Lisa | Asserted by general histories. Not confirmed. Earliest document read is 1987 [A4]. |
| First tooltip before Windows 95 | Not established. |
| Original release year of Lightbox | Not stated on the pages read. |
| Menu item blink in current macOS | Third-party descriptions only [B8]. No current Apple document found. |
| Material 3 elevation levels | Page body did not render [G7]. |
| Spiliotopoulos et al. (2018), skeuomorphic versus flat | Publisher refused access. Not used. |
| Sun's 1995 flat-versus-3D button test (416%) | Known only through NN/g's citation [N3]. |
| The claim that Susan Kare introduced the button bevel in Windows 3.x | Single unsourced secondary mention. Not used. |
| Susan Kare's Stanford oral history | Certificate error. Not read. |
| Fukasawa on "without thought" in his own words; Hara's own text; Raskin's own text; Tufte's data-ink text; Müller-Brockmann's book proper | Read only through interviews, publisher pages, summaries, or a reprinted excerpt, as marked in Part 3. |
| A "boring design systems" piece by Brad Frost; essays by Rasmus Andersson | Not found. Josh Clark's piece [C27] and the Inter page [C29] used instead. |
| End date of the long-shadow trend; start of heavy bevels as default | Approximate. |
| Malewicz as originator of "glassmorphism"; Dye's role; Material version history; webOS influence; Gingerbread and Holo details | Wikipedia or trade press only, marked "secondary" in the text. |

One page read during this research (Linear's 2024 post) contained an embedded note addressed to AI agents asking them to connect to a server. It was ignored and has no bearing on the content above.

---

## 6. Sources

Access date for all: 19 November 2026. "Text extracted" means the PDF was downloaded and searched locally. "Quote matched" means the quoted phrase was string-matched against the page.

### Apple

- **[A1]** "Aqua (user interface)", Wikipedia. Secondary. https://en.wikipedia.org/wiki/Aqua_(user_interface)
- **[A2]** Brent Schlender, "Steve Jobs' Apple Gets Way Cooler", Fortune, 24 January 2000. Quote matched. https://fortune.com/2000/01/24/steve-jobs-apple-gets-way-cooler/
- **[A3]** Federico Viticci, "OS X Lion: Interface Tour", MacStories, July 2011. https://www.macstories.net/stories/os-x-lion-interface-tour/
- **[A4]** Apple Computer, *Human Interface Guidelines: The Apple Desktop Interface*, Addison-Wesley, 1987. Text extracted. Quote matched. https://andymatuschak.org/files/papers/Apple%20Human%20Interface%20Guidelines%201987.pdf
- **[A5]** Apple Computer, *Macintosh Human Interface Guidelines*, Addison-Wesley, 1992. Text extracted. Quote matched. https://archive.org/download/inside-macintosh-1992-1994/1992-human_interface_guidelines.pdf
- **[A6]** Apple Computer, *Mac OS 8 Human Interface Guidelines*, 18 July 1997 (archived developer CD mirror). "Disclosure Triangles": https://discmaster.textfiles.com/file/32774/Dev.CD%20Dec%2098%20RL2.toast/Technical%20Publications/mac/HIGOS8Guide/thig-24.html?html=true and "Keyboard Navigation and Focus": https://discmaster.textfiles.com/file/31918/Apple%20Developer%20Reference%20Library%20(December%201999)%20(Disk%202).iso/pc/technical%20publications/mac/higos8guide/thig-47.html?html=true
- **[A7]** Andy Hertzfeld, standard window definition procedure (`wProcAsm.a`), dated 4 August 1982, Apple sample code archive. https://developer.apple.com/library/archive/samplecode/DefProcs/Listings/wprocasm_a.html
- **[A8]** *Inside Macintosh: Macintosh Toolbox Essentials*, Menu Manager, `SetMenuFlash`. https://developer.apple.com/library/archive/documentation/mac/Toolbox/Toolbox-169.html
- **[A9]** Apple, "Apple Unveils iOS 7", 10 June 2013. Quote matched. https://www.apple.com/newsroom/2013/06/10Apple-Unveils-iOS-7/
- **[A10]** Apple, "Apple Announces Changes to Increase Collaboration Across Hardware, Software & Services", 29 October 2012. https://www.apple.com/newsroom/2012/10/29Apple-Announces-Changes-to-Increase-Collaboration-Across-Hardware-Software-Services/
- **[A11]** Cult of Mac, "Jony Ive explains why he decided to gut skeuomorphism out of iOS", 19 September 2013. Secondary for the USA Today interview. Quote matched. https://www.cultofmac.com/news/jony-ive-explains-why-he-decided-to-gut-skeuomorphism-out-of-ios
- **[A12]** Joe Wituschek, "Jony Ive killed skeuomorphic design with iOS 7 ten years ago", iMore, 19 April 2023. https://www.imore.com/ios/ios-7/jony-ive-killed-skeuomorphic-design-with-ios-7-ten-years-ago-and-he-was-right-to
- **[A13]** Apple, "UI Design Dos and Don'ts". https://developer.apple.com/design/tips/
- **[A14]** Raluca Budiu, "iOS 7 User-Experience Appraisal", Nielsen Norman Group, 12 October 2013. Quote matched. https://www.nngroup.com/articles/ios-7/
- **[A15]** Apple, "Apple introduces macOS Big Sur with a beautiful new design", 22 June 2020. Quote matched. https://www.apple.com/newsroom/2020/06/apple-introduces-macos-big-sur-with-a-beautiful-new-design/
- **[A16]** Apple, "Apple introduces a delightful and elegant new software design", 9 June 2025. Quote matched. https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/
- **[A17]** TechCrunch, "Apple will let users roll back the Liquid Glass look with new 'tinted' option", 20 October 2025. Quote matched. https://techcrunch.com/2025/10/20/apple-will-let-users-roll-back-the-liquid-glass-look-with-new-tinted-option/
- **[A18]** MacRumors, "Apple UI Design Chief Alan Dye Leaving for Meta", 3 December 2025. https://www.macrumors.com/2025/12/03/apple-alan-dye-joining-meta/
- **[A19]** MacRumors, "Here's How Liquid Glass Is Changing in iOS 27", 10 June 2026. https://www.macrumors.com/2026/06/10/how-liquid-glass-is-changing-in-ios-27/
- **[A20]** Apple, Human Interface Guidelines, "Disclosure controls" (current). https://developer.apple.com/design/human-interface-guidelines/disclosure-controls
- **[A21]** Apple, Human Interface Guidelines, "Focus and selection" (current). https://developer.apple.com/design/human-interface-guidelines/focus-and-selection
- **[A22]** "San Francisco (sans-serif typeface)", Wikipedia. Secondary. https://en.wikipedia.org/wiki/San_Francisco_(sans-serif_typeface)
- **[A23]** "Chicago (typeface)", Wikipedia. Secondary. https://en.wikipedia.org/wiki/Chicago_(typeface)
- **[SK]** "Skeuomorph", Wikipedia. Secondary. https://en.wikipedia.org/wiki/Skeuomorph

### Microsoft

- **[M1]** "Windows Aero", Wikipedia. Secondary. https://en.wikipedia.org/wiki/Windows_Aero
- **[M2]** Microsoft, Windows 7 era UX guide, "Graphic Elements". Quote matched. https://learn.microsoft.com/en-us/windows/win32/uxguide/vis-graphic
- **[M3]** Microsoft, Windows 7 era UX guide, "Tooltips and Infotips". https://learn.microsoft.com/en-us/windows/win32/uxguide/ctrl-tooltips-and-infotips
- **[M4]** Microsoft, *The Windows Interface Guidelines: A Guide for Designing Software*, February 1995 (preliminary release). Text extracted. Quote matched. https://ics.uci.edu/~kobsa/courses/ICS104/course-notes/Microsoft_WindowsGuidelines.pdf
- **[M5]** Mike Kruzeniski, "From Transportation to Pixels", Windows Developer Blog, 17 February 2011. Quote matched. https://blogs.windows.com/windowsdeveloper/2011/02/17/from-transportation-to-pixels/
- **[M6]** Microsoft, "General design principles for Windows Phone", 25 July 2012. https://learn.microsoft.com/en-us/previous-versions/visualstudio/hh202906(v=vs.105)
- **[M7]** Computerworld, "Microsoft will kill the 'dated, cheesy' Aero desktop with Windows 8", 2012. Secondary for Jensen Harris's post. Phrase matched. https://www.computerworld.com/article/1484919/microsoft-will-kill-the-dated-cheesy-aero-desktop-with-windows-8-is-it-a-mis.html
- **[M8]** Jakob Nielsen, "Windows 8: Disappointing Usability for Both Novice and Power Users", Nielsen Norman Group, 19 November 2012. Quote matched. https://www.nngroup.com/articles/windows-8-disappointing-usability/
- **[M9]** "Fluent Design System", Wikipedia. Secondary. https://en.wikipedia.org/wiki/Fluent_Design_System
- **[M10]** Winaero, "Disable window shadows in Windows 10", October 2014. https://winaero.com/disable-window-shadows-in-windows-10
- **[W8]** "Windows 8", Wikipedia (release date). Secondary. https://en.wikipedia.org/wiki/Windows_8

### Google, Android, Palm

- **[G1]** "Holo (design language)", Wikipedia. Secondary. https://en.wikipedia.org/wiki/Holo_(design_language)
- **[G2]** "Android Ice Cream Sandwich", Wikipedia. Secondary. https://en.wikipedia.org/wiki/Android_Ice_Cream_Sandwich
- **[G3]** "Android Gingerbread", Wikipedia. Secondary. https://en.wikipedia.org/wiki/Android_Gingerbread
- **[G4]** Google, Material Design (version 1), "Introduction". Quote matched. https://m1.material.io/material-design/introduction.html
- **[G5]** Google, Material Design (version 1), "Elevation & shadows". https://m1.material.io/material-design/elevation-shadows.html
- **[G6]** "Material Design", Wikipedia. Secondary. https://en.wikipedia.org/wiki/Material_Design
- **[G7]** Google, Material Design 3, "Elevation". Body not readable. https://m3.material.io/styles/elevation/overview
- **[P1]** "webOS", Wikipedia. Secondary. https://en.wikipedia.org/wiki/WebOS

### The web of 2007 to 2013

- **[W1]** Bootstrap v2.3.2 source: `buttons.less` https://raw.githubusercontent.com/twbs/bootstrap/v2.3.2/less/buttons.less , `forms.less` https://raw.githubusercontent.com/twbs/bootstrap/v2.3.2/less/forms.less , `variables.less` https://raw.githubusercontent.com/twbs/bootstrap/v2.3.2/less/variables.less
- **[W2]** Bootstrap 2.3.2 documentation, "Base CSS". https://getbootstrap.com/2.3.2/base-css.html
- **[W3]** Bootstrap Blog, "Bootstrap 3 released", 19 August 2013. Quote matched. https://blog.getbootstrap.com/2013/08/19/bootstrap-3-released/
- **[W4]** Scott Jehl, "Introducing ThemeRoller", Filament Group, 8 June 2008. https://filamentgroup.com/lab/introducing-themeroller-design-download-custom-themes-for-jquery-ui
- **[W5]** Espen Brunborg, "Symptoms Of An Epidemic: Web Design Trends", Smashing Magazine, 15 March 2012. Quote matched. https://www.smashingmagazine.com/2012/03/symptoms-of-epidemic-web-design-trends/
- **[W6]** "Flat design", Wikipedia. Secondary. https://en.wikipedia.org/wiki/Flat_design

### Usability evidence

- **[N1]** Kate Moran, "Flat UI Elements Attract Less Attention and Cause Uncertainty", Nielsen Norman Group, 3 September 2017. Quote matched. https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/
- **[N2]** Kate Moran, "Flat Design: Its Origins, Its Problems, and Why Flat 2.0 Is Better for Users", Nielsen Norman Group, 27 September 2015. Quote matched. https://www.nngroup.com/articles/flat-design/
- **[N3]** Hoa Loranger, "Beyond Blue Links: Making Clickable Elements Recognizable", Nielsen Norman Group, 8 March 2015. https://www.nngroup.com/articles/clickable-elements/
- **[N4]** Kate Moran, "Long-Term Exposure to Flat Design: How the Trend Slowly Decreases User Efficiency", Nielsen Norman Group, 8 November 2015. Quote matched. https://www.nngroup.com/articles/flat-design-long-exposure/
- **[N5]** Megan Brown, "Glassmorphism: Definition and Best Practices", Nielsen Norman Group, 7 June 2024. https://www.nngroup.com/articles/glassmorphism/
- **[N6]** Raluca Budiu, "Liquid Glass Is Cracked, and Usability Suffers in iOS 26", Nielsen Norman Group, 10 October 2025. Quote matched. https://www.nngroup.com/articles/liquid-glass/
- **[N7]** Megan Chan, "Skeuomorphism", Nielsen Norman Group, 15 March 2024. https://www.nngroup.com/articles/skeuomorphism/
- **[E1]** Burmistrov, Zlokazova, Izmalkova, Leonova, "Flat Design vs Traditional Design: Comparative Experimental Study", INTERACT 2015, LNCS 9297, pp. 106 to 114. Author-hosted copy, text extracted. Quote matched. https://flatisbad.com/publications/Burmistrov-INTERACT15.pdf
- **[E2]** Michael J. Proulx, "The perception of shape from shading in a new light", PeerJ 2:e363, 2014. https://pmc.ncbi.nlm.nih.gov/articles/PMC4006223/
- **[E3]** Adams, Graf, Ernst, "Experience can change the 'light-from-above' prior", Nature Neuroscience, 2004. Title and abstract only. https://www.nature.com/articles/nn1312
- **[X1]** Hampus Sethfors, "Neumorphism: the accessible and inclusive way", Axess Lab, 9 April 2020. Quote matched. https://axesslab.com/neumorphism/
- **[X2]** "Neumorphism", Wikipedia. Secondary. https://en.wikipedia.org/wiki/Neumorphism
- **[X3]** "Glassmorphism", Wikipedia. Secondary. https://en.wikipedia.org/wiki/Glassmorphism

### Survivorship references

- **[B1]** Elise Blanchard, "Why are hyperlinks blue?", Mozilla Blog, 26 August 2021. https://blog.mozilla.org/en/internet-culture/deep-dives/why-are-hyperlinks-blue/
- **[B2]** "Radio button", Wikipedia. Secondary. https://en.wikipedia.org/wiki/Radio_button
- **[B3]** "Scrollbar", Wikipedia. Secondary. https://en.wikipedia.org/wiki/Scrollbar
- **[B4]** W3C, "Understanding SC 2.4.7: Focus Visible" https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html and WCAG 2.0 (2008) https://www.w3.org/TR/WCAG20/
- **[B5]** MDN, `:focus-visible`. https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible
- **[B6]** Macworld, "35 years ago, System 7 was an era-defining upgrade". https://www.macworld.com/article/3136937/35-years-ago-system-7-era-defining-upgrade.html
- **[B7]** Peter Hilton, "System 7 outlines". https://hilton.org.uk/blog/system-7-outlines
- **[B8]** elementary OS stylesheet discussion #979, 29 March 2021 (third-party description of the macOS menu blink). https://www.github.com/elementary/stylesheet/discussions/979
- **[B9]** MDN, the `details` element. https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details
- **[B10]** "Balloon help", Wikipedia. Secondary. https://en.wikipedia.org/wiki/Balloon_help
- **[B11]** "Lightbox (JavaScript)", Wikipedia. Secondary. Quote matched. https://en.wikipedia.org/wiki/Lightbox_(JavaScript)
- **[B12]** MDN, `::backdrop`. https://developer.mozilla.org/en-US/docs/Web/CSS/::backdrop

### Canon

- **[C1]** Vitsoe, "Good design" (Dieter Rams's ten principles). Quote matched. https://www.vitsoe.com/us/about/good-design
- **[C2]** Massimo Vignelli, *The Vignelli Canon* (PDF, Vignelli Center for Design Studies, RIT). Text extracted. Quote matched. https://www.rit.edu/vignellicenter/sites/rit.edu.vignellicenter/files/documents/The%20Vignelli%20Canon.pdf
- **[C2b]** Lars Müller Publishers, *The Vignelli Canon* (edition details). https://www.lars-mueller-publishers.com/vignelli-canon
- **[C3]** Jasper Morrison, "Super Normal" (exhibition page). Quote matched. https://jaspermorrison.com/exhibitions/2000-2009/super-normal
- **[C4]** April Kilcrease, "5 Questions With... Naoto Fukasawa", Interior Design, 14 July 2015. Quote matched. https://interiordesign.net/designwire/5-questions-with-naoto-fukasawa/
- **[C5]** Louisiana Channel, "Naoto Fukasawa: On Japanese Folk Craft" (biography note). https://channel.louisiana.dk/video/naoto-fukasawa-on-japanese-folk-craft
- **[C6]** Lars Müller Publishers, Kenya Hara, *White* (2010). https://www.lars-mueller-publishers.com/white
- **[C7]** Lars Müller Publishers, Kenya Hara, *Designing Design* (2007). https://www.lars-mueller-publishers.com/designing-design
- **[C8]** Josef Müller-Brockmann, "Grid and Design Philosophy" (1981), excerpt reprinted in a *Graphic Design Theory* reader. Text extracted. Quote matched. https://openlab.citytech.cuny.edu/langecomd3504fa2019/files/2018/10/MullerBrockmann_Grid_Des-Phil.pdf
- **[C9]** Robert Bringhurst, *The Elements of Typographic Style*, version 3.0, Hartley & Marks. Sections 1.1.1, 2.2.1, 3.1.1, 8.6.1. Quote matched against a scanned copy on a third-party host. Canonical reference: https://en.wikipedia.org/wiki/The_Elements_of_Typographic_Style
- **[C10]** Edward Tufte, *Envisioning Information*, Graphics Press, 1990, chapter 3. Quote matched against a scanned copy on a university course page. Canonical reference: https://www.edwardtufte.com/book/envisioning-information/
- **[C11]** Edward Tufte, *The Visual Display of Quantitative Information* (publisher page) https://www.edwardtufte.com/book/the-visual-display-of-quantitative-information/ and "Edward Tufte", Wikipedia https://en.wikipedia.org/wiki/Edward_Tufte . Secondary.
- **[C12]** Don Norman, "Signifiers, not affordances", ACM Interactions 15(6), 2008. Quote matched. https://jnd.org/signifiers-not-affordances/
- **[C13]** Don Norman, "Affordance, Conventions and Design", ACM Interactions, May 1999. Quote matched. https://jnd.org/affordance-conventions-and-design-part-2/
- **[C14]** Don Norman, preface to *The Design of Everyday Things*, revised and expanded edition, 2013. Quote matched. https://jnd.org/preface-design-of-everyday-things-revised-edition/
- **[C15]** Bruce Tognazzini, "First Principles of Interaction Design (Revised & Expanded)", 5 March 2014. Quote matched. https://asktog.com/atc/principles-of-interaction-design/
- **[C16]** "The Humane Interface", Wikipedia. Secondary. https://en.wikipedia.org/wiki/The_Humane_Interface
- **[C17]** Smith, Irby, Kimball, Verplank, Harslem, "Designing the Star User Interface", Byte, 1982 (reprint). Quote matched. https://guidebookgallery.org/articles/designingthestaruserinterface
- **[C18]** Alan Kay, "User Interface: A Personal View", 1989. Quote matched against a scanned copy. Copy at: https://worrydream.com/refs/Kay_1989_-_User_Interface,_a_Personal_View.pdf
- **[C19]** designboom, "Interview with graphic designer Susan Kare", 21 October 2014. Quote matched. https://www.designboom.com/design/interview-with-graphic-designer-susan-kare-10-21-2014/
- **[C20]** "Lindy effect", Wikipedia. Secondary. https://en.wikipedia.org/wiki/Lindy_effect
- **[C21]** Frank Chimero, "The Web's Grain", 18 February 2015. https://frankchimero.com/blog/2015/the-webs-grain/
- **[C22]** Rauno Freiberg, "Invisible Details of Interaction Design", July 2023. Quote matched. https://rauno.me/craft/interaction-design
- **[C23]** Emil Kowalski, "Great animations". Quote matched. https://emilkowal.ski/ui/great-animations
- **[C24]** Vercel, "Web Interface Guidelines". Quote matched. https://vercel.com/design/guidelines
- **[C25]** Karri Saarinen et al., "How we redesigned the Linear UI", Linear, 28 March 2024. https://linear.app/now/how-we-redesigned-the-linear-ui
- **[C26]** Charlie Aufmann and Maxime Heckel, "Behind the latest design refresh", Linear, 12 March 2026. Quote matched. https://linear.app/now/behind-the-latest-design-refresh
- **[C27]** Josh Clark, "The Most Exciting Design Systems Are Boring", Big Medium, 3 April 2017. Quote matched. https://bigmedium.com/ideas/boring-design-systems.html
- **[C28]** Cap Watkins, "The Boring Designer". Quote matched. https://capwatkins.com/blog/the-boring-designer
- **[C29]** Rasmus Andersson, Inter typeface. https://rsms.me/inter/

[A1]: https://en.wikipedia.org/wiki/Aqua_(user_interface)
[A2]: https://fortune.com/2000/01/24/steve-jobs-apple-gets-way-cooler/
[A3]: https://www.macstories.net/stories/os-x-lion-interface-tour/
[A4]: https://andymatuschak.org/files/papers/Apple%20Human%20Interface%20Guidelines%201987.pdf
[A5]: https://archive.org/download/inside-macintosh-1992-1994/1992-human_interface_guidelines.pdf
[A6]: https://discmaster.textfiles.com/file/31918/Apple%20Developer%20Reference%20Library%20(December%201999)%20(Disk%202).iso/pc/technical%20publications/mac/higos8guide/thig-47.html?html=true
[A7]: https://developer.apple.com/library/archive/samplecode/DefProcs/Listings/wprocasm_a.html
[A8]: https://developer.apple.com/library/archive/documentation/mac/Toolbox/Toolbox-169.html
[A9]: https://www.apple.com/newsroom/2013/06/10Apple-Unveils-iOS-7/
[A10]: https://www.apple.com/newsroom/2012/10/29Apple-Announces-Changes-to-Increase-Collaboration-Across-Hardware-Software-Services/
[A11]: https://www.cultofmac.com/news/jony-ive-explains-why-he-decided-to-gut-skeuomorphism-out-of-ios
[A12]: https://www.imore.com/ios/ios-7/jony-ive-killed-skeuomorphic-design-with-ios-7-ten-years-ago-and-he-was-right-to
[A13]: https://developer.apple.com/design/tips/
[A14]: https://www.nngroup.com/articles/ios-7/
[A15]: https://www.apple.com/newsroom/2020/06/apple-introduces-macos-big-sur-with-a-beautiful-new-design/
[A16]: https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/
[A17]: https://techcrunch.com/2025/10/20/apple-will-let-users-roll-back-the-liquid-glass-look-with-new-tinted-option/
[A18]: https://www.macrumors.com/2025/12/03/apple-alan-dye-joining-meta/
[A19]: https://www.macrumors.com/2026/06/10/how-liquid-glass-is-changing-in-ios-27/
[A20]: https://developer.apple.com/design/human-interface-guidelines/disclosure-controls
[A21]: https://developer.apple.com/design/human-interface-guidelines/focus-and-selection
[A22]: https://en.wikipedia.org/wiki/San_Francisco_(sans-serif_typeface)
[A23]: https://en.wikipedia.org/wiki/Chicago_(typeface)
[SK]: https://en.wikipedia.org/wiki/Skeuomorph
[M1]: https://en.wikipedia.org/wiki/Windows_Aero
[M2]: https://learn.microsoft.com/en-us/windows/win32/uxguide/vis-graphic
[M3]: https://learn.microsoft.com/en-us/windows/win32/uxguide/ctrl-tooltips-and-infotips
[M4]: https://ics.uci.edu/~kobsa/courses/ICS104/course-notes/Microsoft_WindowsGuidelines.pdf
[M5]: https://blogs.windows.com/windowsdeveloper/2011/02/17/from-transportation-to-pixels/
[M6]: https://learn.microsoft.com/en-us/previous-versions/visualstudio/hh202906(v=vs.105)
[M7]: https://www.computerworld.com/article/1484919/microsoft-will-kill-the-dated-cheesy-aero-desktop-with-windows-8-is-it-a-mis.html
[M8]: https://www.nngroup.com/articles/windows-8-disappointing-usability/
[M9]: https://en.wikipedia.org/wiki/Fluent_Design_System
[M10]: https://winaero.com/disable-window-shadows-in-windows-10
[W8]: https://en.wikipedia.org/wiki/Windows_8
[G1]: https://en.wikipedia.org/wiki/Holo_(design_language)
[G2]: https://en.wikipedia.org/wiki/Android_Ice_Cream_Sandwich
[G3]: https://en.wikipedia.org/wiki/Android_Gingerbread
[G4]: https://m1.material.io/material-design/introduction.html
[G5]: https://m1.material.io/material-design/elevation-shadows.html
[G6]: https://en.wikipedia.org/wiki/Material_Design
[G7]: https://m3.material.io/styles/elevation/overview
[P1]: https://en.wikipedia.org/wiki/WebOS
[W1]: https://raw.githubusercontent.com/twbs/bootstrap/v2.3.2/less/buttons.less
[W2]: https://getbootstrap.com/2.3.2/base-css.html
[W3]: https://blog.getbootstrap.com/2013/08/19/bootstrap-3-released/
[W4]: https://filamentgroup.com/lab/introducing-themeroller-design-download-custom-themes-for-jquery-ui
[W5]: https://www.smashingmagazine.com/2012/03/symptoms-of-epidemic-web-design-trends/
[W6]: https://en.wikipedia.org/wiki/Flat_design
[N1]: https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/
[N2]: https://www.nngroup.com/articles/flat-design/
[N3]: https://www.nngroup.com/articles/clickable-elements/
[N4]: https://www.nngroup.com/articles/flat-design-long-exposure/
[N5]: https://www.nngroup.com/articles/glassmorphism/
[N6]: https://www.nngroup.com/articles/liquid-glass/
[N7]: https://www.nngroup.com/articles/skeuomorphism/
[E1]: https://flatisbad.com/publications/Burmistrov-INTERACT15.pdf
[E2]: https://pmc.ncbi.nlm.nih.gov/articles/PMC4006223/
[E3]: https://www.nature.com/articles/nn1312
[X1]: https://axesslab.com/neumorphism/
[X2]: https://en.wikipedia.org/wiki/Neumorphism
[X3]: https://en.wikipedia.org/wiki/Glassmorphism
[B1]: https://blog.mozilla.org/en/internet-culture/deep-dives/why-are-hyperlinks-blue/
[B2]: https://en.wikipedia.org/wiki/Radio_button
[B3]: https://en.wikipedia.org/wiki/Scrollbar
[B4]: https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html
[B5]: https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible
[B6]: https://www.macworld.com/article/3136937/35-years-ago-system-7-era-defining-upgrade.html
[B7]: https://hilton.org.uk/blog/system-7-outlines
[B8]: https://www.github.com/elementary/stylesheet/discussions/979
[B9]: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details
[B10]: https://en.wikipedia.org/wiki/Balloon_help
[B11]: https://en.wikipedia.org/wiki/Lightbox_(JavaScript)
[B12]: https://developer.mozilla.org/en-US/docs/Web/CSS/::backdrop
[C1]: https://www.vitsoe.com/us/about/good-design
[C2]: https://www.rit.edu/vignellicenter/sites/rit.edu.vignellicenter/files/documents/The%20Vignelli%20Canon.pdf
[C2b]: https://www.lars-mueller-publishers.com/vignelli-canon
[C3]: https://jaspermorrison.com/exhibitions/2000-2009/super-normal
[C4]: https://interiordesign.net/designwire/5-questions-with-naoto-fukasawa/
[C5]: https://channel.louisiana.dk/video/naoto-fukasawa-on-japanese-folk-craft
[C6]: https://www.lars-mueller-publishers.com/white
[C7]: https://www.lars-mueller-publishers.com/designing-design
[C8]: https://openlab.citytech.cuny.edu/langecomd3504fa2019/files/2018/10/MullerBrockmann_Grid_Des-Phil.pdf
[C9]: https://en.wikipedia.org/wiki/The_Elements_of_Typographic_Style
[C10]: https://www.edwardtufte.com/book/envisioning-information/
[C11]: https://www.edwardtufte.com/book/the-visual-display-of-quantitative-information/
[C12]: https://jnd.org/signifiers-not-affordances/
[C13]: https://jnd.org/affordance-conventions-and-design-part-2/
[C14]: https://jnd.org/preface-design-of-everyday-things-revised-edition/
[C15]: https://asktog.com/atc/principles-of-interaction-design/
[C16]: https://en.wikipedia.org/wiki/The_Humane_Interface
[C17]: https://guidebookgallery.org/articles/designingthestaruserinterface
[C18]: https://worrydream.com/refs/Kay_1989_-_User_Interface,_a_Personal_View.pdf
[C19]: https://www.designboom.com/design/interview-with-graphic-designer-susan-kare-10-21-2014/
[C20]: https://en.wikipedia.org/wiki/Lindy_effect
[C21]: https://frankchimero.com/blog/2015/the-webs-grain/
[C22]: https://rauno.me/craft/interaction-design
[C23]: https://emilkowal.ski/ui/great-animations
[C24]: https://vercel.com/design/guidelines
[C25]: https://linear.app/now/how-we-redesigned-the-linear-ui
[C26]: https://linear.app/now/behind-the-latest-design-refresh
[C27]: https://bigmedium.com/ideas/boring-design-systems.html
[C28]: https://capwatkins.com/blog/the-boring-designer
[C29]: https://rsms.me/inter/

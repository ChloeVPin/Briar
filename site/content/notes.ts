/** What a component's page says about it. None of this is sent to the browser on other pages. */
export interface Notes {
  /** What Briar decides for you, beyond what Base UI does. */
  notes: string[];
  /** Briar-only additions to the Base UI surface, if any. */
  additions?: string[];
  /** What internal motion does here, if it does anything. */
  motion?: string;
}

/** Keyed by slug. */
export const notes: Record<string, Notes> = {
  accordion: {
    notes: [
      'Flush with the page: hairlines between the items and nothing else.',
      'The chevron leads and turns a quarter, as the platform’s own `<details>` does. It turns inside a fixed box, so the heading never moves.',
      'A panel opens and closes over 150 ms. Under reduced motion it is simply open or shut.',
      'Nothing changes on hover. Only opening or closing a panel moves what is below it.',
    ],
    additions: ['`Accordion.Trigger` adds the chevron. Hide `.briar-disclosure-chevron` to remove it.'],
  },
  'alert-dialog': {
    notes: [
      'Looks and moves exactly like a dialog. The difference is behavioural: it cannot be dismissed by clicking outside.',
      'Put the safe choice first. Base UI gives it focus.',
    ],
  },
  autocomplete: {
    notes: [
      'The group is the well. The input inside it gives up its own edge, so there is one field with one focus ring.',
      'The list is complete in the frame it opens and fades over 100 ms when it leaves, like a menu.',
      'It is at least as wide as its field and hangs 4px below it.',
    ],
    additions: ['`Autocomplete.Clear` and `Autocomplete.Trigger` draw a cross and a chevron unless you pass children.'],
    motion: 'The highlight slides between suggestions.',
  },
  avatar: {
    notes: [
      '28px tall, so it lines up with the controls beside it.',
      'A hairline is drawn over the picture, so a pale photo still has an edge.',
    ],
  },
  button: {
    notes: [
      'Pressing sinks it one pixel in the same frame as the pointer. Only the way back up is eased, over 120 ms.',
      'Hover makes the edge one step stronger. Nothing moves and nothing changes size.',
      'Disabled, it loses its face and lies flush with the page. The label stays at 4.5:1.',
      'Base UI keeps `Button` for buttons, and announces a link in it as one. For a link that looks like a button, put the classes on the link: `briar-control briar-raised briar-button`.',
    ],
    additions: [
      '`variant`: `default`, `primary`, `danger` or `ghost`. Sets `data-variant`.',
      '`size`: `sm` (24px), `md` (28px) or `lg` (32px). Sets `data-size`.',
      '`data-icon-only` makes it a square for a single icon.',
    ],
  },
  checkbox: {
    notes: [
      'Unchecked it is a recessed well. Checked, the well is filled with the accent and becomes a raised face.',
      'It sits on the first line of its label, however far the label wraps.',
      'The box is 16px. Its hit area is 24px, and 44px under a coarse pointer, without moving anything.',
      '`Checkbox.Indicator` draws a check, or a dash when indeterminate. Pass children to use your own glyph.',
    ],
  },
  'checkbox-group': {
    notes: [
      'Stacks its checkboxes 8px apart, each on the first line of its own label.',
      'A parent checkbox shows a dash while only some of its children are on.',
    ],
  },
  collapsible: {
    notes: [
      'The same disclosure as an accordion item: a leading chevron that turns, and 150 ms of height.',
      'The panel’s text starts under the label, not under the chevron.',
    ],
    additions: ['`Collapsible.Trigger` adds the chevron. Hide `.briar-disclosure-chevron` to remove it.'],
  },
  combobox: {
    notes: [
      'One well holds the input, the clear button and the opener. The two buttons are 24px squares whose corners nest inside the well’s.',
      'Chosen values are marked in a leading column, as in a select.',
      'With `multiple`, chips share the well with the input and wrap. The field grows by whole rows.',
    ],
    additions: ['`Combobox.Trigger`, `Combobox.Clear`, `Combobox.ChipRemove` and `Combobox.ItemIndicator` draw their own glyphs unless you pass children.'],
    motion: 'The highlight slides between options.',
  },
  'context-menu': {
    notes: [
      'The same surface, rows and timing as a menu: there in one frame, gone in 100 ms.',
      'Base UI places it at the pointer and Briar leaves that alone. Submenus line up their first row with the row that opened them.',
      'The trigger takes no focus by itself. Give it `tabIndex={0}`, and the menu key opens it as well.',
    ],
    motion: 'The highlight slides between rows, as in a menu.',
  },
  dialog: {
    notes: [
      'It rises eight pixels, grows from 98% and fades in, over 200 ms. It leaves in 140 ms without moving.',
      'The page behind is dimmed, on its own slower clock. It is never blurred.',
      '`Dialog.Trigger` and `Dialog.Close` are raised buttons unless you pass `render`.',
    ],
  },
  drawer: {
    notes: [
      'While it is dragged it has no transition at all: it is where the finger is, every frame.',
      'It arrives in 350 ms on a curve that starts fast. It leaves in 250 ms, sooner after a hard flick.',
      'The backdrop clears in step with the drag.',
      'From the bottom by default, with a grabber. `swipeDirection` moves it to any edge and the corners follow.',
      'Under reduced motion it fades instead of travelling.',
    ],
  },
  field: {
    notes: [
      'An invalid control changes the colour of its edge. It does not change posture or size.',
      'The error goes under the description, so the field grows by a line.',
    ],
  },
  fieldset: {
    notes: [
      'No box. The legend and 12px between fields do the grouping.',
    ],
  },
  form: {
    notes: [
      'Stacks its fields 16px apart.',
      'Errors take the colour of the field’s edge.',
    ],
  },
  input: {
    notes: [
      'Its edge reaches 3:1 against the page on its own, because the edge is what identifies a field.',
      'The focus ring sits on the edge, two pixels wide, and never changes the size of the field.',
      'Under a coarse pointer the text is 16px, so iOS does not zoom the page on focus.',
    ],
  },
  menu: {
    notes: [
      'Opens complete, with no entrance. Leaves with a 100 ms fade. Closed from the keyboard, it skips the fade too.',
      'The trigger stays pressed for as long as its menu is open.',
      'Its leading edge meets the trigger’s, 4px away, and item text starts on the same vertical line as the trigger’s text.',
      'The highlight follows the pointer with no transition.',
      'A submenu overlaps its parent and shifts so its first row is level with the row that opened it.',
      'If any row can be checked, every row reserves the mark column, so text stays aligned.',
    ],
    additions: [
      '`Menu.Positioner` defaults to `align="start"` and `sideOffset={4}`.',
      '`Menu.SubmenuTrigger` appends a chevron. Hide `.briar-submenu-chevron` to remove it.',
    ],
    motion: 'The highlight slides from the row you left to the row you are on.',
  },
  menubar: {
    notes: [
      'Titles are quiet: no face until hovered or open.',
      'Titles do not sink when pressed. The pointer runs along a menubar, and titles dipping in turn would read as text shifting.',
      'Each menu hangs from its title’s leading corner, 4px below.',
    ],
    motion: 'Inside each menu, the highlight slides between rows.',
  },
  meter: {
    notes: [
      'The same recessed track as a slider, with no thumb.',
      'A meter is a reading, so it shows its value at once. It does not animate.',
      'The value is set in tabular figures, so it does not jitter as it changes.',
    ],
  },
  'navigation-menu': {
    notes: [
      'One popup serves every title. By default it is where it needs to be, at the size it needs, in the frame it is asked for.',
      'Titles are quiet and do not sink, as in a menubar.',
      'A link inside the popup is a row. A link in the bar itself is a title.',
    ],
    additions: ['`NavigationMenu.Icon` draws a chevron unless you pass children.'],
    motion: 'The popup moves to the title you point at, and its size follows, in 150 ms.',
  },
  'number-field': {
    notes: [
      'Three joined segments: step down, the value, step up. Each is a full 28px target.',
      'The value is centred in tabular figures, so digits do not move as it changes.',
      'Joined segments share edges and do not sink.',
    ],
    additions: ['`NumberField.Decrement` and `NumberField.Increment` draw a minus and a plus unless you pass children.'],
  },
  'otp-field': {
    notes: [
      'Each box is a 28px square.',
      'Figures are tabular and centred.',
      'Under a coarse pointer the text is 16px, so iOS does not zoom the page.',
    ],
  },
  popover: {
    notes: [
      'It grows from its anchor, starting at 97% size, over 150 ms. It leaves with a 100 ms fade.',
      '`Popover.Positioner` defaults `sideOffset` to 4.',
    ],
  },
  'preview-card': {
    notes: [
      'It interrupts occasionally, so it may arrive: from its link, at 97%, over 150 ms. It leaves in 100 ms, in place.',
      'It stands 6px off its link, like a tooltip.',
      'A finger cannot hover, so a tap follows the link and the card never shows. Put nothing in it that is not where the link leads.',
    ],
  },
  progress: {
    notes: [
      'Progress arrives in steps. A 200 ms linear move joins them.',
      'When the length is unknown a segment crosses the track. Under reduced motion the bar fills the track and breathes instead.',
    ],
  },
  radio: {
    notes: [
      'The same well as a checkbox, round. The dot is the glyph it has had since 1987.',
      '`RadioGroup` from `@briar-ui/react/radio-group` stacks its radios 8px apart.',
    ],
  },
  'scroll-area': {
    notes: [
      'The bar lies over the content and takes no room, so nothing reflows when it shows.',
      'It is there the moment you scroll or point. It fades 400 ms after the pointer leaves, or about a second after scrolling stops.',
      'The thumb does not grow on hover.',
    ],
  },
  select: {
    notes: [
      'The list opens with the current value directly over the trigger’s text, as Base UI positions it. The pointer is already on it.',
      'It has no entrance. It is complete in the frame it opens and fades over 100 ms when it leaves.',
      'Marks sit in a leading column reserved on every row, so a check appearing never moves text.',
      '`Select.Icon` shows two chevrons and `Select.ItemIndicator` a check. Pass children to replace either.',
      '`Select.Positioner` defaults `sideOffset` to 4 for the cases where the list cannot open over the trigger.',
    ],
    motion: 'The highlight slides between options.',
  },
  separator: {
    notes: [
      'One pixel, black at 10%, or white at 10% in the dark scheme. Prefer space to a line where space will do.',
    ],
  },
  slider: {
    notes: [
      'The thumb follows the pointer every frame. Nothing being dragged has a transition on it.',
      'The control is 28px tall, so a slider lines up with the buttons beside it.',
    ],
  },
  switch: {
    notes: [
      'A recessed track with a raised thumb. The thumb slides 12px in 160 ms.',
      'On is shown by the accent and by position, never by colour alone.',
    ],
  },
  tabs: {
    notes: [
      'The active tab is marked by an indicator and by colour. Its weight never changes, so no tab ever moves.',
    ],
    motion: 'The indicator slides to the tab you chose.',
  },
  toast: {
    notes: [
      'Toasts stand in a column, each one whole. They do not collapse into a stack that opens on hover, because that moves things under the pointer.',
      'A toast rises into place over 300 ms and the others move up to make room.',
      'It fades where it stands in 150 ms, or carries on the way it was flicked.',
      'A toast being dragged has no transition.',
    ],
    additions: ['`Toast.Close` is a quiet 24px square with a cross unless you pass children.'],
  },
  toggle: {
    notes: [
      'On is the pressed posture, kept. There is no separate “selected” style to learn.',
      'Takes `data-variant="ghost"` and `data-size`, like a button.',
    ],
  },
  'toggle-group': {
    notes: [
      'Segments are joined and overlap by one pixel, so no edge is ever doubled.',
      'Inside a group nothing travels on press. A joined segment cannot sink without tearing the row.',
    ],
  },
  toolbar: {
    notes: [
      'Buttons are quiet by default. The strip’s corner is their corner plus the 4px around them.',
      'Separators are hairlines that follow the toolbar’s orientation.',
    ],
    additions: ['`Toolbar.Button` defaults to `data-variant="ghost"`. Pass another variant to change it.'],
  },
  tooltip: {
    notes: [
      'The same surface as a menu or a dialog, with a hairline and a shadow.',
      'Waits 600 ms before the first one, as Base UI does. A neighbour reached soon after appears at once, with no fade.',
      'Shown by keyboard focus, it appears immediately.',
      'A finger cannot hover, so on a touch screen it never shows. Name an icon’s button with `aria-label`, and put nothing in a tooltip that is said nowhere else.',
    ],
  },
};

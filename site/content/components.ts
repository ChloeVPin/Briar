export interface ComponentDoc {
  slug: string;
  name: string;
  /** The Base UI entry point this mirrors. */
  base: string;
  /** One sentence: what it is. */
  summary: string;
  /** Which posture its main part takes. Shown in indexes. */
  posture: 'Raised' | 'Recessed' | 'Floating' | 'Flush';
  /** What Briar decides for you, beyond what Base UI does. */
  notes: string[];
  /** Briar-only additions to the Base UI surface, if any. */
  additions?: string[];
}

export const components: ComponentDoc[] = [
  {
    slug: 'button',
    name: 'Button',
    base: 'button',
    summary: 'A raised control that performs an action.',
    posture: 'Raised',
    notes: [
      'Pressing sinks it one pixel in the same frame as the pointer. Only the way back up is eased, over 120 ms.',
      'Hover darkens the edge one step. Nothing moves and nothing changes size.',
      'Disabled, it loses its face and lies flush with the page. The label stays at 4.5:1.',
      'Rendered as a link with `render`, it keeps its posture. Pass `nativeButton={false}` as Base UI asks.',
    ],
    additions: [
      '`variant`: `default`, `primary`, `danger` or `ghost`. Sets `data-variant`.',
      '`size`: `sm` (24px), `md` (28px) or `lg` (32px). Sets `data-size`.',
      '`data-icon-only` makes it a square for a single icon.',
    ],
  },
  {
    slug: 'input',
    name: 'Input',
    base: 'input',
    summary: 'A recessed well for a line of text.',
    posture: 'Recessed',
    notes: [
      'Its edge reaches 3:1 against the page on its own, because the edge is what identifies a field.',
      'The focus ring sits on the edge, two pixels wide, and never changes the size of the field.',
      'Under a coarse pointer the text is 16px, so iOS does not zoom the page on focus.',
    ],
  },
  {
    slug: 'field',
    name: 'Field',
    base: 'field',
    summary: 'A label, a control, a description and an error, wired together.',
    posture: 'Recessed',
    notes: [
      'An invalid control changes the colour of its edge. It does not change posture or size.',
      'The error takes the place the description had, so the form does not jump when it appears.',
    ],
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    base: 'checkbox',
    summary: 'A well that fills when it is on.',
    posture: 'Recessed',
    notes: [
      'Unchecked it is a recessed well. Checked, the well is filled with the accent and becomes a raised face.',
      'It sits on the first line of its label, however far the label wraps.',
      'The box is 16px. Its hit area is 24px, and 44px under a coarse pointer, without moving anything.',
      '`Checkbox.Indicator` draws a check, or a dash when indeterminate. Pass children to use your own glyph.',
    ],
  },
  {
    slug: 'radio',
    name: 'Radio',
    base: 'radio',
    summary: 'One choice out of several.',
    posture: 'Recessed',
    notes: [
      'The same well as a checkbox, round. The dot is the glyph it has had since 1987.',
      '`RadioGroup` from `@briar-ui/react/radio-group` stacks its radios 8px apart.',
    ],
  },
  {
    slug: 'switch',
    name: 'Switch',
    base: 'switch',
    summary: 'A setting that takes effect at once.',
    posture: 'Recessed',
    notes: [
      'A recessed track with a raised thumb. The thumb slides 12px in 160 ms.',
      'On is shown by the accent and by position, never by colour alone.',
    ],
  },
  {
    slug: 'slider',
    name: 'Slider',
    base: 'slider',
    summary: 'A value picked from a range.',
    posture: 'Recessed',
    notes: [
      'The thumb follows the pointer every frame. Nothing being dragged has a transition on it.',
      'The control fills the 28px band, so a slider lines up with the buttons beside it.',
    ],
  },
  {
    slug: 'toggle',
    name: 'Toggle',
    base: 'toggle',
    summary: 'A button that stays down.',
    posture: 'Raised',
    notes: [
      'On is the pressed posture, kept. There is no separate "selected" style to learn.',
      'Takes `data-variant="ghost"` and `data-size`, like a button.',
    ],
  },
  {
    slug: 'toggle-group',
    name: 'Toggle Group',
    base: 'toggle-group',
    summary: 'Toggles that share edges.',
    posture: 'Raised',
    notes: [
      'Segments are joined and overlap by one pixel, so no edge is ever doubled.',
      'Inside a group nothing travels on press. A joined segment cannot sink without tearing the row.',
    ],
  },
  {
    slug: 'select',
    name: 'Select',
    base: 'select',
    summary: 'One value from a list that opens over itself.',
    posture: 'Raised',
    notes: [
      'The list opens with the current value directly over the trigger’s text, as Base UI positions it. The pointer is already on it.',
      'It has no entrance. It is complete in the frame it opens and fades over 100 ms when it leaves.',
      'Marks sit in a leading column reserved on every row, so a check appearing never moves text.',
      '`Select.Icon` shows two chevrons and `Select.ItemIndicator` a check. Pass children to replace either.',
      '`Select.Positioner` defaults `sideOffset` to 4 for the cases where the list cannot open over the trigger.',
    ],
  },
  {
    slug: 'menu',
    name: 'Menu',
    base: 'menu',
    summary: 'A list of actions that hangs from a trigger.',
    posture: 'Floating',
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
  },
  {
    slug: 'dialog',
    name: 'Dialog',
    base: 'dialog',
    summary: 'A surface that interrupts the page.',
    posture: 'Floating',
    notes: [
      'It rises eight pixels and fades in over 200 ms. It leaves in 140 ms without moving.',
      'The page behind is dimmed, on its own slower clock. It is never blurred.',
      '`Dialog.Trigger` and `Dialog.Close` are raised buttons unless you pass `render`.',
    ],
  },
  {
    slug: 'alert-dialog',
    name: 'Alert Dialog',
    base: 'alert-dialog',
    summary: 'A dialog that needs an answer.',
    posture: 'Floating',
    notes: [
      'Looks and moves exactly like a dialog. The difference is behavioural: it cannot be dismissed by clicking outside.',
      'Put the safe choice first. Base UI gives it focus.',
    ],
  },
  {
    slug: 'popover',
    name: 'Popover',
    base: 'popover',
    summary: 'A small surface anchored to its trigger.',
    posture: 'Floating',
    notes: [
      'The one surface that grows from its anchor: from 97% size, over 150 ms. It leaves with a 100 ms fade.',
      '`Popover.Positioner` defaults `sideOffset` to 4.',
    ],
  },
  {
    slug: 'tooltip',
    name: 'Tooltip',
    base: 'tooltip',
    summary: 'A name for a control, shown on hover or focus.',
    posture: 'Floating',
    notes: [
      'The same material as every other floating surface: light, with a hairline and a shadow.',
      'Waits 600 ms before the first one, as Base UI does. A neighbour reached soon after appears at once, with no fade.',
      'Shown by keyboard focus, it appears immediately.',
    ],
  },
  {
    slug: 'tabs',
    name: 'Tabs',
    base: 'tabs',
    summary: 'Panels that share one place.',
    posture: 'Flush',
    notes: [
      'The active tab is marked by an indicator and by colour. Its weight never changes, so no tab ever moves.',
      'The indicator jumps by default. With internal motion on, it travels.',
    ],
  },
  {
    slug: 'separator',
    name: 'Separator',
    base: 'separator',
    summary: 'A hairline between two things.',
    posture: 'Flush',
    notes: ['One pixel, at 10% of the ink. Prefer space to a line where space will do.'],
  },
  {
    slug: 'checkbox-group',
    name: 'Checkbox Group',
    base: 'checkbox-group',
    summary: 'Several checkboxes that share one value.',
    posture: 'Recessed',
    notes: [
      'Stacks its checkboxes 8px apart, each on the first line of its own label.',
      'A parent checkbox shows a dash while only some of its children are on.',
    ],
  },
  {
    slug: 'accordion',
    name: 'Accordion',
    base: 'accordion',
    summary: 'Stacked headings that each open a panel.',
    posture: 'Flush',
    notes: [
      'Flush with the page: hairlines between the items and nothing else.',
      'The mark leads and turns a quarter, as the platform’s own `<details>` does. It turns inside a fixed box, so the heading never moves.',
      'A panel opens and closes over 150 ms. Under reduced motion it is simply open or shut.',
      'Hovering a heading changes nothing but the pointer’s target. Only opening a panel moves what is below it.',
    ],
    additions: ['`Accordion.Trigger` adds the chevron. Hide `.briar-disclosure-chevron` to remove it.'],
  },
  {
    slug: 'autocomplete',
    name: 'Autocomplete',
    base: 'autocomplete',
    summary: 'A text field that suggests as you type.',
    posture: 'Recessed',
    notes: [
      'The group is the well. The input inside it gives up its own edge, so there is one field with one focus ring.',
      'The list is complete in the frame it opens and fades over 100 ms when it leaves, like a menu.',
      'It is at least as wide as its field and hangs 4px below it.',
    ],
    additions: ['`Autocomplete.Clear` and `Autocomplete.Trigger` draw a cross and a chevron unless you pass children.'],
  },
  {
    slug: 'avatar',
    name: 'Avatar',
    base: 'avatar',
    summary: 'A person, as a picture or initials.',
    posture: 'Flush',
    notes: [
      'As tall as the band, so it lines up with the controls beside it.',
      'A hairline is drawn over the picture, so a pale photo still has an edge.',
    ],
  },
  {
    slug: 'collapsible',
    name: 'Collapsible',
    base: 'collapsible',
    summary: 'One heading that opens one panel.',
    posture: 'Flush',
    notes: [
      'The same disclosure as an accordion item: a leading mark that turns, and 150 ms of height.',
      'The panel’s text starts under the label, not under the mark.',
    ],
    additions: ['`Collapsible.Trigger` adds the chevron. Hide `.briar-disclosure-chevron` to remove it.'],
  },
  {
    slug: 'combobox',
    name: 'Combobox',
    base: 'combobox',
    summary: 'A select you can type into.',
    posture: 'Recessed',
    notes: [
      'One well holds the input, the clear button and the opener. The two buttons are 24px squares whose corners nest inside the well’s.',
      'Chosen values are marked in a leading column, as in a select.',
      'With `multiple`, chips share the well with the input and wrap. The field grows by whole rows.',
      'With internal motion on, the highlight travels between rows as it does in a menu.',
    ],
    additions: [
      '`Combobox.Trigger`, `Combobox.Clear`, `Combobox.ChipRemove` and `Combobox.ItemIndicator` draw their own glyphs unless you pass children.',
    ],
  },
  {
    slug: 'context-menu',
    name: 'Context Menu',
    base: 'context-menu',
    summary: 'A menu at the pointer.',
    posture: 'Floating',
    notes: [
      'The same surface, rows and timing as a menu: there in one frame, gone in 100 ms.',
      'Base UI places it at the pointer and Briar leaves that alone. Submenus line up their first row with the row that opened them.',
    ],
  },
  {
    slug: 'drawer',
    name: 'Drawer',
    base: 'drawer',
    summary: 'A sheet that slides from an edge and follows the finger.',
    posture: 'Floating',
    notes: [
      'While it is dragged it has no transition at all: it is where the finger is, every frame.',
      'It arrives in 350 ms on a curve that starts fast. It leaves in 250 ms, sooner after a hard flick.',
      'The backdrop clears in step with the drag.',
      'From the bottom by default, with a grabber. `swipeDirection` moves it to any edge and the corners follow.',
      'Under reduced motion it fades instead of travelling.',
    ],
  },
  {
    slug: 'fieldset',
    name: 'Fieldset',
    base: 'fieldset',
    summary: 'A group of fields under one legend.',
    posture: 'Flush',
    notes: ['No box. The legend and 12px between fields do the grouping.'],
  },
  {
    slug: 'form',
    name: 'Form',
    base: 'form',
    summary: 'Fields that are validated and submitted together.',
    posture: 'Flush',
    notes: [
      'Stacks its fields 16px apart.',
      'Errors take the colour of the field’s edge. Nothing changes size when one appears beside a description.',
    ],
  },
  {
    slug: 'menubar',
    name: 'Menubar',
    base: 'menubar',
    summary: 'A row of menus that open one after another.',
    posture: 'Raised',
    notes: [
      'Titles are quiet: no face until hovered or open.',
      'Titles do not sink when pressed. The pointer runs along a menubar, and titles dipping in turn would read as text shifting.',
      'Each menu hangs from its title’s leading corner, 4px below.',
    ],
  },
  {
    slug: 'meter',
    name: 'Meter',
    base: 'meter',
    summary: 'A reading within a known range.',
    posture: 'Recessed',
    notes: [
      'The same recessed track as a slider, with no thumb.',
      'A meter is a reading, so it shows its value at once. It does not animate.',
      'The value is set in tabular figures, so it does not jitter as it changes.',
    ],
  },
  {
    slug: 'navigation-menu',
    name: 'Navigation Menu',
    base: 'navigation-menu',
    summary: 'Site navigation with panels that open on hover.',
    posture: 'Floating',
    notes: [
      'One popup serves every title. By default it is where it needs to be, at the size it needs, in the frame it is asked for.',
      'With internal motion on, the popup travels between titles and its size follows, in 150 ms.',
      'Titles are quiet and do not sink, as in a menubar.',
      'A link inside the popup is a row. A link in the bar itself is a title.',
    ],
    additions: ['`NavigationMenu.Icon` draws a chevron unless you pass children.'],
  },
  {
    slug: 'number-field',
    name: 'Number Field',
    base: 'number-field',
    summary: 'A number with buttons to step it.',
    posture: 'Recessed',
    notes: [
      'Three joined segments in one band: step down, the value, step up. Each is a full 28px target.',
      'The value is centred in tabular figures, so digits do not move as it changes.',
      'Joined segments share edges and do not sink.',
    ],
    additions: ['`NumberField.Decrement` and `NumberField.Increment` draw a minus and a plus unless you pass children.'],
  },
  {
    slug: 'otp-field',
    name: 'OTP Field',
    base: 'otp-field',
    summary: 'A one-time code, one character to a box.',
    posture: 'Recessed',
    notes: [
      'Each box is a square of the band.',
      'Figures are tabular and centred.',
      'Under a coarse pointer the text is 16px, so iOS does not zoom the page.',
    ],
  },
  {
    slug: 'preview-card',
    name: 'Preview Card',
    base: 'preview-card',
    summary: 'A glimpse of where a link leads.',
    posture: 'Floating',
    notes: [
      'It interrupts occasionally, so it may arrive: from its link, at 97%, over 150 ms. It leaves in 100 ms, in place.',
      'It stands 6px off its link, like a tooltip.',
    ],
  },
  {
    slug: 'progress',
    name: 'Progress',
    base: 'progress',
    summary: 'How far a task has got.',
    posture: 'Recessed',
    notes: [
      'Progress arrives in steps. A 200 ms linear move joins them.',
      'When the length is unknown a segment crosses the track. Under reduced motion the bar fills the track and breathes instead.',
    ],
  },
  {
    slug: 'scroll-area',
    name: 'Scroll Area',
    base: 'scroll-area',
    summary: 'A scrolling region with its own scrollbar.',
    posture: 'Flush',
    notes: [
      'The bar lies over the content and takes no room, so nothing reflows when it shows.',
      'It is there the moment you scroll or point, and fades 400 ms after you stop.',
      'The thumb does not grow on hover.',
    ],
  },
  {
    slug: 'toast',
    name: 'Toast',
    base: 'toast',
    summary: 'A short message that leaves by itself.',
    posture: 'Floating',
    notes: [
      'Toasts stand in a column, each one whole. They do not collapse into a stack that opens on hover, because that moves things under the pointer.',
      'A toast rises into place over 300 ms and the others move up to make room.',
      'It fades where it stands in 150 ms, or carries on the way it was flicked.',
      'A toast being dragged has no transition.',
    ],
    additions: ['`Toast.Close` is a quiet 24px square with a cross unless you pass children.'],
  },
  {
    slug: 'toolbar',
    name: 'Toolbar',
    base: 'toolbar',
    summary: 'A strip of controls with one tab stop.',
    posture: 'Flush',
    notes: [
      'Buttons are quiet by default. The strip’s corner is their corner plus the 4px around them.',
      'Separators are hairlines that follow the toolbar’s orientation.',
    ],
    additions: ['`Toolbar.Button` defaults to `data-variant="ghost"`. Pass another variant to change it.'],
  },
];

components.sort((a, b) => a.name.localeCompare(b.name));

export function getComponent(slug: string) {
  return components.find((component) => component.slug === slug);
}

/** What internal motion does in each component that has any. Keyed by slug. */
export const internalMotion: Record<string, string> = {
  menu: 'The highlight slides from the row you left to the row you are on.',
  'context-menu': 'The highlight slides between rows, as in a menu.',
  menubar: 'Inside each menu, the highlight slides between rows.',
  select: 'The highlight slides between options.',
  combobox: 'The highlight slides between options.',
  autocomplete: 'The highlight slides between suggestions.',
  tabs: 'The indicator slides to the tab you chose.',
  'navigation-menu': 'The popup moves to the title you point at, and its size follows.',
};

/** The name a component is imported by: `Number Field` is `NumberField`. */
export const importName = (component: ComponentDoc) => component.name.replace(/ /g, '');

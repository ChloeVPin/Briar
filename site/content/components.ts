/**
 * The components, by name: all that the lists, the search and the footer need, so all of
 * it that reaches the browser. What is said about each one is in notes.ts.
 */
export interface Component {
  /** Its address, its Base UI entry point and the name of its demo's file. */
  slug: string;
  name: string;
  /** Which posture its main part takes. */
  posture: 'Raised' | 'Recessed' | 'Floating' | 'Flush';
  /** One sentence: what it is. */
  summary: string;
}

export const components: Component[] = [
  { slug: 'accordion', name: 'Accordion', posture: 'Flush', summary: 'Stacked headings that each open a panel.' },
  { slug: 'alert-dialog', name: 'Alert Dialog', posture: 'Floating', summary: 'A dialog that needs an answer.' },
  { slug: 'autocomplete', name: 'Autocomplete', posture: 'Recessed', summary: 'A text field that suggests as you type.' },
  { slug: 'avatar', name: 'Avatar', posture: 'Flush', summary: 'A person, as a picture or initials.' },
  { slug: 'button', name: 'Button', posture: 'Raised', summary: 'A raised control that performs an action.' },
  { slug: 'checkbox', name: 'Checkbox', posture: 'Recessed', summary: 'A well that fills when it is on.' },
  { slug: 'checkbox-group', name: 'Checkbox Group', posture: 'Recessed', summary: 'Several checkboxes that share one value.' },
  { slug: 'collapsible', name: 'Collapsible', posture: 'Flush', summary: 'One heading that opens one panel.' },
  { slug: 'combobox', name: 'Combobox', posture: 'Recessed', summary: 'A select you can type into.' },
  { slug: 'context-menu', name: 'Context Menu', posture: 'Floating', summary: 'A menu at the pointer.' },
  { slug: 'dialog', name: 'Dialog', posture: 'Floating', summary: 'A surface that interrupts the page.' },
  { slug: 'drawer', name: 'Drawer', posture: 'Floating', summary: 'A sheet that slides from an edge and follows the finger.' },
  { slug: 'field', name: 'Field', posture: 'Recessed', summary: 'A label, a control, a description and an error, wired together.' },
  { slug: 'fieldset', name: 'Fieldset', posture: 'Flush', summary: 'A group of fields under one legend.' },
  { slug: 'form', name: 'Form', posture: 'Flush', summary: 'Fields that are validated and submitted together.' },
  { slug: 'input', name: 'Input', posture: 'Recessed', summary: 'A recessed well for a line of text.' },
  { slug: 'menu', name: 'Menu', posture: 'Floating', summary: 'A list of actions that hangs from a trigger.' },
  { slug: 'menubar', name: 'Menubar', posture: 'Raised', summary: 'A row of menus that open one after another.' },
  { slug: 'meter', name: 'Meter', posture: 'Recessed', summary: 'A reading within a known range.' },
  { slug: 'navigation-menu', name: 'Navigation Menu', posture: 'Floating', summary: 'Site navigation, with a panel of links under each title.' },
  { slug: 'number-field', name: 'Number Field', posture: 'Recessed', summary: 'A number with buttons to step it.' },
  { slug: 'otp-field', name: 'OTP Field', posture: 'Recessed', summary: 'A one-time code, one character to a box.' },
  { slug: 'popover', name: 'Popover', posture: 'Floating', summary: 'A small surface anchored to its trigger.' },
  { slug: 'preview-card', name: 'Preview Card', posture: 'Floating', summary: 'A glimpse of where a link leads.' },
  { slug: 'progress', name: 'Progress', posture: 'Recessed', summary: 'How far a task has got.' },
  { slug: 'radio', name: 'Radio', posture: 'Recessed', summary: 'One choice out of several.' },
  { slug: 'scroll-area', name: 'Scroll Area', posture: 'Flush', summary: 'A scrolling region with its own scrollbar.' },
  { slug: 'select', name: 'Select', posture: 'Raised', summary: 'One value from a list that opens over its trigger.' },
  { slug: 'separator', name: 'Separator', posture: 'Flush', summary: 'A hairline between two things.' },
  { slug: 'slider', name: 'Slider', posture: 'Recessed', summary: 'A value picked from a range.' },
  { slug: 'switch', name: 'Switch', posture: 'Recessed', summary: 'A setting that takes effect at once.' },
  { slug: 'tabs', name: 'Tabs', posture: 'Flush', summary: 'Panels that share one place.' },
  { slug: 'toast', name: 'Toast', posture: 'Floating', summary: 'A short message that leaves by itself.' },
  { slug: 'toggle', name: 'Toggle', posture: 'Raised', summary: 'A button that stays down.' },
  { slug: 'toggle-group', name: 'Toggle Group', posture: 'Raised', summary: 'Toggles that share edges.' },
  { slug: 'toolbar', name: 'Toolbar', posture: 'Flush', summary: 'A strip of controls with one tab stop.' },
  { slug: 'tooltip', name: 'Tooltip', posture: 'Floating', summary: 'A name for a control, shown on hover or focus.' },
];

export const getComponent = (slug: string) => components.find((component) => component.slug === slug);

/** The name a component is imported by: `Number Field` is `NumberField`. */
export const importName = (component: Component) => component.name.replace(/ /g, '');

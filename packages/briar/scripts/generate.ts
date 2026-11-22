/**
 * Generates the thin wrapper modules for each component from the manifest below.
 *
 * For every export of the matching Base UI entry point this emits either a styled
 * wrapper (if the manifest names a class for it), a hand-written override (if
 * `src/<component>/custom.tsx` exports that name), or a plain pass-through. Because
 * the export list is read from the installed `@base-ui/react`, Briar's surface cannot
 * drift from Base UI's.
 *
 * Run: bun run scripts/generate.ts
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const CONTROL_RAISED = 'briar-control briar-raised';
const CONTROL_RECESSED = 'briar-control briar-recessed';

/** part name -> class, or [class, posture classes dropped when `render` is supplied] */
type Parts = Record<string, string | [string, string]>;

/** `single` is for entry points that export one component instead of a namespace. */
const manifest: Record<string, { name: string; single?: boolean; parts: Parts }> = {
  button: { name: 'Button', single: true, parts: { Button: ['briar-button', CONTROL_RAISED] } },
  toggle: { name: 'Toggle', single: true, parts: { Toggle: `${CONTROL_RAISED} briar-toggle` } },
  'toggle-group': { name: 'ToggleGroup', single: true, parts: { ToggleGroup: 'briar-toggle-group' } },
  input: { name: 'Input', single: true, parts: { Input: `${CONTROL_RECESSED} briar-input` } },
  separator: { name: 'Separator', single: true, parts: { Separator: 'briar-separator' } },
  'checkbox-group': { name: 'CheckboxGroup', single: true, parts: { CheckboxGroup: 'briar-checkbox-group' } },
  'radio-group': { name: 'RadioGroup', single: true, parts: { RadioGroup: 'briar-radio-group' } },
  field: {
    name: 'Field',
    parts: {
      Root: 'briar-field',
      Item: 'briar-field-item',
      Label: 'briar-field-label',
      Control: `${CONTROL_RECESSED} briar-input`,
      Description: 'briar-field-description',
      Error: 'briar-field-error',
    },
  },
  checkbox: { name: 'Checkbox', parts: { Root: 'briar-recessed briar-checkbox', Indicator: 'briar-checkbox-indicator' } },
  radio: { name: 'Radio', parts: { Root: 'briar-recessed briar-radio', Indicator: 'briar-radio-indicator' } },
  switch: { name: 'Switch', parts: { Root: 'briar-recessed briar-switch', Thumb: 'briar-switch-thumb' } },
  tabs: {
    name: 'Tabs',
    parts: {
      Root: 'briar-tabs',
      List: 'briar-tabs-list',
      Tab: 'briar-tabs-tab',
      Indicator: 'briar-tabs-indicator',
      Panel: 'briar-tabs-panel',
    },
  },
  slider: {
    name: 'Slider',
    parts: {
      Root: 'briar-slider',
      Label: 'briar-field-label',
      Value: 'briar-slider-value',
      Control: 'briar-slider-control',
      Track: 'briar-recessed briar-slider-track',
      Indicator: 'briar-slider-indicator',
      Thumb: 'briar-slider-thumb',
    },
  },
  select: {
    name: 'Select',
    parts: {
      Label: 'briar-field-label',
      Trigger: ['briar-select-trigger', CONTROL_RAISED],
      Value: 'briar-select-value',
      Icon: 'briar-select-icon',
      Backdrop: 'briar-backdrop',
      Positioner: 'briar-positioner',
      Popup: 'briar-floating briar-popup briar-select-popup',
      List: 'briar-select-list',
      Item: 'briar-item briar-select-item',
      ItemIndicator: 'briar-item-indicator',
      ItemText: 'briar-item-text',
      Arrow: 'briar-arrow',
      ScrollUpArrow: 'briar-select-scroll-arrow',
      ScrollDownArrow: 'briar-select-scroll-arrow',
      Group: 'briar-group',
      GroupLabel: 'briar-group-label',
      Separator: 'briar-popup-separator',
    },
  },
  menu: {
    name: 'Menu',
    parts: {
      Trigger: ['briar-menu-trigger', CONTROL_RAISED],
      Backdrop: 'briar-backdrop',
      Positioner: 'briar-positioner',
      Popup: 'briar-floating briar-popup briar-menu-popup',
      Viewport: 'briar-popup-viewport',
      Arrow: 'briar-arrow',
      Item: 'briar-item',
      LinkItem: 'briar-item',
      CheckboxItem: 'briar-item',
      CheckboxItemIndicator: 'briar-item-indicator',
      RadioItem: 'briar-item',
      RadioItemIndicator: 'briar-item-indicator',
      SubmenuTrigger: 'briar-item briar-submenu-trigger',
      Group: 'briar-group',
      RadioGroup: 'briar-group',
      GroupLabel: 'briar-group-label',
      Separator: 'briar-popup-separator',
      Input: 'briar-menu-input',
      List: 'briar-menu-list',
      Clear: 'briar-menu-clear',
      Empty: 'briar-menu-empty',
    },
  },
  dialog: {
    name: 'Dialog',
    parts: {
      Trigger: ['briar-dialog-trigger', CONTROL_RAISED],
      Backdrop: 'briar-backdrop briar-backdrop-dim',
      Viewport: 'briar-dialog-viewport',
      Popup: 'briar-floating briar-dialog-popup',
      Title: 'briar-dialog-title',
      Description: 'briar-dialog-description',
      Close: ['briar-dialog-close', CONTROL_RAISED],
    },
  },
  'alert-dialog': {
    name: 'AlertDialog',
    parts: {
      Trigger: ['briar-dialog-trigger', CONTROL_RAISED],
      Backdrop: 'briar-backdrop briar-backdrop-dim',
      Viewport: 'briar-dialog-viewport',
      Popup: 'briar-floating briar-dialog-popup',
      Title: 'briar-dialog-title',
      Description: 'briar-dialog-description',
      Close: ['briar-dialog-close', CONTROL_RAISED],
    },
  },
  popover: {
    name: 'Popover',
    parts: {
      Trigger: ['briar-popover-trigger', CONTROL_RAISED],
      Backdrop: 'briar-backdrop',
      Positioner: 'briar-positioner',
      Popup: 'briar-floating briar-popup briar-popover-popup',
      Viewport: 'briar-popup-viewport',
      Arrow: 'briar-arrow',
      Title: 'briar-popover-title',
      Description: 'briar-popover-description',
      Close: ['briar-popover-close', CONTROL_RAISED],
    },
  },
  tooltip: {
    name: 'Tooltip',
    parts: {
      Trigger: ['briar-tooltip-trigger', CONTROL_RAISED],
      Positioner: 'briar-positioner',
      Popup: 'briar-floating briar-tooltip-popup',
      Viewport: 'briar-popup-viewport',
      Arrow: 'briar-arrow',
    },
  },
  avatar: {
    name: 'Avatar',
    parts: { Root: 'briar-avatar', Image: 'briar-avatar-image', Fallback: 'briar-avatar-fallback' },
  },
  meter: {
    name: 'Meter',
    parts: {
      Root: 'briar-meter',
      Label: 'briar-field-label',
      Value: 'briar-slider-value',
      Track: 'briar-recessed briar-meter-track',
      Indicator: 'briar-meter-indicator',
    },
  },
  progress: {
    name: 'Progress',
    parts: {
      Root: 'briar-meter briar-progress',
      Label: 'briar-field-label',
      Value: 'briar-slider-value',
      Track: 'briar-recessed briar-meter-track',
      Indicator: 'briar-meter-indicator briar-progress-indicator',
    },
  },
  fieldset: { name: 'Fieldset', parts: { Root: 'briar-fieldset', Legend: 'briar-fieldset-legend' } },
  form: { name: 'Form', single: true, parts: { Form: 'briar-form' } },
  accordion: {
    name: 'Accordion',
    parts: {
      Root: 'briar-accordion',
      Item: 'briar-accordion-item',
      Header: 'briar-accordion-header',
      Trigger: 'briar-disclosure briar-accordion-trigger',
      Panel: 'briar-disclosure-panel briar-accordion-panel',
    },
  },
  collapsible: {
    name: 'Collapsible',
    parts: {
      Root: 'briar-collapsible',
      Trigger: 'briar-disclosure briar-collapsible-trigger',
      Panel: 'briar-disclosure-panel briar-collapsible-panel',
    },
  },
  'scroll-area': {
    name: 'ScrollArea',
    parts: {
      Root: 'briar-scroll-area',
      Viewport: 'briar-scroll-area-viewport',
      Content: 'briar-scroll-area-content',
      Scrollbar: 'briar-scroll-area-scrollbar',
      Thumb: 'briar-scroll-area-thumb',
      Corner: 'briar-scroll-area-corner',
    },
  },
  'number-field': {
    name: 'NumberField',
    parts: {
      Root: 'briar-field briar-number-field',
      ScrubArea: 'briar-number-field-scrub',
      ScrubAreaCursor: 'briar-number-field-cursor',
      Group: 'briar-number-field-group',
      Decrement: `${CONTROL_RAISED} briar-number-field-step`,
      Increment: `${CONTROL_RAISED} briar-number-field-step`,
      Input: `${CONTROL_RECESSED} briar-input briar-number-field-input`,
    },
  },
  'otp-field': {
    name: 'OTPField',
    parts: {
      Root: 'briar-otp-field',
      Input: `${CONTROL_RECESSED} briar-input briar-otp-field-input`,
      Separator: 'briar-otp-field-separator',
    },
  },
  toolbar: {
    name: 'Toolbar',
    parts: {
      Root: 'briar-toolbar',
      Group: 'briar-toolbar-group',
      Button: ['briar-toolbar-button', CONTROL_RAISED],
      Link: 'briar-toolbar-link',
      Input: `${CONTROL_RECESSED} briar-input briar-toolbar-input`,
      Separator: 'briar-toolbar-separator',
    },
  },
  menubar: { name: 'Menubar', single: true, parts: { Menubar: 'briar-menubar' } },
  'context-menu': {
    name: 'ContextMenu',
    parts: {
      Trigger: 'briar-context-menu-trigger',
      Backdrop: 'briar-backdrop',
      Positioner: 'briar-positioner',
      Popup: 'briar-floating briar-popup briar-menu-popup',
      Arrow: 'briar-arrow',
      Item: 'briar-item',
      LinkItem: 'briar-item',
      CheckboxItem: 'briar-item',
      CheckboxItemIndicator: 'briar-item-indicator',
      RadioItem: 'briar-item',
      RadioItemIndicator: 'briar-item-indicator',
      SubmenuTrigger: 'briar-item briar-submenu-trigger',
      Group: 'briar-group',
      RadioGroup: 'briar-group',
      GroupLabel: 'briar-group-label',
      Separator: 'briar-popup-separator',
    },
  },
  combobox: {
    name: 'Combobox',
    parts: {
      Label: 'briar-field-label',
      InputGroup: 'briar-control briar-recessed briar-input-group',
      Input: `${CONTROL_RECESSED} briar-input briar-combobox-input`,
      Trigger: 'briar-input-action briar-combobox-trigger',
      Icon: 'briar-select-icon',
      Clear: 'briar-input-action briar-combobox-clear',
      Chips: 'briar-control briar-recessed briar-input-group briar-combobox-chips',
      Chip: 'briar-combobox-chip',
      ChipRemove: 'briar-combobox-chip-remove',
      Backdrop: 'briar-backdrop',
      Positioner: 'briar-positioner',
      Popup: 'briar-floating briar-popup briar-combobox-popup',
      Arrow: 'briar-arrow',
      List: 'briar-combobox-list',
      Row: 'briar-combobox-row',
      Item: 'briar-item briar-select-item',
      ItemIndicator: 'briar-item-indicator',
      Group: 'briar-group',
      GroupLabel: 'briar-group-label',
      Separator: 'briar-popup-separator',
      Empty: 'briar-popup-empty',
      Status: 'briar-popup-status',
    },
  },
  autocomplete: {
    name: 'Autocomplete',
    parts: {
      InputGroup: 'briar-control briar-recessed briar-input-group',
      Input: `${CONTROL_RECESSED} briar-input briar-combobox-input`,
      Trigger: 'briar-input-action briar-combobox-trigger',
      Icon: 'briar-select-icon',
      Clear: 'briar-input-action briar-combobox-clear',
      Backdrop: 'briar-backdrop',
      Positioner: 'briar-positioner',
      Popup: 'briar-floating briar-popup briar-combobox-popup',
      Arrow: 'briar-arrow',
      List: 'briar-combobox-list',
      Row: 'briar-combobox-row',
      Item: 'briar-item',
      Group: 'briar-group',
      GroupLabel: 'briar-group-label',
      Separator: 'briar-popup-separator',
      Empty: 'briar-popup-empty',
      Status: 'briar-popup-status',
    },
  },
  'preview-card': {
    name: 'PreviewCard',
    parts: {
      Trigger: 'briar-preview-card-trigger',
      Backdrop: 'briar-backdrop',
      Positioner: 'briar-positioner',
      Popup: 'briar-floating briar-popup briar-popover-popup briar-preview-card-popup',
      Viewport: 'briar-popup-viewport',
      Arrow: 'briar-arrow',
    },
  },
  'navigation-menu': {
    name: 'NavigationMenu',
    parts: {
      Root: 'briar-navigation-menu',
      List: 'briar-navigation-menu-list',
      Item: 'briar-navigation-menu-item',
      Trigger: ['briar-navigation-menu-trigger', CONTROL_RAISED],
      Icon: 'briar-navigation-menu-icon',
      Content: 'briar-navigation-menu-content',
      Link: 'briar-navigation-menu-link',
      Backdrop: 'briar-backdrop',
      Positioner: 'briar-positioner briar-navigation-menu-positioner',
      Popup: 'briar-floating briar-navigation-menu-popup',
      Viewport: 'briar-navigation-menu-viewport',
      Arrow: 'briar-arrow',
    },
  },
  drawer: {
    name: 'Drawer',
    parts: {
      Trigger: ['briar-drawer-trigger', CONTROL_RAISED],
      Backdrop: 'briar-backdrop briar-backdrop-dim briar-drawer-backdrop',
      Viewport: 'briar-drawer-viewport',
      Popup: 'briar-floating briar-drawer-popup',
      Content: 'briar-drawer-content',
      Title: 'briar-dialog-title',
      Description: 'briar-dialog-description',
      Close: ['briar-drawer-close', CONTROL_RAISED],
      SwipeArea: 'briar-drawer-swipe-area',
      Indent: 'briar-drawer-indent',
      IndentBackground: 'briar-drawer-indent-background',
    },
  },
  toast: {
    name: 'Toast',
    parts: {
      Viewport: 'briar-toast-viewport',
      Root: 'briar-floating briar-toast',
      Content: 'briar-toast-content',
      Title: 'briar-toast-title',
      Description: 'briar-toast-description',
      Action: ['briar-toast-action', CONTROL_RAISED],
      Close: ['briar-toast-close', CONTROL_RAISED],
      Positioner: 'briar-positioner',
      Arrow: 'briar-arrow',
    },
  },
};

const HEADER = '// Generated by scripts/generate.ts. Do not edit by hand.\n';
const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'src');

function customExports(dir: string): Set<string> {
  const file = join(dir, 'custom.tsx');
  if (!existsSync(file)) return new Set();
  const names = [...readFileSync(file, 'utf8').matchAll(/^export (?:const|function) (\w+)/gm)].map((m) => m[1]!);
  return new Set(names);
}

function styledCall(target: string, spec: string | [string, string]) {
  return typeof spec === 'string'
    ? `styled(${target}, '${spec}')`
    : `styled(${target}, '${spec[0]}', { posture: '${spec[1]}' })`;
}

const indexLines: string[] = [];

for (const [entry, { name, single, parts }] of Object.entries(manifest)) {
  const dir = join(root, entry);
  mkdirSync(dir, { recursive: true });
  const base = `@base-ui/react/${entry}`;
  const mod = (await import(base)) as Record<string, unknown>;
  const custom = customExports(dir);

  if (single) {
    for (const part of Object.keys(parts)) if (!(part in mod)) throw new Error(`${base} has no export ${part}`);
    const styledNames = Object.keys(parts).filter((part) => !custom.has(part));
    const body = styledNames.map((part) => `export const ${part} = ${styledCall(`Base${part}`, parts[part]!)};`);
    const imports = styledNames.map((part) => `${part} as Base${part}`).join(', ');
    writeFileSync(
      join(dir, 'parts.tsx'),
      `${HEADER}'use client';\n\n${styledNames.length ? `import { ${imports} } from '${base}';\nimport { styled } from '../internal/styled';\n\n${body.join('\n')}\n` : 'export {};\n'}`,
    );
    const lines = [HEADER];
    if (styledNames.length) lines.push(`export { ${styledNames.join(', ')} } from './parts';`);
    if (custom.size) lines.push(`export { ${[...custom].join(', ')} } from './custom';`);
    lines.push(`export type * from '${base}';`, '');
    writeFileSync(join(dir, 'index.ts'), lines.join('\n'));
  } else {
    const ns = mod[name] as Record<string, unknown> | undefined;
    if (!ns) throw new Error(`${base} has no export ${name}`);
    const all = Object.keys(ns);
    for (const part of Object.keys(parts)) if (!all.includes(part)) throw new Error(`${name} has no part ${part}`);
    const styledNames = all.filter((part) => part in parts && !custom.has(part));
    const passthrough = all.filter((part) => !(part in parts) && !custom.has(part));

    writeFileSync(
      join(dir, 'parts.tsx'),
      `${HEADER}'use client';\n\nimport { ${name} as Base } from '${base}';\nimport { styled } from '../internal/styled';\n\n${styledNames
        .map((part) => `export const ${part} = ${styledCall(`Base.${part}`, parts[part]!)};`)
        .join('\n')}\n`,
    );

    const lines = [HEADER, `import { ${name} as Base } from '${base}';`, ''];
    for (const part of passthrough) lines.push(`export const ${part} = Base.${part};`);
    if (styledNames.length) lines.push(`export { ${styledNames.join(', ')} } from './parts';`);
    const customHere = all.filter((part) => custom.has(part));
    if (customHere.length) lines.push(`export { ${customHere.join(', ')} } from './custom';`);
    lines.push('');
    writeFileSync(join(dir, 'index.parts.ts'), lines.join('\n'));
    writeFileSync(
      join(dir, 'index.ts'),
      `${HEADER}export * as ${name} from './index.parts';\nexport type * from '${base}';\n`,
    );
  }
  indexLines.push(`export * from './${entry}';`);
  console.log(`${entry}: ${single ? 'single' : Object.keys(mod[name] as object).length + ' parts'}${custom.size ? `, custom: ${[...custom].join(' ')}` : ''}`);
}

writeFileSync(join(root, 'index.ts'), `${HEADER}${indexLines.join('\n')}\n`);

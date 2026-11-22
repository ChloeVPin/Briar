import type { ComponentType } from 'react';
import AccordionDemo from './accordion';
import AlertDialogDemo from './alert-dialog';
import AutocompleteDemo from './autocomplete';
import AvatarDemo from './avatar';
import ButtonDemo from './button';
import CheckboxDemo from './checkbox';
import CheckboxGroupDemo from './checkbox-group';
import CollapsibleDemo from './collapsible';
import ComboboxDemo from './combobox';
import ContextMenuDemo from './context-menu';
import DialogDemo from './dialog';
import DrawerDemo from './drawer';
import FieldDemo from './field';
import FieldsetDemo from './fieldset';
import FormDemo from './form';
import InputDemo from './input';
import MenuDemo from './menu';
import MenubarDemo from './menubar';
import MeterDemo from './meter';
import NavigationMenuDemo from './navigation-menu';
import NumberFieldDemo from './number-field';
import OTPFieldDemo from './otp-field';
import PopoverDemo from './popover';
import PreviewCardDemo from './preview-card';
import ProgressDemo from './progress';
import RadioDemo from './radio';
import ScrollAreaDemo from './scroll-area';
import SelectDemo from './select';
import SeparatorDemo from './separator';
import SliderDemo from './slider';
import SwitchDemo from './switch';
import TabsDemo from './tabs';
import ToastDemo from './toast';
import ToggleDemo from './toggle';
import ToggleGroupDemo from './toggle-group';
import ToolbarDemo from './toolbar';
import TooltipDemo from './tooltip';

export const demos: Record<string, ComponentType> = {
  accordion: AccordionDemo,
  'alert-dialog': AlertDialogDemo,
  autocomplete: AutocompleteDemo,
  avatar: AvatarDemo,
  button: ButtonDemo,
  checkbox: CheckboxDemo,
  'checkbox-group': CheckboxGroupDemo,
  collapsible: CollapsibleDemo,
  combobox: ComboboxDemo,
  'context-menu': ContextMenuDemo,
  dialog: DialogDemo,
  drawer: DrawerDemo,
  field: FieldDemo,
  fieldset: FieldsetDemo,
  form: FormDemo,
  input: InputDemo,
  menu: MenuDemo,
  menubar: MenubarDemo,
  meter: MeterDemo,
  'navigation-menu': NavigationMenuDemo,
  'number-field': NumberFieldDemo,
  'otp-field': OTPFieldDemo,
  popover: PopoverDemo,
  'preview-card': PreviewCardDemo,
  progress: ProgressDemo,
  radio: RadioDemo,
  'scroll-area': ScrollAreaDemo,
  select: SelectDemo,
  separator: SeparatorDemo,
  slider: SliderDemo,
  switch: SwitchDemo,
  tabs: TabsDemo,
  toast: ToastDemo,
  toggle: ToggleDemo,
  'toggle-group': ToggleGroupDemo,
  toolbar: ToolbarDemo,
  tooltip: TooltipDemo,
};

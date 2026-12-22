/**
 * What happens in each recording. Everything is done the way a person would do it, to the
 * example on the component's own page. `alt` is for whoever does not see it.
 */
import type { Film } from './film';

export interface Scene {
  alt: string;
  height: number;
  /** How far down the example starts, where something opens under it. Otherwise it is in the middle. */
  top?: number;
  /** How far to the left it is moved, to leave room beside it. */
  left?: number;
  /** For a photograph that changes all the time. See `moving()`. */
  quality?: number;
  act?: (film: Film) => Promise<void>;
}

const wide = 240;

export const scenes: Record<string, Scene> = {
  accordion: {
    alt: 'Three headings. Each one pressed opens its panel and closes the one before.',
    height: 280,
    top: 56,
    async act(film) {
      await film.press('Subscriptions', 1100);
      await film.press('Back issues', 1100);
      await film.press('Delivery', 900);
    },
  },
  'alert-dialog': {
    alt: 'Delete is pressed. A dialog asks whether to delete the issue called Summer, and Cancel puts it away.',
    height: 300,
    async act(film) {
      await film.press('Delete…', 700);
      await film.to('Delete');
      await film.wait(700);
      await film.press('Cancel', 700);
    },
  },
  autocomplete: {
    alt: 'The letters d and e are typed into a field. Deltas and Deserts are suggested, and the second is taken with the arrow keys and Enter.',
    height: 300,
    top: 48,
    async act(film) {
      await film.press('.demo input', 400);
      await film.type('de', 260, 700);
      await film.key('ArrowDown');
      await film.key('ArrowDown', 700);
      await film.key('Enter', 1300);
    },
  },
  avatar: { alt: 'Four people. Three have a picture and one has initials.', height: wide },
  button: {
    alt: 'Four buttons, one of each kind. They are pressed with the pointer, and then reached with the Tab key, which draws a ring round them.',
    height: wide,
    async act(film) {
      await film.press('Add pages', 350);
      await film.press('Publish', 350);
      await film.to('Cancel');
      await film.wait(350);
      await film.move(560, 206);
      await film.key('Tab', 700, ['Shift']);
      await film.key('Tab', 700, ['Shift']);
      await film.key('Tab', 700, ['Shift']);
    },
  },
  checkbox: {
    alt: 'A checkbox with a label. Pressing the label clears it, and pressing it again fills it.',
    height: wide,
    async act(film) {
      await film.press('.demo label', 900, 0.55, 0.3);
      await film.press(undefined, 900);
    },
  },
  'checkbox-group': {
    alt: 'A checkbox over four others. It is half filled while some are on, full when all are, and turns them all off at once.',
    height: 260,
    async act(film) {
      await film.press('Autumn', 500);
      await film.press('Winter', 900);
      await film.press('The whole year', 900);
      await film.press('Spring', 500);
      await film.press('Summer', 700);
    },
  },
  collapsible: {
    alt: 'A heading over a table of contents. Pressing it folds the contents away, and pressing it again brings them back.',
    height: 320,
    top: 40,
    async act(film) {
      await film.press('In this issue', 1100);
      await film.press(undefined, 1100);
    },
  },
  combobox: {
    alt: 'Two fields with a name in each. One opens a list of four people, and another name is chosen. In the other a name is typed.',
    height: 340,
    top: 40,
    async act(film) {
      await film.press('.demo .briar-combobox-trigger', 600);
      await film.to('Tomas Lind');
      await film.wait(200);
      await film.press('Ada Park', 700);
      await film.press('.demo-stage input@1', 400);
      await film.key('A', 300, ['Meta']);
      await film.type('to', 240, 700);
      await film.key('ArrowDown', 500);
      await film.key('Enter', 1100);
    },
  },
  'context-menu': {
    alt: 'A satellite picture of the Namib Desert is right-clicked, and a menu of four actions opens at the pointer.',
    height: 340,
    async act(film) {
      await film.menu('.demo img', 0.35, 0.3);
      await film.to('Replace…');
      await film.wait(250);
      await film.to('Crop');
      await film.wait(400);
      await film.press(undefined, 700);
    },
  },
  dialog: {
    alt: 'Rename is pressed. A dialog opens with the name selected, Rivers is typed over it, and Enter renames the issue.',
    height: 300,
    async act(film) {
      await film.press('Rename…', 800);
      await film.key('A', 400, ['Meta']);
      await film.type('Rivers', 110, 500);
      await film.key('Enter', 1400);
    },
  },
  drawer: {
    alt: 'A sheet slides up from the lower edge. It is dragged down, and follows the pointer away.',
    height: 380,
    async act(film) {
      await film.press('What is an oxbow?', 1300);
      await film.to('Oxbow', 4, -0.6);
      await film.wait(150);
      await film.down();
      const { x, y } = await film.page.run(() => (window as any).film.find('Oxbow', 4, -0.6) as { x: number; y: number });
      await film.move(x, y + 150, 520);
      await film.up();
      await film.wait(1000);
    },
  },
  field: {
    alt: 'The title is cleared from a field that needs one. On leaving it an error appears under it, and goes when a title is typed.',
    height: 280,
    async act(film) {
      await film.press('.demo input', 300, 0.7);
      await film.key('A', 300, ['Meta']);
      await film.key('Backspace', 400);
      await film.key('Tab', 1100);
      await film.key('Tab', 300, ['Shift']);
      await film.type('Field notes', 80, 300);
      await film.key('Tab', 900);
    },
  },
  fieldset: {
    alt: 'Four fields under one legend, Paper. The Tab key goes from one to the next and selects what is in it.',
    height: 260,
    async act(film) {
      await film.press('.demo input', 500, 0.8);
      await film.key('Tab', 600);
      await film.key('Tab', 600);
      await film.key('Tab', 900);
    },
  },
  form: {
    alt: 'A form is sent with 62 pages. It is held back, and says to use a multiple of four. With 64 it is sent.',
    height: 300,
    async act(film) {
      await film.press('Send to print', 1200);
      await film.key('A', 300, ['Meta']);
      await film.type('64', 200, 500);
      await film.press('Send to print', 1500);
    },
  },
  input: {
    alt: 'An address is typed into a field beside a button.',
    height: 200,
    async act(film) {
      await film.press('.demo input', 400, 0.6);
      await film.type('ada@example.com', 75, 500);
      await film.press('Subscribe', 900);
    },
  },
  menu: {
    alt: 'More is pressed. A menu opens under it, Share opens another beside it, and Copy link is chosen.',
    height: 280,
    top: 48,
    left: 90,
    async act(film) {
      await film.press('More', 400);
      await film.to('Rename');
      await film.wait(200);
      await film.to('Share', 0.6);
      await film.wait(600);
      await film.to('Copy link');
      await film.wait(300);
      await film.press(undefined, 900);
    },
  },
  menubar: {
    alt: 'Four menu titles in a bar. One is pressed, and the others open as the pointer passes over them.',
    height: 300,
    top: 56,
    async act(film) {
      await film.press('File', 500);
      await film.to('Open…');
      await film.wait(300);
      await film.to('File');
      await film.to('Page');
      await film.wait(500);
      await film.to('View');
      await film.wait(500);
      await film.to('Whole page');
      await film.wait(300);
      await film.press(undefined, 800);
    },
  },
  meter: { alt: 'Three meters of copies sold: Winter 91%, Spring 61% and Summer 22%.', height: wide },
  'navigation-menu': {
    alt: 'Two titles over a picture. Each opens a panel with two links, and the panel moves from one to the other.',
    height: 320,
    async act(film) {
      await film.to('Tools');
      await film.wait(700);
      await film.to('Rosette press');
      await film.wait(500);
      await film.to('Tools');
      await film.to('About');
      await film.wait(700);
      await film.to('Accessibility');
      await film.wait(700);
      await film.key('Escape', 700);
    },
  },
  'number-field': {
    alt: 'Two numbers with a button on either side. Copies go up by a hundred at a press, and pages down by four.',
    height: 220,
    async act(film) {
      await film.press('.demo [aria-label="Increase"]', 200);
      await film.press(undefined, 200);
      await film.press(undefined, 500);
      await film.press('.demo [aria-label="Decrease"]@1', 200);
      await film.press(undefined, 900);
    },
  },
  'otp-field': {
    alt: 'Six boxes. A code is typed, and each character moves on to the next box.',
    height: 260,
    async act(film) {
      await film.press('.demo input', 400);
      await film.type('481906', 240, 1200);
    },
  },
  popover: {
    alt: 'An information button is pressed, and a small surface under it says that 90 gsm is grams to the square metre.',
    height: 260,
    top: 56,
    async act(film) {
      await film.press('[aria-label="What is 90 gsm?"]', 1700);
      await film.key('Escape', 700);
    },
  },
  'preview-card': {
    alt: 'The pointer rests on a link in a paragraph, and a card opens under it with a picture of where it leads.',
    height: 320,
    top: 44,
    async act(film) {
      await film.to('The Lena delta');
      await film.wait(2300);
      await film.move(540, 280);
      await film.wait(900);
    },
  },
  progress: {
    alt: 'Two bars. One has reached 41 pages of 64, and the other runs without an end in sight.',
    height: wide,
    async act(film) {
      await film.wait(3000);
    },
  },
  radio: {
    alt: 'Three kinds of paper. Choosing one lets go of the one before.',
    height: 260,
    async act(film) {
      await film.press('Silk', 700);
      await film.press('Gloss', 700);
      await film.key('ArrowDown', 900);
    },
  },
  'scroll-area': {
    alt: 'A list longer than its frame is scrolled with the wheel, and its scrollbar with the pointer.',
    height: wide,
    async act(film) {
      await film.to('Lapwing, 31');
      await film.scroll(110, 700);
      await film.wait(500);
      await film.to('.demo .briar-scroll-area-thumb');
      await film.wait(300);
      await film.down();
      const { x, y } = await film.page.run(() => (window as any).film.find('.demo .briar-scroll-area-thumb', 0.5, 0.5) as { x: number; y: number });
      await film.move(x, y - 80, 800);
      await film.up();
      await film.wait(700);
    },
  },
  select: {
    alt: 'Three settings. A list opens over the one that is pressed, with a mark on the value it has, and another is chosen. The next is chosen with the arrow keys.',
    height: 280,
    async act(film) {
      await film.press('Uncoated', 700);
      await film.to('Silk');
      await film.wait(200);
      await film.press('Gloss', 700);
      await film.key('Tab', 500);
      await film.key('ArrowDown', 500);
      await film.key('ArrowDown', 500);
      await film.key('Enter', 1000);
    },
  },
  separator: { alt: 'A hairline under a title, and two upright ones between three facts.', height: 200 },
  slider: {
    alt: 'The brightness of a satellite picture follows a slider as it is dragged.',
    height: 220,
    quality: 90,
    async act(film) {
      await film.to('.demo .briar-slider-thumb');
      await film.wait(200);
      const { x, y } = await film.page.run(() => (window as any).film.find('.demo .briar-slider-thumb', 0.5, 0.5) as { x: number; y: number });
      await film.down();
      await film.move(x + 58, y, 700);
      await film.wait(300);
      await film.move(x - 58, y, 1000);
      await film.wait(300);
      await film.move(x, y, 600);
      await film.up();
      await film.wait(600);
    },
  },
  switch: {
    alt: 'Two settings, each with a switch. One is turned on and the other off.',
    height: 220,
    async act(film) {
      await film.press('.demo .briar-switch@1', 700);
      await film.press('.demo .briar-switch', 900);
      await film.press(undefined, 500);
      await film.press('.demo .briar-switch@1', 700);
    },
  },
  tabs: {
    alt: 'Three tabs that share one place. Each one pressed shows its own story.',
    height: wide,
    async act(film) {
      await film.press('Letters', 800);
      await film.press('Essays', 800);
      await film.press('Walks', 800);
    },
  },
  toast: {
    alt: 'Save changes is pressed, and a short message comes up in the corner. The second press adds another.',
    height: 320,
    async act(film) {
      await film.press('Save changes', 900);
      await film.press(undefined, 900);
      await film.to('.briar-toast', 0.4);
      await film.wait(1100);
      await film.move(300, 60);
      await film.wait(900);
    },
  },
  toggle: {
    alt: 'Eight topics. The ones that are pressed stay down.',
    height: wide,
    async act(film) {
      await film.press('Moss', 400);
      await film.press('Stars', 400);
      await film.press('Rivers', 400);
      await film.press('Maps', 900);
    },
  },
  'toggle-group': {
    alt: 'Three joined buttons, of which one is down. They show one, two or three pages.',
    height: wide,
    async act(film) {
      await film.press('Pages', 800);
      await film.press('Cover', 800);
      await film.press('Spread', 800);
    },
  },
  toolbar: {
    alt: 'A bar with Bold, Italic, a size and a link. They change the sentence under it.',
    height: 220,
    async act(film) {
      await film.press('Italic', 600);
      await film.press('Bold', 600);
      await film.press('.demo input', 200, 0.8);
      await film.key('A', 300, ['Meta']);
      await film.type('18 pt', 0, 1200);
    },
  },
  tooltip: {
    alt: 'Three buttons with an icon each. The pointer rests on one and its name appears, and the names of the others follow at once.',
    height: 250,
    top: 56,
    async act(film) {
      await film.to('[aria-label="Look closer"]');
      await film.wait(1300);
      await film.to('[aria-label="Copy link"]');
      await film.wait(800);
      await film.to('[aria-label="Open in a new window"]');
      await film.wait(900);
      await film.move(550, 216);
      await film.wait(600);
    },
  },
};

export const WIDTH = 600;

/** Only the example, on the tray it has on its page. */
export const only = ({ top, left }: Scene) => `
  .demo-stage {
    position: fixed; inset: 0; z-index: 9; overflow: visible;
    padding: ${top ?? 0}px ${left ?? 0}px 0 0; background: var(--site-tray); border-radius: 0;
    align-content: ${top === undefined ? 'center' : 'start'};
  }
`;

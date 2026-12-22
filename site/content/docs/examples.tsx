import type { ReactNode } from 'react';
import { Checklist, Members, PrintStudio, Rosette } from '@/components/live';
import { code, h2, live, p, source, ul, type Block, type Doc } from '../doc';
import { page } from './pages';

/** How to run an example here, and then the files it is made of. */
function files(folder: string, name: string, route: string, css: string): Block[] {
  return [
    h2('source', 'Source'),
    p(`With the [site running](/docs/quick-start), run this from the root of the repository and open \`/${route}\`.`),
    code(
      'bash',
      `mkdir -p site/app/${route}\ncp site/recipes/${folder}/${name}.tsx site/app/${route}/page.tsx\ncp site/recipes/${folder}/${css} site/app/${route}/`,
    ),
    source(`${folder}/${name}.tsx`),
    source(`${folder}/${css}`, 'css'),
  ];
}

/** A small panel needs a tray to stand on. The studio and the press bring a wall of their own. */
const onTray = (node: ReactNode) => (
  <div className="demo">
    <div className="demo-stage">{node}</div>
  </div>
);

export const printStudio: Doc = {
  ...page('print-studio'),
  description:
    'A working tool built from Briar: develop a satellite photograph with sliders that redraw its pixels, then save, copy or export a typeset print.',
  lede: 'Develop a satellite photograph and export it as a typeset print.',
  blocks: [
    live(
      <PrintStudio />,
      'On the page, the studio runs: three photographs to choose from, a histogram, sliders for exposure and contrast, a switch for monochrome, a select for the paper, a title field, and buttons to reset, save, copy and export.',
    ),
    h2('shows', 'What it shows'),
    ul(
      'A [slider](/docs/components/slider) redraws the pixels and their histogram as it moves. Zero is in the middle, so its fill starts there.',
      'Each photograph keeps its own settings, and the small prints show them. **Save** keeps them in this browser.',
      '**Reset** goes back to the original, and offers to undo that.',
      '**Copy image** and **Export PNG** give the print exactly as it hangs, at 1320 × 880 pixels.',
    ),
    ...files('print-studio', 'print-studio', 'my-studio', 'print-studio.module.css'),
    h2('photographs', 'Photographs'),
    p('The studio reads them from `site/public/earth-studies`. Sandscapes of the Namib Desert, by Joshua Stevens, and Fans of the Arctic, by Lauren Dauphin, use USGS Landsat observations. The Lena River Delta is a false-colour Landsat 7 composite. All three are cropped, and each links to its record at NASA Earth Observatory.'),
  ],
};

export const rosette: Doc = {
  ...page('rosette'),
  description:
    'A small drawing tool built from three Briar components: a slider redraws the curves, a select changes the paper, and a button exports the print as SVG.',
  lede: 'Draw an engraved rosette and export it as SVG.',
  blocks: [
    live(<Rosette />, 'On the page, the press runs: a slider for the number of petals, a select for the paper, and a button that exports a 512 × 512 SVG.'),
    h2('shows', 'What it shows'),
    p('Three components: a [slider](/docs/components/slider) for the petals, a [select](/docs/components/select) for the paper and a [button](/docs/components/button) for the file. The print on the wall is an SVG, and it is the one that is exported.'),
    ...files('rosette', 'rosette', 'my-press', 'rosette.module.css'),
  ],
};

export const members: Doc = {
  ...page('examples/members'),
  description: 'A share panel built from Briar: a list of people with a role each, and a form that adds one by email.',
  lede: 'A share panel: people with a role each, and a form that adds one.',
  blocks: [
    live(onTray(<Members />), 'On the page, the example runs: a form that adds a person by email, and a list of people, each with a select for their role, except the owner.'),
    h2('shows', 'What it shows'),
    p('A [form](/docs/components/form) with one [field](/docs/components/field). It says when an address is incomplete or already on the list. A line is always kept for the answer, so nothing under it moves.'),
    ...files('workspace', 'members', 'my-members', 'workspace.module.css'),
  ],
};

export const checklist: Doc = {
  ...page('examples/checklist'),
  description: 'A release checklist built from Briar: four checkboxes, the progress they add up to, and a button that waits for the last one.',
  lede: 'Four checks, and a button that waits for the last one.',
  blocks: [
    live(onTray(<Checklist />), 'On the page, the example runs: four checkboxes, a progress bar that counts them, and a button that is disabled until all four are checked.'),
    h2('shows', 'What it shows'),
    p('One list holds what is done. The [checkbox group](/docs/components/checkbox-group) writes it, the [progress](/docs/components/progress) bar counts it, and the [button](/docs/components/button) is disabled until it is full.'),
    ...files('workspace', 'checklist', 'my-checklist', 'workspace.module.css'),
  ],
};

import type { ReactNode } from 'react';
import { PrintStudio } from '@/recipes/print-studio/print-studio';
import Rosette from '@/recipes/rosette/rosette';
import Checklist from '@/recipes/workspace/checklist';
import Members from '@/recipes/workspace/members';
import { code, h2, live, p, source, ul, type Doc } from '../doc';
import { page } from './pages';

export const printStudio: Doc = {
  ...page('print-studio'),
  description:
    'A working tool built from Briar: develop a satellite photograph with sliders that redraw its pixels, then save, copy or export a typeset print.',
  lede: 'Develop a satellite photograph and export a typeset print. The sliders redraw the pixels and their histogram. Each photograph keeps its own settings, and Save keeps them in this browser.',
  blocks: [
    live(
      <PrintStudio sourceHref="#source" />,
      'On the page, the studio runs: a film strip of three photographs, sliders for exposure and contrast, a switch for monochrome, a select for the paper, a title field, and buttons to save, reset, copy and export.',
    ),
    h2('does', 'What each control does'),
    ul(
      '**Save** writes every photograph’s settings to this browser’s storage. They are there when the page is opened again.',
      '**Reset** puts the photograph on screen back to its original, and offers to undo that.',
      '**Copy image** puts the print on the clipboard as a PNG. If the browser refuses, it says so.',
      '**Export PNG** downloads the print at 1200 × 812 pixels, exactly as it is drawn.',
    ),

    h2('source', 'Run the source'),
    p('Start the [local workspace](/docs/quick-start) and run these commands from its root. Open `/my-studio` on the running site. The component reads the photographs from `site/public/earth-studies`.'),
    code(
      'bash',
      'mkdir -p site/app/my-studio\ncp site/recipes/print-studio/print-studio.tsx site/app/my-studio/page.tsx\ncp site/recipes/print-studio/print-studio.module.css site/app/my-studio/',
    ),
    source('print-studio/print-studio.tsx'),
    source('print-studio/print-studio.module.css', 'css'),

    h2('photographs', 'Photographs'),
    p('Sandscapes of the Namib Desert by Joshua Stevens and Fans of the Arctic by Lauren Dauphin use USGS Landsat observations. The Lena River Delta is a false-color Landsat 7 composite. All three local images are cropped for the prints. Each print’s credit links to its NASA Earth Observatory record.'),
  ],
};

export const rosette: Doc = {
  ...page('rosette'),
  description:
    'A small drawing tool built from three Briar components: a slider redraws the curves, a select changes the paper, and a button exports the print as SVG.',
  lede: 'A small drawing tool built from three Briar components. The slider redraws the curves, the select changes the paper, and the button exports the current print.',
  blocks: [
    live(<Rosette />, 'On the page, the press runs: a slider for the number of petals, a select for the paper, and a button that exports a 512 × 512 SVG.'),
    h2('run', 'Run this example'),
    p('Follow the [local setup](/docs/quick-start). Create a new route from the repository root, then open `/my-press` in the running site.'),
    code(
      'bash',
      'mkdir -p site/app/my-press\ncp site/recipes/rosette/rosette.tsx site/app/my-press/page.tsx\ncp site/recipes/rosette/rosette.module.css site/app/my-press/',
    ),
    h2('source', 'Source files'),
    p('The component owns the drawing and export. The CSS module lays out the work surface. Briar supplies the control states, keyboard interaction and popup finish.'),
    source('rosette/rosette.tsx'),
    source('rosette/rosette.module.css', 'css'),
    p('Explore the individual parts in [Slider](/docs/components/slider), [Select](/docs/components/select) and [Button](/docs/components/button).'),
  ],
};

function workspace(name: 'members' | 'checklist', lede: string, node: ReactNode, text: string): Doc {
  return {
    ...page(`examples/${name}`),
    description: lede,
    lede,
    blocks: [
      live(node, text),
      h2('source', 'Source files'),
      p(`With the [local site running](/docs/quick-start), create a page for the example. Open \`/my-${name}\` on your local server.`),
      code(
        'bash',
        `mkdir -p site/app/my-${name}\ncp site/recipes/workspace/${name}.tsx site/app/my-${name}/page.tsx\ncp site/recipes/workspace/workspace.module.css site/app/my-${name}/`,
      ),
      source(`workspace/${name}.tsx`),
      source('workspace/workspace.module.css', 'css'),
    ],
  };
}

export const members = workspace(
  'members',
  'Add a local member and change their role. The form handles duplicate addresses and the role menu supports the keyboard.',
  <Members />,
  'On the page, the example runs: a list of members, each with a menu for their role, and a form that adds one.',
);

export const checklist = workspace(
  'checklist',
  'A set of checkboxes drives one progress bar. Each completed check updates the count and the release status.',
  <Checklist />,
  'On the page, the example runs: four checkboxes and a progress bar that counts them.',
);

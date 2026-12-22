import { code, h2, p, type Doc } from '../doc';
import { site } from '../site';
import { page } from './pages';

export const quickStart: Doc = {
  ...page('quick-start'),
  heading: 'Run Briar locally',
  description:
    'Briar is a pre-release that runs from its repository. With Bun, four commands copy it and start the site, and two more make your first page.',
  lede: 'Briar is a pre-release, and runs from its repository: a Bun workspace with the React package, its stylesheet, and this site, where you can try pages of your own.',
  blocks: [
    h2('install', 'Start the site'),
    p(`You need [Bun](https://bun.sh) and Git. Copy [Briar’s repository](${site.repository}) and start it, then open the address that Next.js prints.`),
    code('bash', `git clone ${site.repository}\ncd Briar\nbun install\nbun run dev`),

    h2('use', 'Make your first example'),
    p('In a second terminal, in the same folder, copy the Toast demo into a page of its own.'),
    code('bash', 'mkdir -p site/app/my-example\ncp site/demos/toast.tsx site/app/my-example/page.tsx'),
    p('Open `/my-example` at the same address and press **Save changes**. A toast appears, and can be dismissed.'),
    p('To try another component, copy the file from its [page](/docs/components) and paste it over yours. For a complete tool with a layout of its own, try the [Rosette press](/docs/rosette).'),

    h2('stylesheet', 'Where the finish comes from'),
    p('The finish is one stylesheet, and the site imports it once, in `site/app/layout.tsx`. The package is linked from the workspace, and `site/next.config.ts` transpiles it.'),
    code('tsx', "import '@briar-ui/react/styles.css';"),
    p('To give it to a Base UI component you already have, change the package in the import and keep the parts and props. The component’s page says which icons, spacing and motion Briar supplies.'),
    code('tsx', "import { Toast } from '@briar-ui/react/toast';"),
    p('The root wrapper has `isolation: isolate`, so that popups are layered over the page. The body has `position: relative`, so that a backdrop fills the screen on iOS.'),
    code(
      'css',
      `
.root {
  isolation: isolate;
}

body {
  position: relative;
}
`,
    ),

    h2('targets', 'Tell the build what you support'),
    p('Briar’s stylesheet uses `light-dark()`. At its default browser targets Next.js rewrites that into a media query, which cannot see `color-scheme` set on an element, so a theme switch that sets it would do nothing. Name browsers that have the function, as `site/package.json` does, and the stylesheet ships as written.'),
    code('json', '{\n  "browserslist": ["chrome 125", "edge 125", "firefox 128", "safari 17.5"]\n}'),

    h2('override', 'Set your defaults'),
    p('Set a [token](/docs/tokens) on the root to change the finish of the whole app. Briar is in a cascade layer named `briar`, so a rule of yours outside any layer wins. If your own styles are in layers, declare `briar` before them.'),
    code('css', ':root {\n  --briar-relief: 0.35;\n  --briar-radius: 4px;\n}'),
  ],
};

import { code, h2, p, type Doc } from '../doc';
import { page } from './pages';

export const quickStart: Doc = {
  ...page('quick-start'),
  heading: 'Run Briar locally',
  description:
    'Briar is a pre-release that runs from its Bun workspace. Two commands start the site, and a third makes your first page.',
  lede: 'This prerelease runs from the Bun workspace. The checkout includes the React package, its stylesheet, and a Next.js app where you can try your own examples.',
  blocks: [
    h2('install', 'Start the site'),
    p('With Bun installed, open a terminal in the Briar repository and run both commands. Open the local URL printed by Next.js.'),
    code('bash', 'bun install\nbun run dev'),

    h2('use', 'Make your first example'),
    p('In a second terminal at the repository root, copy the Toast demo into a new page. Open `/my-example` on the same local server and press **Save changes** to show a dismissible toast.'),
    code('bash', 'mkdir -p site/app/my-example\ncp site/demos/toast.tsx site/app/my-example/page.tsx'),
    p('Every [component page](/docs/components) shows the file that renders its example, with a button that copies all of it. Paste one over your new page to try another component. For a complete tool with its own layout, try the [Rosette press](/docs/rosette).'),

    h2('stylesheet', 'Where the finish comes from'),
    p('The workspace links `@briar-ui/react` locally. The site transpiles it in `site/next.config.ts` and imports its stylesheet once in `site/app/layout.tsx`.'),
    code('tsx', "import '@briar-ui/react/styles.css';"),
    p('For an existing Base UI component, switch the package in the import. Keep your parts and props. The component page documents the icons, spacing and motion that Briar supplies.'),
    code('tsx', "import { Toast } from '@briar-ui/react/toast';"),
    p('The root wrapper uses `isolation: isolate` for layering. The body uses `position: relative` for full-screen backdrops on iOS.'),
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
    p('Briar’s stylesheet uses `light-dark()`. At its default browser targets Next.js rewrites that function into a media-query fallback, and the fallback cannot see `color-scheme` set on an element: a theme switch that works by setting it would do nothing. Name the browsers that have the function and the stylesheet ships as written. This site does so in `site/package.json`.'),
    code('json', '{\n  "browserslist": ["chrome 125", "edge 125", "firefox 128", "safari 17.5"]\n}'),

    h2('override', 'Set your defaults'),
    p('Set a [token](/docs/tokens) to change the finish across the app. An unlayered CSS rule takes precedence over Briar’s cascade layer.'),
    code('css', ':root {\n  --briar-relief: 0.35;\n  --briar-radius: 4px;\n}'),
  ],
};

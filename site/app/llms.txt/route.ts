import { components } from '@/content/components';
import { docs } from '@/content/docs';
import { absolute, site } from '@/content/site';

export const dynamic = 'force-static';

const section = (title: string, lines: string[]) => `## ${title}\n\n${lines.join('\n')}`;
const entry = (label: string, path: string, about: string) => `- [${label}](${absolute(`${path}.md`)}): ${about}`;
const filed = (name: string) =>
  docs.filter((doc) => doc.section === name).map((doc) => entry(doc.title, `/docs/${doc.slug}`, doc.description));

/** A map of the docs for language models, in the form llmstxt.org describes. */
export function GET() {
  const body = [
    `# ${site.name}`,
    `> A React component library with the same components, parts and props as Base UI ${site.baseUi}, finished by one stylesheet built only from interface conventions that have already lasted.`,
    [
      `- The package is \`${site.package}\`. It is a pre-release that runs from its repository, ${site.repository}, and is not on npm.`,
      `- Every import mirrors Base UI: \`import { Dialog } from '${site.package}/dialog'\` in place of \`@base-ui/react/dialog\`. The stylesheet is \`${site.package}/styles.css\`.`,
      '- Styling is plain CSS in one cascade layer, controlled by custom properties named `--briar-*`. There is no Tailwind and no CSS-in-JS.',
      '- Every page below is Markdown. The same page for people is at the same address without `.md`.',
    ].join('\n'),
    section('Guides', [
      ...filed('Guides'),
      entry('All components', '/docs/components', `All ${components.length}, one row each, with the posture of each.`),
    ]),
    section('Design', filed('Design')),
    section(
      'Components',
      components.map((component) => entry(component.name, `/docs/components/${component.slug}`, component.summary)),
    ),
    section('Examples', filed('Examples')),
    section('Optional', [
      `- [Everything in one file](${absolute('/llms-full.txt')}): every page above, one after another.`,
      `- [Base UI](https://base-ui.com/llms.txt): the behaviour and accessibility under every component.`,
    ]),
  ].join('\n\n');
  return new Response(`${body}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

import type { Api } from '../api';
import type { Component } from '../components';
import { code, h2, p, ul, type Block, type Page } from '../doc';
import { notes } from '../notes';
import { site } from '../site';

/**
 * The page of a component: what `notes.ts` says of it, and Base UI's own reference. The
 * example and the reference are drawn by whoever asks, for a page in one way and for its
 * Markdown in another.
 */
export function componentDoc(
  { slug, name, summary }: Component,
  api: Api,
  { example, reference }: { example: Block; reference: Block },
): Page {
  const { notes: decided, motion, additions } = notes[slug];
  return {
    slug: `components/${slug}`,
    title: name,
    description: summary,
    lede: summary,
    blocks: [
      example,

      h2('anatomy', 'Anatomy'),
      p(
        `The same parts and props as \`@base-ui/react/${slug}\`. Change the package name to \`${site.package}\` and import [the stylesheet](/docs/quick-start#stylesheet) once. Briar is [not on npm yet](/docs/quick-start).`,
      ),
      code('tsx', api.anatomy),

      h2('decides', 'What Briar decides'),
      ul(...decided),

      ...(motion
        ? [
            h2('internal-motion', 'Internal motion'),
            p(`${motion} It is off until \`--briar-internal-motion\` is 1. [See it off and on](/docs/internal-motion).`),
          ]
        : []),

      ...(additions
        ? [
            h2('additions', 'Beyond Base UI'),
            p('Everything here is optional. A prop of yours wins over Briar’s.'),
            ul(...additions),
          ]
        : []),

      h2('api', 'API reference'),
      p(`Read from the installed Base UI ${site.baseUi}. [${name} on base-ui.com](https://base-ui.com/react/components/${slug})`),
      reference,
    ],
  };
}

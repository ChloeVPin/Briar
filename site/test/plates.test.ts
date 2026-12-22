/**
 * The list of components shows each one as a drawing: markup with the library's own classes.
 * A drawing can fall behind what it is of, so it may only use classes and glyphs the library
 * has, in the pairs the library puts them in.
 */
import { expect, test } from 'bun:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { css, parts, read } from '../../packages/briar/test/sheet';
import { plates } from '../components/plates';
import { components } from '../content/components';

const drawn = Object.fromEntries(Object.entries(plates).map(([slug, Drawing]) => [slug, renderToStaticMarkup(createElement(Drawing))]));

/** Every class the library knows: the ones on its parts, and the ones its stylesheet or its glyphs name. */
const known = new Set([
  ...parts.flatMap((part) => part.split(' ')),
  ...Array.from(css.matchAll(/\.(briar-[a-z-]+)/g), ([, name]) => name),
  ...Array.from(read('packages/briar/src/icons/index.tsx').matchAll(/briar-[a-z-]+/g), ([name]) => name),
]);

/** A class that a control always carries has to bring the others with it: a face without its band is no button. */
const together = parts.map((part) => part.split(' ')).filter((names) => names.includes('briar-control'));

/** What is wrong with the drawings, by component. */
function wrong(drawings: Record<string, string>) {
  return components.flatMap(({ slug }) => {
    const markup = drawings[slug];
    if (!markup) return [`${slug}: there is no drawing`];
    const found: string[] = [];
    for (const [, tag] of markup.matchAll(/<([a-z]+)/g)) {
      // It is all inside one link.
      if (/^(a|button|input|label|select|textarea|details|summary|div|p|h\d|ul|li)$/.test(tag)) found.push(`<${tag}> inside a link`);
    }
    if (/ (id|role|tabindex|on[a-z]+)="/.test(markup)) found.push('something a reader or a key could land on');
    for (const [, list] of markup.matchAll(/class="([^"]*)"/g)) {
      const names = list.split(' ');
      found.push(...names.filter((name) => !known.has(name)).map((name) => `the library has no ${name}`));
      const own = names.at(-1)!;
      const whole = together.find((part) => part.includes(own));
      if (whole && names.includes('briar-control') && !whole.every((name) => names.includes(name))) found.push(`${list} is not how the library draws ${own}`);
    }
    return [...new Set(found)].map((problem) => `${slug}: ${problem}`);
  });
}

test('every component has a drawing, made only of what the library is made of', () => {
  expect(Object.keys(drawn).filter((slug) => !components.some((component) => component.slug === slug)), 'drawings of nothing').toEqual([]);
  expect(wrong(drawn)).toEqual([]);
  // A drawing left out, a class that was renamed, a real button in a link, and a face without its band.
  const { button, ...rest } = drawn;
  expect(wrong(rest)).not.toEqual([]);
  for (const [from, to] of [['briar-button', 'briar-btn'], ['<span class="briar-control', '<button class="briar-control'], ['briar-raised ', '']]) {
    const broken = button.replace(from, to);
    expect(broken).not.toBe(button);
    expect(wrong({ ...drawn, button: broken })).not.toEqual([]);
  }
});

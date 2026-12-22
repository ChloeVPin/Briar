/** Reads a stylesheet as text. Shared by the stability lint and the tests. */

export interface Rule {
  /** Whole, with its nesting: `.a »&:hover`. */
  selector: string;
  /** The at-rules around it, outermost first. */
  within: string[];
  declarations: Array<[property: string, value: string]>;
}

/** Every rule of a stylesheet that declares something, in order. */
export function rules(text: string): Rule[] {
  const found: Rule[] = [];
  const open: Array<{ prelude: string; declarations: Rule['declarations'] }> = [];
  let start = 0;
  let depth = 0;
  const source = text.replace(/\/\*[\s\S]*?\*\//g, '');
  for (let at = 0; at < source.length; at++) {
    const char = source[at];
    if (char === '(') depth++;
    else if (char === ')') depth--;
    if (depth || !'{};'.includes(char)) continue;
    const part = source.slice(start, at).trim().replace(/\s+/g, ' ');
    start = at + 1;
    if (char === '{') {
      const declarations: Rule['declarations'] = [];
      open.push({ prelude: part, declarations });
      const chain = open.map((entry) => entry.prelude);
      // What stands in an at-rule inside a rule is that rule's, so it is listed under its selector.
      const selector = chain.filter((entry) => !entry.startsWith('@')).join(' »');
      if (selector) found.push({ selector, within: chain.filter((entry) => entry.startsWith('@')), declarations });
    } else if (part.includes(':')) {
      const colon = part.indexOf(':');
      open.at(-1)?.declarations.push([part.slice(0, colon).trim(), part.slice(colon + 1).trim()]);
    }
    if (char === '}') open.pop();
  }
  return found.filter((rule) => rule.declarations.length);
}

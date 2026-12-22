import { Fragment, type ReactNode } from 'react';
import type { Api, ApiPart, ApiProp } from '@/content/api';
import type { Section } from './article-contents';
import { Rich } from './rich';

const anchor = (name: string) => `api-${name.toLowerCase().replace(/\./g, '-')}`;

/** What every part that renders an element takes. A component of several parts explains them once. */
const SHARED = ['className', 'style', 'render'];
const SHARED_ID = 'api-every-part';

const own = (part: ApiPart) => part.props.filter(({ name }) => !SHARED.includes(name));
const shared = (part: ApiPart) => part.props.filter(({ name }) => SHARED.includes(name));

/** The type of the state a part hands to a function. It is nearly always its own. */
const stateOf = (part: ApiPart) => shared(part).map(({ type = '' }) => /\bstate: ([^)]+)/.exec(type)?.[1])[0];

/** The same props as they are on any part: without the types of what a function is handed. */
const general = (props: ApiProp[]) =>
  props.map((prop) => ({
    ...prop,
    type: prop.type?.replace(/\(props: .*, state: /, '(props, state: ').replace(/\bstate: [^)]+/, 'state'),
  }));

/** Text too long for its line, which may break `at` these places before any other. */
function Breaking({ text, at }: { text: string; at: RegExp }) {
  return text.split(at).map((piece, index) => (
    <Fragment key={index}>
      {index ? <wbr /> : null}
      {piece}
    </Fragment>
  ));
}

/**
 * A piece of a type, which can break after an angle bracket. The details of an event have the
 * longest names there are: one goes to the next line whole, and only breaks where it is wider
 * than that.
 */
function Piece({ text }: { text: string }) {
  return text.split(/(\S+EventDetails.*)/).map((piece, index) =>
    index % 2 ? (
      <span key={index}>
        <Breaking text={piece} at={/(?<=\.)(?=\w+EventDetails)/} />
      </span>
    ) : (
      <Breaking key={index} text={piece} at={/(?<=<)/} />
    ),
  );
}

/**
 * A type, as it would be written in a file. A long one breaks before the bars of its union,
 * and then before a parameter or a bar inside one of those.
 */
function Type({ text }: { text: string }) {
  const members = [''];
  let depth = 0;
  for (const [index, character] of Array.from(text).entries()) {
    if ('([{<'.includes(character)) depth++;
    else if (')]}'.includes(character) || (character === '>' && text[index - 1] !== '=')) depth--;
    else if (character === '|' && depth === 0) members.push('');
    members[members.length - 1] += character;
  }
  // A function needs brackets round it in a union, and not by itself.
  if (members.length === 1) members[0] = text.replace(/^\((\(.*\) => [^()]*)\)$/, '$1');

  return (
    <code>
      {members.map((member, index) => {
        const [start, ...rest] = member.trim().split(/(?<=[,;]) | (?=\|)/);
        return (
          <Fragment key={index}>
            {index ? ' ' : null}
            <span>
              <Piece text={start} />
              {rest.map((part, place) => (
                <Fragment key={place}>
                  {' '}
                  <span>
                    <Piece text={part} />
                  </span>
                </Fragment>
              ))}
            </span>
          </Fragment>
        );
      })}
    </code>
  );
}

/**
 * A description, as paragraphs and lists. Base UI's reference has them on one line. An item
 * opens with a word of code that has a colon after it, or that starts a line.
 */
function blocks(text: string) {
  const lines = text.includes('\n');
  const [lead, ...items] = text
    .replace(/([.:] )(`[^`]+`(?: \(default\))?)(?=(:?))/g, (all, before, word, colon) =>
      colon || (lines && before === ': ') ? `${before}\n${word}` : all,
    )
    .split('\n');
  if (items.length < 2) return [text];

  const found: (string | string[])[] = [lead];
  let list: string[] = [];
  items.forEach((item, index) => {
    // An item can end with the sentence that opens the next list. What follows the last is about them all.
    const end = item.search(index === items.length - 1 ? /(?<=\.) (?!Return )/ : /(?<=\.) (?=[^.]*: ?$)/);
    list.push(end === -1 ? item : item.slice(0, end));
    if (end !== -1) {
      found.push(list, item.slice(end + 1));
      list = [];
    }
  });
  return list.length ? [...found, list] : found;
}

/** Props, attributes or variables: each a name, what it can be, and what it is for. */
function Entries({ title, entries, last }: { title: string; entries: ApiProp[]; last?: ReactNode }) {
  if (!entries.length && !last) return null;
  return (
    <>
      {/* One row that is on every part needs no heading of its own. */}
      {entries.length ? (
        <h4>
          {title}
          {entries.some((entry) => entry.default) ? <span aria-hidden="true">Default</span> : null}
        </h4>
      ) : null}
      <dl className="props">
        {entries.map((entry) => (
          <div key={entry.name} className="prop">
            <dt>
              <code>{entry.name}</code>
            </dt>
            {entry.type ? (
              <dd className="prop-type">
                <Type text={entry.type} />
              </dd>
            ) : null}
            {entry.required ? <dd className="prop-default">Required</dd> : null}
            {entry.default ? (
              <dd className="prop-default">
                <span className="sr-only">Default: </span>
                <code>{entry.default}</code>
              </dd>
            ) : null}
            {entry.description ? (
              <dd className="prop-about">
                {blocks(entry.description).map((block, index) =>
                  typeof block === 'string' ? (
                    <p key={index}>
                      <Rich text={block} />
                    </p>
                  ) : (
                    <ul key={index}>
                      {block.map((item) => (
                        <li key={item}>
                          <Rich text={item} />
                        </li>
                      ))}
                    </ul>
                  ),
                )}
              </dd>
            ) : null}
          </div>
        ))}
        {last}
      </dl>
    </>
  );
}

/** The last row of a part's props. A state that is another part's is named, since nothing else would tell. */
function SharedRow({ part }: { part: ApiPart }) {
  const state = stateOf(part);
  return (
    <div className="prop">
      <dt>
        <code>{SHARED.join(', ')}</code>
      </dt>
      <dd className="prop-shared">
        <a href={`#${SHARED_ID}`}>The same on every part</a>
        {state === `${part.name}.State` ? null : (
          <>
            , with <code>{state}</code>
          </>
        )}
      </dd>
    </div>
  );
}

/**
 * The parts of a component, for a list of them. The page has said which one this is, so
 * `Combobox.Root` is `Root`. A long name can break before a capital. A single part is not listed.
 */
export const partsOf = ({ parts }: Api): Section[] =>
  (parts.length > 1 ? parts : []).map(({ name }) => ({
    id: anchor(name),
    title: name.split('.').at(-1)!.replace(/\B(?=[A-Z])/g, '\u200b'),
    part: true,
  }));

/**
 * Every part of a component: what it is, its props, the data attributes it carries and
 * the CSS variables it sets. Read from the reference in the installed Base UI package.
 *
 * The name of a part stays in sight for as long as its props do. The anchor is on the
 * section, because a link to a heading that is already in sight goes nowhere.
 */
export function ApiReference({ api }: { api: Api }) {
  const list = partsOf(api);
  const example = list.length ? api.parts.find((part) => stateOf(part) === `${part.name}.State`) : undefined;
  const once = example && general(shared(example));
  return (
    <>
      {list.length ? (
        <nav className="api-parts" aria-label="Parts">
          <ul className="plain-list">
            {list.map(({ id, title }) => (
              <li key={id}>
                <a href={`#${id}`}>{title}</a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
      {once ? (
        <section id={SHARED_ID} className="api-part">
          <h3>On every part</h3>
          <p>
            <Rich
              text={`Every part that renders an element takes these. \`state\` is the part’s own, such as \`${example.name}.State\`.`}
            />
          </p>
          <Entries title="Props" entries={once} />
        </section>
      ) : null}
      {api.parts.map((part) => {
        const [name, namespace] = part.name.split('.').reverse();
        // Should a later release word one of them differently on some part, that part keeps its own rows.
        const same = JSON.stringify(general(shared(part))) === JSON.stringify(once);
        return (
          <section key={part.name} id={anchor(part.name)} className="api-part">
            <h3>
              <code>
                {namespace ? <span>{namespace}.</span> : null}
                {name}
              </code>
            </h3>
            {part.description ? (
              <p>
                <Rich text={part.description} />
              </p>
            ) : null}
            <Entries
              title="Props"
              entries={same ? own(part) : [...own(part), ...shared(part)]}
              last={same ? <SharedRow part={part} /> : null}
            />
            <Entries title="Data attributes" entries={part.attributes} />
            <Entries title="CSS variables" entries={part.variables} />
          </section>
        );
      })}
    </>
  );
}

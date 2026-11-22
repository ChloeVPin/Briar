import type { Api, ApiEntry } from '@/content/api';
import { Rich } from './rich';

const anchor = (name: string) => `api-${name.toLowerCase().replace(/\./g, '-')}`;

function Entries({ title, first, entries }: { title: string; first: string; entries: ApiEntry[] }) {
  if (!entries.length) return null;
  return (
    <div className="table-scroll">
      <table className="api-table">
        <caption>{title}</caption>
        <thead>
          <tr>
            <th>{first}</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => (
            <tr key={entry.name}>
              <td>
                <code>{entry.name}</code>
              </td>
              <td>
                <Rich text={entry.description} />
                {entry.type ? (
                  <>
                    {' '}
                    <code>{entry.type}</code>
                  </>
                ) : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Every part of a component: what it is, its props, the data attributes it carries and
 * the CSS variables it sets. Read from the reference in the installed Base UI package.
 */
export function ApiReference({ api }: { api: Api }) {
  return (
    <>
      {api.parts.length > 1 ? (
        <nav className="api-parts" aria-label="Parts">
          {api.parts.map((part) => (
            <a key={part.name} href={`#${anchor(part.name)}`}>
              {part.name}
            </a>
          ))}
        </nav>
      ) : null}
      {api.parts.map((part) => (
        <section key={part.name} className="api-part" aria-labelledby={anchor(part.name)}>
          <h3 id={anchor(part.name)}>
            <code>{part.name}</code>
          </h3>
          {part.description ? (
            <p>
              <Rich text={part.description} />
            </p>
          ) : null}
          {part.props.length ? (
            <dl className="props">
              {part.props.map((prop) => (
                <div key={prop.name} className="prop">
                  <dt>
                    <code>{prop.name}</code>
                  </dt>
                  <dd className="prop-type">
                    <code>{prop.type}</code>
                    {prop.default ? (
                      <span>
                        Default <code>{prop.default}</code>
                      </span>
                    ) : null}
                  </dd>
                  {prop.description ? (
                    <dd className="prop-about">
                      <Rich text={prop.description} />
                    </dd>
                  ) : null}
                </div>
              ))}
            </dl>
          ) : null}
          <Entries title="Data attributes" first="Attribute" entries={part.attributes} />
          <Entries title="CSS variables" first="Variable" entries={part.variables} />
        </section>
      ))}
    </>
  );
}

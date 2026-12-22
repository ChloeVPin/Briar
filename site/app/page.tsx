import Link from 'next/link';
import { CodeBlock } from '@/components/code-block';
import { JsonLd } from '@/components/json-ld';
import { LinkButton } from '@/components/link-button';
import { Knobs, PrintStudio } from '@/components/live';
import { Plate } from '@/components/plate';
import { Rose } from '@/components/rose';
import { components, getComponent } from '@/content/components';
import { absolute, site } from '@/content/site';

/** The four things a part can say, in the words of the design notes, from the lowest to the highest. */
const postures = [
  { name: 'Recessed', says: 'Fill me.' },
  { name: 'Flush', says: 'I am the page.' },
  { name: 'Raised', says: 'Press me.' },
  { name: 'Floating', says: 'I am temporary.' },
] as const;

/** The dozen that show the most between them. */
const shown = ['button', 'select', 'slider', 'context-menu', 'dialog', 'switch', 'menubar', 'tabs', 'number-field', 'combobox', 'preview-card', 'toast'];

/** All that a page needs. */
const usage = `import '${site.package}/styles.css';
import { Button } from '${site.package}/button';

export default function Page() {
  return <Button variant="primary">Publish</Button>;
}`;

export const metadata = { alternates: { canonical: '/' } };

/** What the site and the library are, in the vocabulary search engines read. */
const about = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', name: site.name, url: absolute('/'), description: site.description, inLanguage: 'en' },
    {
      '@type': 'SoftwareSourceCode',
      name: site.name,
      description: site.description,
      url: absolute('/'),
      codeRepository: site.repository,
      programmingLanguage: ['TypeScript', 'CSS'],
      runtimePlatform: 'React',
      author: { '@type': 'Person', name: site.author.handle, url: site.author.url },
      license: 'https://opensource.org/license/mit',
      isBasedOn: { '@type': 'SoftwareSourceCode', name: 'Base UI', url: 'https://base-ui.com' },
    },
  ],
};

export default function Home() {
  return (
    <main id="content" tabIndex={-1} className="home">
      <JsonLd data={about} />

      <header className="wrap hero">
        <div className="hero-text">
          <h1>
            Base UI,
            <br />
            lightly finished.
          </h1>
          <p>
            A React component library: the {components.length} components of <a href="https://base-ui.com">Base UI</a>,
            with the parts and props you already know, drawn by one stylesheet.
          </p>
          <div className="actions">
            <LinkButton primary href="/docs/quick-start">
              Quick start
            </LinkButton>
            <LinkButton href="/docs/components">Components</LinkButton>
          </div>
        </div>
        <div className="hero-rose">
          <Rose />
          <div className="hero-knobs briar-floating" role="group" aria-label="The finish of this page">
            <Knobs />
          </div>
        </div>
      </header>

      <section className="wrap section" aria-labelledby="components">
        <div className="section-head">
          <h2 id="components">All of Base UI {site.baseUi}</h2>
          <p>
            Same parts, same props, same behaviour. Here are twelve.{' '}
            <Link href="/docs/components">All {components.length} components</Link>
          </p>
        </div>
        <ul className="plates">
          {shown.map((slug) => (
            <li key={slug}>
              <Plate component={getComponent(slug)!} />
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap section" aria-labelledby="studio">
        <div className="section-head">
          <h2 id="studio">A whole app in two files</h2>
          <p>Every control in it is Briar’s. The files place them and draw the print.</p>
        </div>
        <PrintStudio sourceHref="/docs/print-studio#source" />
      </section>

      <section className="wrap section" aria-labelledby="postures">
        <div className="section-head">
          <h2 id="postures">Four postures</h2>
          <p>
            A part is recessed, flush, raised or floating, and most states are a move from one to another.{' '}
            <Link href="/docs/postures">How postures work</Link>
          </p>
        </div>
        <div className="postures">
          {postures.map((posture) => (
            <div key={posture.name} className="posture-kind">
              <i className="disc" data-posture={posture.name} aria-hidden="true" />
              <div>
                <h3>{posture.name}</h3>
                <p>{posture.says}</p>
                <p className="posture-parts">
                  {components
                    .filter((component) => component.posture === posture.name)
                    .map((component, index) => (
                      <span key={component.slug}>
                        {index ? ', ' : ''}
                        <Link href={`/docs/components/${component.slug}`} prefetch={false}>
                          {component.name}
                        </Link>
                      </span>
                    ))}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap section start" aria-labelledby="start">
        <div>
          <h2 id="start">Start</h2>
          <p>
            If you know Base UI, you know Briar: change the package name and import one stylesheet. It is a pre-release
            and is not on npm yet, so for now it runs from <a href={site.repository}>its repository</a>.
          </p>
          <div className="actions">
            <LinkButton primary href="/docs/quick-start">
              Quick start
            </LinkButton>
            <LinkButton href="/docs/principles">Principles</LinkButton>
          </div>
        </div>
        <div>
          <CodeBlock lang="bash" code={`git clone ${site.repository}\ncd Briar\nbun install\nbun run dev`} />
          <CodeBlock code={usage} />
        </div>
      </section>
    </main>
  );
}

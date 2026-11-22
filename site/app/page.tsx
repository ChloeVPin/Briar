import { readFile } from 'node:fs/promises';
import path from 'node:path';
import Link from 'next/link';
import { CodeBlock } from '@/components/code-block';
import { Finish } from '@/components/finish';
import { JsonLd } from '@/components/json-ld';
import { components } from '@/content/components';
import { absolute, site } from '@/content/site';
import { PrintStudio } from '@/recipes/print-studio/print-studio';

/** The four things a part can say, in the words of the design notes. */
const postures = [
  { name: 'Raised', says: 'Press me.' },
  { name: 'Recessed', says: 'Fill me.' },
  { name: 'Floating', says: 'I am temporary.' },
  { name: 'Flush', says: 'I am the page.' },
] as const;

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
      programmingLanguage: ['TypeScript', 'CSS'],
      runtimePlatform: 'React',
      author: { '@type': 'Person', name: site.author.handle, url: site.author.url },
      license: 'https://opensource.org/license/mit',
      isBasedOn: { '@type': 'SoftwareSourceCode', name: 'Base UI', url: 'https://base-ui.com' },
    },
  ],
};

export default async function Home() {
  const source = await readFile(path.join(process.cwd(), 'recipes/print-studio/print-studio.tsx'), 'utf8');
  // The studio's own import lines, so this list cannot drift from the file it describes.
  const imports = source
    .split('\n')
    .filter((line) => line.startsWith('import ') && line.includes('@briar-ui/react'))
    .join('\n');

  return (
    <main id="content" tabIndex={-1} className="home wrap">
      <JsonLd data={about} />
      <header className="intro">
        <h1>Base UI, lightly finished.</h1>
        <p>
          The {components.length} components of Base UI {site.baseUi}, with their parts and props, drawn by one
          stylesheet: raised to press, recessed to fill, floating when temporary.
        </p>
      </header>

      <PrintStudio sourceHref="/docs/print-studio#source" />

      <section className="band" aria-labelledby="finish">
        <div className="band-head">
          <h2 id="finish">The finish is two numbers</h2>
          <p>
            Relief is how strongly light reinforces each part. At zero Briar is flat, and every edge, fill and state is
            still there. Radius is one control’s corner; every other corner is worked out from it.
          </p>
          <p>
            Both are set on this page as you move them. <Link href="/docs/tokens">All the tokens</Link>
          </p>
        </div>
        <Finish />
      </section>

      <section className="band" aria-labelledby="source">
        <div className="band-head">
          <h2 id="source">Read it, then run it</h2>
          <p>
            The studio is one component and one CSS module. The module places things and sizes the film strip. Every
            face, edge, focus ring and pressed state comes from these imports.
          </p>
          <p>Briar is a pre-release and is not on npm. It runs from this repository with two commands.</p>
          <p>
            <Link href="/docs/print-studio#source">Both files</Link> · <Link href="/docs/quick-start">Quick start</Link>
          </p>
        </div>
        <div className="source-pair">
          <CodeBlock code={`import '@briar-ui/react/styles.css';\n\n${imports}`} />
          <CodeBlock lang="bash" code={'bun install\nbun run dev'} />
        </div>
      </section>

      <section className="band" aria-labelledby="components">
        <div className="band-head">
          <h2 id="components">{components.length} components, four postures</h2>
          <p>
            Every part is raised, recessed, floating or flush, and a state is a move from one to another. Each component
            is listed under what its main part says.
          </p>
          <p>
            <Link href="/docs/components">One row each, with a filter</Link> ·{' '}
            <Link href="/docs/postures">The four postures</Link> · <Link href="/docs/principles">Why it looks like this</Link>
          </p>
        </div>
        <div className="postures">
          {postures.map((posture) => (
            <section key={posture.name} aria-labelledby={`posture-${posture.name}`}>
              <h3 id={`posture-${posture.name}`}>{posture.name}</h3>
              <p>{posture.says}</p>
              <ul>
                {components
                  .filter((component) => component.posture === posture.name)
                  .map((component) => (
                    <li key={component.slug}>
                      <Link href={`/docs/components/${component.slug}`} prefetch={false}>
                        {component.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
    </main>
  );
}

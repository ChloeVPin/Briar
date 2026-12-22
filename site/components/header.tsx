import Link from 'next/link';
import { components } from '@/content/components';
import { design, examples, guides } from '@/content/navigation';
import { site } from '@/content/site';
import { FinishButton, MenuButton, SearchButton } from './header-tools';
import { Mark } from './mark';
import { Nav } from './nav';
import { ThemeToggle } from './theme-toggle';

export function Header() {
  return (
    <header className="header">
      <a href="#content" className="skip-link">
        Skip to content
      </a>
      <div className="wrap header-row">
        <Link href="/" className="wordmark">
          <Mark />
          {site.name}
        </Link>
        <Nav repository={site.repository} />
        <div className="header-tools">
          <SearchButton />
          <FinishButton />
          <ThemeToggle />
          <MenuButton />
        </div>
      </div>
    </header>
  );
}

const columns = [
  { title: 'Guides', places: guides },
  { title: 'Design', places: design },
  { title: 'Examples', places: examples },
  {
    title: 'For programs',
    places: [
      { href: '/llms.txt', label: 'llms.txt' },
      { href: '/llms-full.txt', label: 'llms-full.txt' },
      { href: '/sitemap.xml', label: 'Sitemap' },
      { href: '/humans.txt', label: 'humans.txt' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-about">
          <Link href="/" className="wordmark">
            <Mark />
            {site.name}
          </Link>
          <p>{site.tagline}</p>
          <p>
            All {components.length} components of Base UI {site.baseUi}, with one stylesheet. Pre-release: it runs from
            its repository and is not on npm yet.
          </p>
        </div>
        <nav aria-label="Footer">
          {columns.map((column) => (
            <div key={column.title}>
              <h2>{column.title}</h2>
              <ul>
                {column.places.map((place) => (
                  <li key={place.href}>
                    {/* The text files are not pages, so they are plain links and are not routed. */}
                    {place.href.includes('.') ? (
                      <a href={place.href}>{place.label}</a>
                    ) : (
                      <Link href={place.href} prefetch={false}>
                        {place.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="wrap footer-row">
        <span>
          Behaviour and accessibility by <a href="https://base-ui.com">Base UI</a>. Set in{' '}
          <a href="https://allo.joshpuckett.me">Allo</a> by Josh Puckett. Default icons from{' '}
          <a href="https://iconmcp.com">IconMCP</a>.
        </span>
        <a href={site.repository}>GitHub</a>
        <a href={site.author.url} rel="me">
          {site.author.handle}
        </a>
      </div>
    </footer>
  );
}

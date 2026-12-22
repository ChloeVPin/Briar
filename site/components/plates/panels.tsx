import type { CSSProperties, ReactNode } from 'react';
import { ChevronDownIcon, ChevronRightIcon } from '@briar-ui/react/icons';

const block: CSSProperties = { display: 'block' };

/** Text in these has two voices: a name, and what is said of it. */
const strong: CSSProperties = { ...block, fontWeight: 500 };
const quiet: CSSProperties = { ...block, color: 'var(--briar-ink-2)' };

const Item = ({ title, children }: { title: string; children?: ReactNode }) => (
  <span className="briar-accordion-item">
    <span className="briar-disclosure briar-accordion-trigger" data-panel-open={children ? '' : undefined}>
      <ChevronRightIcon className="briar-disclosure-chevron" />
      {title}
    </span>
    {children && (
      <span className="briar-disclosure-panel briar-accordion-panel" style={block}>
        {children}
      </span>
    )}
  </span>
);

const Link = ({ title, children }: { title: string; children: ReactNode }) => (
  <span className="briar-navigation-menu-link">
    <span style={strong}>{title}</span>
    <span style={quiet}>{children}</span>
  </span>
);

const Fact = ({ name, children }: { name: string; children: ReactNode }) => (
  <span style={{ flex: 1, whiteSpace: 'nowrap' }}>
    <span style={quiet}>{name}</span>
    <span style={strong}>{children}</span>
  </span>
);

const people = [
  /* The whole delta is a smudge at this size. One bend of the river is a picture. */
  { name: 'Ada Park', role: 'Editor', photo: 'delta', crop: { objectPosition: '90%', scale: 2, transformOrigin: '60% 100%' } },
  { name: 'Noor Haddad', role: 'Photographer', photo: 'dunes' },
  { name: 'Tomas Lind', role: 'Printer' },
];

export const panels: Record<string, () => ReactNode> = {
  accordion: () => (
    <span className="briar-accordion" style={{ inlineSize: '13rem' }}>
      <Item title="Subscriptions" />
      <Item title="Delivery">Posted the week it is printed.</Item>
      <Item title="Back issues" />
    </span>
  ),

  avatar: () => (
    <span style={{ display: 'grid', gap: '0.75rem', lineHeight: '1rem' }}>
      {people.map(({ name, role, photo, crop }) => (
        <span key={name} style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
          <span className="briar-avatar">
            {photo ? (
              <img className="briar-avatar-image" src={`/earth-studies/${photo}-thumb.webp`} alt="" loading="lazy" style={crop} />
            ) : (
              <span className="briar-avatar-fallback">TL</span>
            )}
          </span>
          <span>
            <span style={strong}>{name}</span>
            <span style={quiet}>{role}</span>
          </span>
        </span>
      ))}
    </span>
  ),

  collapsible: () => (
    <span className="briar-collapsible" style={{ inlineSize: '11.5rem' }}>
      <span className="briar-disclosure briar-collapsible-trigger" data-panel-open="">
        <ChevronRightIcon className="briar-disclosure-chevron" />
        In this issue
      </span>
      <span className="briar-disclosure-panel briar-collapsible-panel" style={{ ...block, paddingBlockEnd: '0.25rem' }}>
        {[
          ['Letters', 4],
          ['Dry stone walls', 12],
          ['Above the tree line', 28],
          ['Index', 62],
        ].map(([title, page]) => (
          <span key={title} style={{ display: 'flex', justifyContent: 'space-between' }}>
            {title}
            <span>{page}</span>
          </span>
        ))}
      </span>
    </span>
  ),

  /* Centred by its panel. The bar is wider, but only by the padding at its end. */
  'navigation-menu': () => (
    <span style={{ display: 'grid', justifyItems: 'start', gap: '0.25rem', inlineSize: '12rem' }}>
      <span className="briar-navigation-menu-list">
        <span className="briar-control briar-raised briar-navigation-menu-trigger" data-variant="ghost" data-popup-open="">
          Issues
          <span className="briar-navigation-menu-icon">
            <ChevronDownIcon />
          </span>
        </span>
        {['About', 'Shop'].map((title) => (
          <span key={title} className="briar-navigation-menu-item">
            <span className="briar-navigation-menu-link">{title}</span>
          </span>
        ))}
      </span>
      <span className="briar-floating briar-navigation-menu-popup">
        <span className="briar-navigation-menu-content" style={block}>
          <Link title="Spring">Rivers, seen from orbit</Link>
          <Link title="Summer">High ground, on foot</Link>
        </span>
      </span>
    </span>
  ),

  /* Half way down an index is L and M. The first line and the last are cut through, so there is more both ways. */
  'scroll-area': () => (
    <span
      className="briar-scroll-area"
      style={{
        position: 'relative',
        inlineSize: '11rem',
        blockSize: '7.5rem',
        border: '1px solid var(--briar-edge)',
        borderRadius: 'var(--briar-radius)',
      }}
    >
      <span className="briar-scroll-area-viewport" style={{ ...block, overflow: 'hidden' }}>
        <span
          className="briar-scroll-area-content"
          style={{ display: 'grid', marginBlockStart: '-0.75rem', paddingInline: '0.75rem', lineHeight: '1.5rem' }}
        >
          <span>Lapwing, 31</span>
          <span>Larch, 30</span>
          <span>Lichen, 14–17</span>
          <span>Limestone, 13, 22</span>
          <span>Merlin, 31, 50</span>
          <span>Moss, 16, 26</span>
        </span>
      </span>
      <span
        className="briar-scroll-area-scrollbar"
        data-scrolling=""
        style={{ position: 'absolute', insetBlock: 0, insetInlineEnd: 0, alignItems: 'center' }}
      >
        <span className="briar-scroll-area-thumb" style={{ blockSize: '2.5rem' }} />
      </span>
    </span>
  ),

  separator: () => (
    <span style={{ display: 'grid', gap: '0.75rem', inlineSize: '13rem' }}>
      <span style={{ display: 'flex', gap: '1rem' }}>
        <Fact name="Pages">64</Fact>
        <span className="briar-separator" data-orientation="vertical" />
        <Fact name="Size">170 × 240 mm</Fact>
      </span>
      <span className="briar-separator" />
      <span style={{ display: 'flex', gap: '1rem' }}>
        <Fact name="Paper">Uncoated</Fact>
        <span className="briar-separator" data-orientation="vertical" />
        <Fact name="Copies">3,000</Fact>
      </span>
    </span>
  ),

  tabs: () => (
    <span className="briar-tabs" style={{ inlineSize: '13rem' }}>
      <span className="briar-tabs-list">
        <span className="briar-tabs-tab">Essays</span>
        <span className="briar-tabs-tab" data-active="">
          Walks
          {/* Inside its tab, the mark is as wide as the tab, and nothing has to be measured. */}
          <span
            className="briar-tabs-indicator"
            style={{ '--active-tab-width': '100%', '--active-tab-left': '0px' } as CSSProperties}
          />
        </span>
        <span className="briar-tabs-tab">Letters</span>
      </span>
      <span className="briar-tabs-panel" style={{ ...block, paddingBlock: '0.75rem 0.625rem' }}>
        <span style={strong}>Above the tree line</span>
        <span style={quiet}>Eleven miles, up by the stream and home along the wall.</span>
      </span>
    </span>
  ),
};

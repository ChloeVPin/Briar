'use client';

import { Tabs } from '@briar-ui/react/tabs';

const sections = [
  { name: 'Essays', title: 'Rivers, seen from orbit', page: 4, picture: 'delta' },
  { name: 'Walks', title: 'Above the tree line', page: 28, picture: 'fans' },
  { name: 'Letters', title: 'More about sand', page: 62, picture: 'dunes' },
];

export default function TabsDemo() {
  return (
    <Tabs.Root defaultValue="Walks" style={{ width: 'min(20rem, 100%)' }}>
      <Tabs.List aria-label="Sections">
        {sections.map(({ name }) => (
          <Tabs.Tab key={name} value={name}>
            {name}
          </Tabs.Tab>
        ))}
        <Tabs.Indicator />
      </Tabs.List>
      {sections.map(({ name, title, page, picture }) => (
        <Tabs.Panel key={name} value={name} style={{ paddingTop: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <img src={`/earth-studies/${picture}-thumb.webp`} alt="" width={100} />
            <div>
              <strong>{title}</strong>
              <div>Page {page}</div>
            </div>
          </div>
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  );
}

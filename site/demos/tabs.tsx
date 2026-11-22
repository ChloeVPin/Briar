'use client';

import { Tabs } from '@briar-ui/react/tabs';

export default function TabsDemo() {
  return (
    <Tabs.Root defaultValue="overview" style={{ inlineSize: '18rem' }}>
      <Tabs.List>
        <Tabs.Tab value="overview">Overview</Tabs.Tab>
        <Tabs.Tab value="activity">Activity</Tabs.Tab>
        <Tabs.Tab value="settings">Settings</Tabs.Tab>
        <Tabs.Indicator />
      </Tabs.List>
      <Tabs.Panel value="overview" style={{ paddingBlockStart: '0.75rem' }}>
        Three open tasks.
      </Tabs.Panel>
      <Tabs.Panel value="activity" style={{ paddingBlockStart: '0.75rem' }}>
        Nothing new today.
      </Tabs.Panel>
      <Tabs.Panel value="settings" style={{ paddingBlockStart: '0.75rem' }}>
        Visible to your team.
      </Tabs.Panel>
    </Tabs.Root>
  );
}

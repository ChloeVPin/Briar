'use client';

import { Autocomplete } from '@briar-ui/react/autocomplete';

const tags = ['accessibility', 'animation', 'colour', 'forms', 'layout', 'motion', 'tokens', 'typography'];

export default function AutocompleteDemo() {
  return (
    <Autocomplete.Root items={tags}>
      <Autocomplete.InputGroup>
        <Autocomplete.Input placeholder="Add a tag" aria-label="Tag" />
        <Autocomplete.Clear />
      </Autocomplete.InputGroup>
      <Autocomplete.Portal>
        <Autocomplete.Positioner>
          <Autocomplete.Popup>
            <Autocomplete.Empty>No tag by that name.</Autocomplete.Empty>
            <Autocomplete.List>
              {(tag: string) => (
                <Autocomplete.Item key={tag} value={tag}>
                  {tag}
                </Autocomplete.Item>
              )}
            </Autocomplete.List>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  );
}

'use client';

import { useState, type ReactNode } from 'react';
import { Button } from '@briar-ui/react/button';
import { Input } from '@briar-ui/react/input';

type Item = { slug: string; text: string; plate: ReactNode };

/** In a name a word counts anywhere. In the rest it counts from its start, or `form` would find `performs`. */
const says = (item: Item, word: string) => item.slug.includes(word) || ` ${item.text}`.includes(` ${word}`);

/** Every component on one screen, in the order of the alphabet, and a field that narrows them down. */
export function ComponentIndex({ items }: { items: Item[] }) {
  const [query, setQuery] = useState('');
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = items.filter((item) => words.every((word) => says(item, word)));
  return (
    <div className="index">
      <div className="index-filter">
        <Input
          id="index-query"
          type="search"
          data-size="lg"
          aria-label="Filter components"
          placeholder="Filter by name or use"
          autoComplete="off"
          spellCheck={false}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <p role="status">{words.length ? `${results.length} of ${items.length}` : null}</p>
      </div>
      {results.length ? (
        <ul className="plates">
          {results.map((item) => (
            <li key={item.slug}>{item.plate}</li>
          ))}
        </ul>
      ) : (
        <div className="index-empty">
          <p>No component matches “{query.trim()}”.</p>
          <Button
            onClick={() => {
              setQuery('');
              document.getElementById('index-query')?.focus();
            }}
          >
            Clear filter
          </Button>
        </div>
      )}
    </div>
  );
}

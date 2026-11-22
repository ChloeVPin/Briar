'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@briar-ui/react/button';
import { Input } from '@briar-ui/react/input';

type Item = { slug: string; name: string; summary: string; posture: string };

/** Every component on one screen, a row each, in the order of the alphabet. */
export function Catalog({ items }: { items: Item[] }) {
  const [query, setQuery] = useState('');
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = items.filter((item) => {
    const text = `${item.name} ${item.summary} ${item.posture}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
  return (
    <div className="catalog">
      <div className="catalog-filter">
        <Input
          id="catalog-query"
          type="search"
          aria-label="Filter components"
          placeholder="Filter by name, use or posture"
          autoComplete="off"
          spellCheck={false}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <p role="status">
          {results.length === items.length ? `${items.length} components` : `${results.length} of ${items.length}`}
        </p>
      </div>
      {results.length ? (
        <ul className="catalog-list">
          {results.map((item) => (
            <li key={item.slug}>
              <Link href={`/docs/components/${item.slug}`} prefetch={false}>
                <strong>{item.name}</strong>
                <span>{item.summary}</span>
                <small>{item.posture}</small>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="catalog-empty">
          <p>No component matches “{query.trim()}”.</p>
          <Button
            onClick={() => {
              setQuery('');
              document.getElementById('catalog-query')?.focus();
            }}
          >
            Clear filter
          </Button>
        </div>
      )}
    </div>
  );
}

'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Dialog } from '@briar-ui/react/dialog';
import { Input } from '@briar-ui/react/input';
import { SearchIcon } from '@briar-ui/react/icons';
import { sections, type Place } from '@/content/navigation';

function search(term: string) {
  const words = term.toLowerCase().split(/\s+/).filter(Boolean);
  return sections
    .map((section) => ({
      title: section.title,
      places: section.places.filter((place) => {
        const text = `${place.label} ${place.hint ?? ''}`.toLowerCase();
        return words.every((word) => text.includes(word));
      }),
    }))
    .filter((section) => section.places.length);
}

/**
 * Find any page by name. Focus stays in the field: the arrow keys move a mark through
 * the results and Enter opens the marked one, so typing is never interrupted.
 */
export function Finder() {
  const [open, setOpen] = useState(false);
  const [shortcut, setShortcut] = useState('Ctrl K');
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const listId = useId();
  const router = useRouter();

  const groups = search(query);
  const flat: Place[] = groups.flatMap((group) => group.places);
  const marked = flat[Math.min(active, flat.length - 1)];

  useEffect(() => {
    setShortcut(/Mac|iPhone|iPad/.test(navigator.platform) ? '⌘K' : 'Ctrl K');
    const handle = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((current) => !current);
      }
    };
    document.addEventListener('keydown', handle);
    return () => document.removeEventListener('keydown', handle);
  }, []);

  // Keep the marked row in view when the arrow keys move it past the edge of the list.
  useEffect(() => {
    list.current?.querySelector('[data-marked]')?.scrollIntoView({ block: 'nearest' });
  }, [active, query]);

  function change(next: boolean) {
    setOpen(next);
    if (next) {
      setQuery('');
      setActive(0);
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={change}>
      <Dialog.Trigger className="finder-trigger" aria-label="Search the docs" aria-keyshortcuts="Control+K Meta+K">
        <SearchIcon />
        <span>Search</span>
        <kbd>{shortcut}</kbd>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup className="finder" initialFocus={input}>
          <div className="sheet-head">
            <Dialog.Title>Search the docs</Dialog.Title>
            <Dialog.Close data-size="sm">Close</Dialog.Close>
          </div>
          <Input
            ref={input}
            type="search"
            role="combobox"
            aria-label="Search by name or by what it does"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={marked ? `${listId}-${marked.href}` : undefined}
            aria-autocomplete="list"
            autoComplete="off"
            spellCheck={false}
            placeholder="Button, relief, a menu at the pointer…"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                event.preventDefault();
                if (!flat.length) return;
                const step = event.key === 'ArrowDown' ? 1 : -1;
                setActive((current) => (Math.min(current, flat.length - 1) + step + flat.length) % flat.length);
              } else if (event.key === 'Enter' && marked) {
                event.preventDefault();
                setOpen(false);
                router.push(marked.href);
              }
            }}
          />
          <div className="finder-results" id={listId} role="listbox" aria-label="Results" ref={list}>
            {groups.map((group) => (
              <div role="group" aria-labelledby={`${listId}-${group.title}`} key={group.title}>
                <h3 id={`${listId}-${group.title}`}>{group.title}</h3>
                {group.places.map((place) => (
                  <Link
                    key={place.href}
                    href={place.href}
                    prefetch={false}
                    id={`${listId}-${place.href}`}
                    role="option"
                    aria-selected={place === marked}
                    data-marked={place === marked ? '' : undefined}
                    tabIndex={-1}
                    onClick={() => setOpen(false)}
                    onPointerMove={() => setActive(flat.indexOf(place))}
                  >
                    <strong>{place.label}</strong>
                    <span>{place.hint}</span>
                  </Link>
                ))}
              </div>
            ))}
          </div>
          <p className="finder-status" role="status">
            {flat.length ? `${flat.length} ${flat.length === 1 ? 'page' : 'pages'}` : 'Nothing by that name.'}
          </p>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

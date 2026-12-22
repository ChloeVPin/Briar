'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Dialog } from '@briar-ui/react/dialog';
import { Input } from '@briar-ui/react/input';
import { search } from '@/lib/search';
import { arrive } from './arrival';
import type { Opened } from './header-tools';

/**
 * Find any page by name. Focus stays in the field: the arrow keys move a mark through
 * the results and Enter opens the marked one, so typing is never interrupted.
 */
export function Finder({ button, open, onOpenChange }: Opened) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Results button={button} onLeave={() => onOpenChange(false)} />
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/** Mounted while the dialog is open, so each search starts empty. */
function Results({ button, onLeave }: { button: Opened['button']; onLeave: () => void }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const popup = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const left = useRef(false);
  const id = useId();
  const router = useRouter();

  const groups = search(query);
  const places = groups.flatMap((group) => group.places);
  const marked = places[active];

  function leave() {
    left.current = true;
    onLeave();
  }

  // A phone's keyboard covers the page without resizing it. Only this knows what it leaves.
  useEffect(() => {
    const view = window.visualViewport;
    if (!view) return;
    const fit = () => popup.current?.style.setProperty('--visible', `${view.height * view.scale}px`);
    fit();
    view.addEventListener('resize', fit);
    return () => view.removeEventListener('resize', fit);
  }, []);

  return (
    <Dialog.Popup
      ref={popup}
      className="finder"
      data-size="lg"
      initialFocus={field}
      finalFocus={() => (left.current ? arrive() : button.current)}
    >
      <Dialog.Title className="sr-only">Search the docs</Dialog.Title>
      <div className="finder-field">
        <Input
          ref={field}
          role="combobox"
          aria-label="Search the docs by name or by what a thing does"
          aria-expanded="true"
          aria-controls={id}
          aria-activedescendant={id + marked.href}
          aria-autocomplete="list"
          autoComplete="off"
          autoCorrect="off"
          enterKeyHint="go"
          spellCheck={false}
          placeholder="Search the docs"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
            list.current?.scrollTo(0, 0);
          }}
          onKeyDown={(event) => {
            // These keys choose a word first, where one is written in more than one step.
            if (event.nativeEvent.isComposing) return;
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
              event.preventDefault();
              const next = (active + (event.key === 'ArrowDown' ? 1 : places.length - 1)) % places.length;
              setActive(next);
              document.getElementById(id + places[next].href)?.scrollIntoView({ block: 'nearest' });
            } else if (event.key === 'Enter') {
              event.preventDefault();
              leave();
              router.push(marked.href);
            }
          }}
        />
        <Dialog.Close data-variant="ghost">Close</Dialog.Close>
      </div>
      <div
        className="finder-results"
        id={id}
        role="listbox"
        aria-label="Results"
        ref={list}
        // A list that scrolls would be a stop of its own.
        tabIndex={-1}
        // Pressing in the list would take focus from the field.
        onMouseDown={(event) => event.preventDefault()}
      >
        {groups.map((group, index) => (
          <div role="group" aria-labelledby={id + index} key={group.title}>
            <p id={id + index} role="presentation">
              {group.title}
            </p>
            {group.places.map((place) => (
              <Link
                key={place.href}
                href={place.href}
                prefetch={false}
                id={id + place.href}
                role="option"
                aria-selected={place === marked}
                data-marked={place === marked ? '' : undefined}
                data-described={place.rank > 1 ? '' : undefined}
                tabIndex={-1}
                onClick={leave}
                onPointerMove={() => setActive(places.indexOf(place))}
              >
                {place.label} <span>{place.hint?.replace(/\.$/, '')}</span>
              </Link>
            ))}
          </div>
        ))}
      </div>
      <p className="sr-only" role="status">
        {marked.rank === Infinity ? groups[0].title : `${places.length} ${places.length === 1 ? 'page' : 'pages'}`}
      </p>
    </Dialog.Popup>
  );
}

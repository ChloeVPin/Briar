'use client';

import { useEffect, useRef, useState, type ComponentType, type ReactNode, type RefObject } from 'react';
import { Button } from '@briar-ui/react/button';
import { SearchIcon } from '@briar-ui/react/icons';

/** What a button in the header opens. It is given the button, for its place and for the focus. */
export interface Opened {
  button: RefObject<HTMLButtonElement | null>;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type Load = () => Promise<ComponentType<Opened>>;

/**
 * A page that was left open while the site was published again asks for files that are gone.
 * If the site still answers, loading the page again gives it the names of the new ones.
 */
const renew = () => fetch(location.href, { method: 'HEAD', cache: 'no-store' }).then(({ ok }) => ok && location.reload(), () => {});

/**
 * A button, and what it opens. That is fetched when someone reaches for the button, so a page
 * that is only read does not carry it. Without a connection nothing opens, and the next press
 * tries again.
 */
function Opener({
  button,
  load,
  className,
  label,
  shortcuts,
  children,
}: {
  button: RefObject<HTMLButtonElement | null>;
  load: Load;
  className: string;
  /** What it is called where its words are hidden. */
  label?: string;
  shortcuts?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [Popup, setPopup] = useState<ComponentType<Opened>>();
  const [ready, setReady] = useState(false);
  // What is open from its first moment is there at once. To arrive, it has to be shut before.
  useEffect(() => setReady(Boolean(Popup)), [Popup]);
  const reach = (pressed: boolean) => {
    if (Popup) return;
    load().then(
      (popup) => setPopup(() => popup),
      () => {
        setOpen(false);
        if (pressed) renew();
      },
    );
  };
  return (
    <>
      <Button
        ref={button}
        className={className}
        aria-label={label}
        aria-keyshortcuts={shortcuts}
        aria-haspopup="dialog"
        aria-expanded={open}
        data-popup-open={open ? '' : undefined}
        onPointerEnter={() => reach(false)}
        onFocus={() => reach(false)}
        onClick={() => {
          reach(true);
          setOpen(!open);
        }}
      >
        {children}
      </Button>
      {Popup ? <Popup button={button} open={open && ready} onOpenChange={setOpen} /> : null}
    </>
  );
}

const loadFinder: Load = () => import('./finder').then((file) => file.Finder);
const loadFinish: Load = () => import('./finish-popup').then((file) => file.FinishPopup);
const loadMenu: Load = () => import('./site-menu').then((file) => file.SiteMenu);

export function SearchButton() {
  const button = useRef<HTMLButtonElement>(null);
  const [shortcut, setShortcut] = useState('Ctrl K');

  useEffect(() => {
    setShortcut(/Mac|iPhone|iPad/.test(navigator.platform) ? '⌘K' : 'Ctrl K');
    const handle = (event: KeyboardEvent) => {
      // The first of the two keys is a reach for the button, and the second is a press.
      if (event.key === 'Meta' || event.key === 'Control') loadFinder().catch(() => {});
      else if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        button.current?.click();
      }
    };
    document.addEventListener('keydown', handle);
    return () => document.removeEventListener('keydown', handle);
  }, []);

  return (
    <Opener button={button} load={loadFinder} className="finder-trigger" label="Search the docs" shortcuts="Control+K Meta+K">
      <SearchIcon />
      <span>Search</span>
      <kbd>{shortcut}</kbd>
    </Opener>
  );
}

export function FinishButton() {
  const button = useRef<HTMLButtonElement>(null);
  return (
    <Opener button={button} load={loadFinish} className="finish-trigger" label="Finish">
      <i className="knobs-swatch" />
      <span>Finish</span>
    </Opener>
  );
}

/** Below the width where the rail fits, every page opens from the header. */
export function MenuButton() {
  const button = useRef<HTMLButtonElement>(null);
  return (
    <Opener button={button} load={loadMenu} className="menu-trigger">
      Menu
    </Opener>
  );
}

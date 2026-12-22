'use client';

import { useEffect, useRef, useState } from 'react';
import { keepInSight } from '@/lib/keep-in-sight';

/** How far down the window a heading counts as reached, in rem: where a link to it leaves it, and its own height. */
const LINE = 8;

/** A heading of the article, or a part in the reference of a component. */
export type Section = { id: string; title: string; part?: boolean };

/** What is on the page, beside it. The section being read is marked. */
export function ArticleContents({ sections }: { sections: Section[] }) {
  const nav = useRef<HTMLElement>(null);
  const end = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState<string>();

  useEffect(() => {
    // A link to a part leads to the whole of it. What is watched is its name, at the top.
    const headings = sections.map(({ id }) => {
      const place = document.getElementById(id)!;
      return place.querySelector('h3') ?? place;
    });
    const passed = new Set<Element | null>();
    function mark() {
      const reached = sections.filter((_, index) => passed.has(headings[index]));
      // At the end of the page, sections too short to reach the line count too: the one that was asked for, or the last.
      const left = passed.has(end.current) && scrollY > 0 ? sections.slice(reached.length) : [];
      setCurrent((left.find(({ id }) => location.hash === `#${id}`) ?? left.at(-1) ?? reached.at(-1))?.id);
    }

    // What is watched is all of the page below the line, however long, so a heading that is
    // jumped over is noticed as well as one that is scrolled past.
    const line = LINE * parseFloat(getComputedStyle(document.documentElement).fontSize);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) passed.delete(target);
          else passed.add(target);
        }
        mark();
      },
      { rootMargin: `${-line}px 0px 9999999px` },
    );
    for (const target of [...headings, end.current!]) observer.observe(target);
    addEventListener('hashchange', mark);
    return () => {
      observer.disconnect();
      removeEventListener('hashchange', mark);
    };
  }, [sections]);

  useEffect(() => keepInSight(nav.current, 2, 2), [current]);

  return (
    <>
      {/* It crosses the line when the page can scroll no further. */}
      <i ref={end} className="toc-end" style={{ insetBlockEnd: `calc(100dvh - ${LINE}rem + 2px)` }} aria-hidden="true" />
      <nav ref={nav} className="toc" aria-label="On this page">
        {/* Its name says this already. */}
        <strong aria-hidden="true">On this page</strong>
        <ul>
          {sections.map(({ id, title, part }) => (
            <li key={id}>
              <a href={`#${id}`} className={part ? 'toc-part' : undefined} aria-current={id === current ? 'true' : undefined}>
                {title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

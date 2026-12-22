import Link from 'next/link';
import type { Component } from '@/content/components';
import { plates } from './plates';

/**
 * A component, drawn at its real size on a tray, and the way to its page. The drawing is
 * for the eye only: a reader is told the name, and what the component is. `before` is what
 * else the link has to say where what is beside it cannot be seen.
 */
export function Plate({ component, before }: { component: Component; before?: string }) {
  const Drawing = plates[component.slug];
  return (
    <Link className="plate" href={`/docs/components/${component.slug}`} prefetch={false}>
      <span className="plate-tray" aria-hidden="true" inert>
        <Drawing />
      </span>
      <span className="plate-name">
        {before ? <span className="sr-only">{before}: </span> : null}
        <strong>{component.name}</strong>
        <span className="sr-only">, </span>
        <small>{component.posture}</small>
      </span>
    </Link>
  );
}

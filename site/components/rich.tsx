import Link from 'next/link';
import { spans } from '@/content/doc';

/** A line of text with its marks drawn: code, strong, emphasis and links. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {spans(text).map((span, index) => {
        if (span.kind === 'code') return <code key={index}>{span.text}</code>;
        if (span.kind === 'strong') return <strong key={index}>{span.text}</strong>;
        if (span.kind === 'em') return <em key={index}>{span.text}</em>;
        if (span.kind === 'link') {
          const label = <Rich text={span.text} />;
          // A link out of the site is a plain anchor. One inside it is routed.
          return span.href.startsWith('/') || span.href.startsWith('#') ? (
            <Link key={index} href={span.href} prefetch={false}>
              {label}
            </Link>
          ) : (
            <a key={index} href={span.href}>
              {label}
            </a>
          );
        }
        return span.text;
      })}
    </>
  );
}

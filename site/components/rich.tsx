import Link from 'next/link';
import { spans } from '@/content/doc';

/** Longer than this, a word of code does not fit a line of the narrowest phone. */
const LINE = 29;

/** Code breaks at its spaces and nowhere else, so that a name is not cut at a hyphen. */
function Code({ text }: { text: string }) {
  if (text.length <= LINE && !text.includes(' ')) return <code className="unbroken">{text}</code>;
  return (
    <code>
      {text.split(/( )/).map((word, index) =>
        word.length > 1 && word.length <= LINE ? (
          <span key={index} className="unbroken">
            {word}
          </span>
        ) : (
          word
        ),
      )}
    </code>
  );
}

/** A figure stays on the line its unit is on, and both sides of a multiplication on one line. */
const joined = (text: string) => text.replace(/(?<=\d) (?=ms\b)|(?<=^|\S) (?=×)|(?<=×) /g, '\u00a0');

/** A line of text with its marks drawn: code, strong, emphasis and links. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {spans(text).map((span, index) => {
        if (span.kind === 'code') return <Code key={index} text={span.text} />;
        if (span.kind === 'strong') return <strong key={index}>{span.text}</strong>;
        if (span.kind === 'em') return <em key={index}>{span.text}</em>;
        if (span.kind === 'link') {
          const label = <Rich text={span.text} />;
          // Only a page of this site is routed. The browser goes to a place on this page, and
          // takes the keyboard there. A file has a dot in its name, and no page has.
          return span.href.startsWith('/') && !span.href.includes('.') ? (
            <Link key={index} href={span.href} prefetch={false}>
              {label}
            </Link>
          ) : (
            <a key={index} href={span.href}>
              {label}
            </a>
          );
        }
        return joined(span.text);
      })}
    </>
  );
}

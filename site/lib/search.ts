import { guides, sections, type Place } from '@/content/navigation';

/** 0: the name starts with it. 1: the name holds it. 2: it is another name for the thing. 3: the sentence says it. */
function rank({ label, hint, also }: Place, typed: string) {
  const name = label.toLowerCase();
  if (name.startsWith(typed)) return 0;
  const words = typed.split(/\s+/);
  if (words.every((word) => name.includes(word))) return 1;
  // One or two letters are in nearly every sentence. With more, a word counts from its
  // start, or `form` would find `performs`.
  const has = (text = '') => typed.length > 2 && words.every((word) => name.includes(word) || ` ${text}`.toLowerCase().includes(` ${word}`));
  return has(also) ? 2 : has(hint) ? 3 : Infinity;
}

const everything = guides.find((place) => place.href === '/docs/components')!;

/** The pages that answer, the best first, each under its kind. Before anything is typed, the guides. */
export function search(query: string) {
  // The site says `colour`. Most people type `color`.
  const typed = query.trim().toLowerCase().replace(/colors?\b/, 'colour');
  const found = (typed ? sections : sections.slice(0, 1))
    .map(({ title, places }) => ({
      title,
      places: places
        .map((place) => ({ ...place, rank: rank(place, typed) }))
        .filter((place) => place.rank < Infinity)
        .sort((a, b) => a.rank - b.rank),
    }))
    .filter(({ places }) => places.length)
    .sort((a, b) => a.places[0].rank - b.places[0].rank);
  return found.length ? found : [{ title: 'Nothing matches that.', places: [{ ...everything, rank: Infinity }] }];
}

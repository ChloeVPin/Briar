import { MARK_GRID, MARK_PATH } from '@/content/brand';

/** The briar rose, in the colour of the text beside it. Drawn from the geometry in content/brand.ts. */
export function Mark() {
  return (
    <svg viewBox={`0 0 ${MARK_GRID} ${MARK_GRID}`} aria-hidden="true">
      <path fill="currentColor" d={MARK_PATH} />
    </svg>
  );
}

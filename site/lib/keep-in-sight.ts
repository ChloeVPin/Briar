/**
 * A list longer than the window scrolls by itself. When the current link is out of sight in
 * it, or has fewer rows than these over or under it, the list goes to it.
 */
export function keepInSight(list: HTMLElement | null, over: number, under: number) {
  const link = list?.querySelector<HTMLElement>('[aria-current]');
  if (!list || !link) return;
  const top = link.offsetTop - list.scrollTop;
  const row = link.offsetHeight;
  if (top < row * over || top > list.clientHeight - row * (under + 1)) list.scrollTop = link.offsetTop - list.clientHeight / 2;
}

import * as React from 'react';

/** The posture classes of a control you press, and of one you fill. */
export const RAISED = 'briar-control briar-raised';
export const RECESSED = 'briar-control briar-recessed';

/** Distance in px between a trigger and the popup that hangs from it. */
export const POPUP_GAP = 4;

/** A tooltip stands a little further off, so it does not read as attached. */
export const TOOLTIP_GAP = 6;

type Props = Record<string, unknown>;
type ClassName = string | ((state: never) => string | undefined) | undefined;

export interface StyledOptions {
  /**
   * Classes that dress the part as a control. They are dropped when the caller supplies
   * `render`: if you bring your own element, Briar does not dress it for you.
   */
  posture?: string;
  /**
   * Props used when the caller leaves them undefined: a default icon as `children`, a
   * default `sideOffset`. Anything the caller passes wins. A function is called as a hook.
   */
  defaults?: Props | (() => Props);
  /** Glyphs that stand before and after whatever children the caller passes. */
  before?: React.ReactNode;
  after?: React.ReactNode;
  /** A hook that takes the caller's ref and returns the one to attach. */
  attach?: (ref: React.Ref<HTMLElement>) => React.Ref<HTMLElement>;
}

/**
 * Wraps a Base UI part so it carries Briar's class names. Props, refs, `render` and
 * state-function `className` all pass through untouched.
 */
export function styled<C extends React.ElementType>(Component: C, className: string, options: StyledOptions = {}): C {
  const { posture, defaults, before, after, attach } = options;
  const Styled = React.forwardRef<HTMLElement, Props>(function Styled(props, ref) {
    const base = posture && props.render == null ? `${posture} ${className}` : className;
    const own = props.className as ClassName;
    const join = (extra?: string) => (extra ? `${base} ${extra}` : base);
    const merged: Props = {
      ...props,
      ref: attach ? attach(ref) : ref,
      className: typeof own === 'function' ? (state: never) => join(own(state)) : join(own),
    };
    const fallbacks = typeof defaults === 'function' ? defaults() : defaults;
    for (const key in fallbacks) if (merged[key] === undefined) merged[key] = fallbacks[key];
    const children = before || after ? [before, props.children as React.ReactNode, after] : [];
    return React.createElement(Component as React.ElementType, merged, ...children);
  });
  Styled.displayName = `Briar(${className})`;
  return Styled as unknown as C;
}

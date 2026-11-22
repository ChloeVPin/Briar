import * as React from 'react';

type ClassNameProp = string | ((state: never) => string | undefined) | undefined;

function join(base: string, className: ClassNameProp): ClassNameProp {
  if (typeof className === 'function') {
    return (state: never) => {
      const extra = className(state);
      return extra ? `${base} ${extra}` : base;
    };
  }
  return className ? `${base} ${className}` : base;
}

interface StyledProps {
  className?: ClassNameProp;
  render?: unknown;
  [key: string]: unknown;
}

export interface StyledOptions {
  /**
   * Classes that dress the part as a control (`briar-control briar-raised` and so on).
   * They are dropped when the caller supplies `render`: if you bring your own element,
   * Briar does not dress it for you.
   */
  posture?: string;
  /**
   * Props used when the caller leaves them undefined. This is how Briar supplies a
   * default icon as `children`, or a default `sideOffset`. Anything the caller passes
   * wins.
   */
  defaults?: Record<string, unknown>;
}

/**
 * Wraps a Base UI part so it carries Briar's class names. Props, refs, `render` and
 * state-function `className` all pass through untouched.
 */
export function styled<C extends React.ElementType>(Component: C, className: string, options: StyledOptions = {}): C {
  const { posture, defaults } = options;
  const dressed = posture ? `${posture} ${className}` : className;
  const Styled = React.forwardRef<unknown, StyledProps>(function Styled(props, ref) {
    const base = posture && props.render != null ? className : dressed;
    const merged: Record<string, unknown> = { ...props, ref, className: join(base, props.className as ClassNameProp) };
    if (defaults) {
      for (const key in defaults) {
        if (merged[key] === undefined) merged[key] = defaults[key];
      }
    }
    return React.createElement(Component as React.ElementType, merged);
  });
  Styled.displayName = `Briar(${className})`;
  return Styled as unknown as C;
}

'use client';

import * as React from 'react';
import { ContextMenu as Base } from '@base-ui/react/context-menu';
import { styled } from '../internal/styled';
import { withListBehaviour } from '../internal/modality';
import { POPUP_GAP, POPUP_INSET } from '../internal/constants';
import { SubmenuContext } from '../internal/submenu';
import { CheckIcon, ChevronRightIcon } from '../icons';

/** Base UI's SubmenuRoot. It only adds a marker so the submenu's positioner can line up its rows. */
export const SubmenuRoot = function SubmenuRoot(props: React.ComponentProps<typeof Base.SubmenuRoot>) {
  return (
    <SubmenuContext.Provider value={true}>
      <Base.SubmenuRoot {...props} />
    </SubmenuContext.Provider>
  );
} as typeof Base.SubmenuRoot;

const StyledPositioner = styled(Base.Positioner, 'briar-positioner');

/**
 * At the root, Base UI places the menu at the pointer and Briar leaves that alone. A
 * submenu overlaps its parent slightly and shifts up so its first row is level with the
 * row that opened it. Any `side`, `align` or offset you pass wins.
 */
export const Positioner = React.forwardRef<HTMLDivElement, React.ComponentProps<typeof Base.Positioner>>(
  function Positioner(props, ref) {
    const inSubmenu = React.useContext(SubmenuContext);
    return (
      <StyledPositioner
        ref={ref}
        {...props}
        sideOffset={props.sideOffset ?? (inSubmenu ? -POPUP_GAP : undefined)}
        alignOffset={props.alignOffset ?? (inSubmenu ? -POPUP_INSET : undefined)}
      />
    );
  },
) as typeof Base.Positioner;

/** A check when the item is on. Pass children to use your own glyph. */
export const CheckboxItemIndicator = styled(Base.CheckboxItemIndicator, 'briar-item-indicator', {
  defaults: { children: <CheckIcon /> },
});

/** A dot when the item is the chosen one. Pass children to use your own glyph. */
export const RadioItemIndicator = styled(Base.RadioItemIndicator, 'briar-item-indicator', {
  defaults: { children: <span className="briar-item-dot" /> },
});

const StyledSubmenuTrigger = styled(Base.SubmenuTrigger, 'briar-item briar-submenu-trigger');

/** Adds the trailing chevron that says a submenu follows. Hide `.briar-submenu-chevron` to remove it. */
export const SubmenuTrigger = React.forwardRef<HTMLDivElement, React.ComponentProps<typeof Base.SubmenuTrigger>>(
  function SubmenuTrigger({ children, ...props }, ref) {
    return (
      <StyledSubmenuTrigger ref={ref} {...props}>
        {children}
        <ChevronRightIcon className="briar-submenu-chevron" />
      </StyledSubmenuTrigger>
    );
  },
) as typeof Base.SubmenuTrigger;

/** The floating surface. It also carries the paint-only state internal motion needs. */
export const Popup = withListBehaviour(styled(Base.Popup, 'briar-floating briar-popup briar-menu-popup'));

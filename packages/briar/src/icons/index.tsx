/*
 * Briar's default icons.
 *
 * Glyphs are from IconMCP (https://iconmcp.com), MIT, Copyright (c) 2026 UI8, fetched
 * 2026-11-19 with its defaults (outline, 16-unit grid, 1.25 stroke, round caps and
 * joins). IconMCP has no versions, so this file is a snapshot. See LICENSES/.
 *
 * Briar draws them at 1.5px instead of IconMCP's 1.25px: at 16px next to 13px text,
 * 1.5px is the weight that matches the text's stems, and 1.25px is the floor. The dots
 * of IconMCP are filled circles, 1.1px across. Here they are strokes like the rest.
 *
 * These are defaults, not a requirement. Most parts that show an icon take children, and
 * what you pass replaces it. The triggers of Accordion, Collapsible and a submenu keep
 * their chevron, which is hidden with CSS.
 */
import * as React from 'react';

export interface IconProps extends Omit<React.SVGProps<SVGSVGElement>, 'stroke'> {
  /**
   * Rendered size in CSS px. Leave unset to follow the surrounding control
   * (`--briar-icon`, 16px in the default band).
   */
  size?: number;
  /**
   * Stroke thickness in CSS px at the rendered size.
   * @default 1.5
   */
  stroke?: number;
}

function createIcon(displayName: string, shapes: React.ReactNode, directional = false) {
  function Icon({ size, stroke = 1.5, className, ...props }: IconProps) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 16 16"
        width={size}
        height={size}
        fill="none"
        stroke="currentColor"
        strokeWidth={size ? (stroke * 16) / size : stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
        data-directional={directional ? '' : undefined}
        {...props}
        className={className ? `briar-icon ${className}` : 'briar-icon'}
      >
        {shapes}
      </svg>
    );
  }
  Icon.displayName = displayName;
  return Icon;
}

const chevron = <path d="M5.875 3.75 L10.125 8 L5.875 12.25" />;

export const CheckIcon = createIcon('CheckIcon', <path d="M2.75 8.5 L6.25 12 L13.25 4.5" />);
export const ChevronRightIcon = createIcon('ChevronRightIcon', chevron, true);
export const ChevronDownIcon = createIcon('ChevronDownIcon', <g transform="rotate(90 8 8)">{chevron}</g>);
export const ChevronUpIcon = createIcon('ChevronUpIcon', <g transform="rotate(-90 8 8)">{chevron}</g>);
export const ChevronsUpDownIcon = createIcon(
  'ChevronsUpDownIcon',
  <>
    <path d="M4.75 6 L8 2.75 L11.25 6" />
    <path d="M4.75 10 L8 13.25 L11.25 10" />
  </>,
);
export const CloseIcon = createIcon(
  'CloseIcon',
  <>
    <line x1="3.75" y1="3.75" x2="12.25" y2="12.25" />
    <line x1="12.25" y1="3.75" x2="3.75" y2="12.25" />
  </>,
);
export const PlusIcon = createIcon(
  'PlusIcon',
  <>
    <line x1="8" y1="2.75" x2="8" y2="13.25" />
    <line x1="2.75" y1="8" x2="13.25" y2="8" />
  </>,
);
export const MinusIcon = createIcon('MinusIcon', <line x1="2.75" y1="8" x2="13.25" y2="8" />);
export const SearchIcon = createIcon(
  'SearchIcon',
  <>
    <circle cx="7" cy="7" r="4.75" />
    <line x1="10.375" y1="10.375" x2="13.75" y2="13.75" />
  </>,
);
export const ArrowRightIcon = createIcon(
  'ArrowRightIcon',
  <>
    <line x1="2.75" y1="8" x2="13.25" y2="8" />
    <path d="M8.5 3.25 L13.25 8 L8.5 12.75" />
  </>,
  true,
);
export const ArrowUpRightIcon = createIcon(
  'ArrowUpRightIcon',
  <>
    <line x1="3.5" y1="12.5" x2="12.5" y2="3.5" />
    <path d="M6 3.5 L12.5 3.5 L12.5 10" />
  </>,
  true,
);
export const CopyIcon = createIcon(
  'CopyIcon',
  <>
    <rect x="5.25" y="5.25" width="8.5" height="8.5" rx="2" />
    <path d="M3.5 10.75 L2.875 10.75 C2.53 10.75 2.25 10.47 2.25 10.125 L2.25 4.25 C2.25 3.145 3.145 2.25 4.25 2.25 L10.125 2.25 C10.47 2.25 10.75 2.53 10.75 2.875 L10.75 3.5" />
  </>,
);
export const SunIcon = createIcon(
  'SunIcon',
  <>
    <circle cx="8" cy="8" r="2.75" />
    <line x1="8" y1="3.25" x2="8" y2="2" />
    <line x1="11.359" y1="4.641" x2="12.243" y2="3.757" />
    <line x1="12.75" y1="8" x2="14" y2="8" />
    <line x1="11.359" y1="11.359" x2="12.243" y2="12.243" />
    <line x1="8" y1="12.75" x2="8" y2="14" />
    <line x1="4.641" y1="11.359" x2="3.757" y2="12.243" />
    <line x1="3.25" y1="8" x2="2" y2="8" />
    <line x1="4.641" y1="4.641" x2="3.757" y2="3.757" />
  </>,
);
export const MoonIcon = createIcon('MoonIcon', <path d="M13.5 9.5 A5.75 5.75 0 1 1 6.5 2.5 A5 5 0 0 0 13.5 9.5 Z" />);
// A dot is a stroke with next to no length, which makes it as thick as the lines beside it.
export const MoreHorizontalIcon = createIcon('MoreHorizontalIcon', <path d="M3.25 8h0.01M8 8h0.01M12.75 8h0.01" />);
export const InfoIcon = createIcon(
  'InfoIcon',
  <>
    <circle cx="8" cy="8" r="6" />
    <line x1="8" y1="7.25" x2="8" y2="11" />
    <path d="M8 4.85h0.01" />
  </>,
);
export const CommandIcon = createIcon(
  'CommandIcon',
  <path d="M9.75 4.25 V11.75 A2 2 0 1 0 11.75 9.75 H4.25 A2 2 0 1 0 6.25 11.75 V4.25 A2 2 0 1 0 4.25 6.25 H11.75 A2 2 0 1 0 9.75 4.25" />,
);

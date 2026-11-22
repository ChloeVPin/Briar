import type { Doc } from '../doc';
import { accessibility } from './accessibility';
import { brand } from './brand';
import { colour } from './colour';
import { checklist, members, printStudio, rosette } from './examples';
import { icons } from './icons';
import { internalMotion } from './internal-motion';
import { motion } from './motion';
import { pages, type DocSlug } from './pages';
import { postures } from './postures';
import { principles } from './principles';
import { quickStart } from './quick-start';
import { tokens } from './tokens';

/** Every page in the lists has to be written. The type says so when one is not. */
const written: Record<DocSlug, Doc> = {
  'quick-start': quickStart,
  tokens,
  postures,
  colour,
  motion,
  'internal-motion': internalMotion,
  icons,
  principles,
  accessibility,
  brand,
  'print-studio': printStudio,
  rosette,
  'examples/members': members,
  'examples/checklist': checklist,
};

/** Every page of the docs that is written as data, in the order the lists show them. */
export const docs: Doc[] = pages.map((place) => written[place.slug]);

export const getDoc = (slug: string) => docs.find((doc) => doc.slug === slug);

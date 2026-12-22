'use client';

import dynamic from 'next/dynamic';

/*
 * What runs on a guide. One route draws all the guides, so imported by name each of these
 * would be sent with every one of them, and with every page whose header links to one.
 */
export const Finish = dynamic(() => import('./finish').then((file) => file.Finish));
export const Knobs = dynamic(() => import('./knobs').then((file) => file.Knobs));
export const PostureBoard = dynamic(() => import('./posture-specimens').then((file) => file.PostureBoard));
export const ReliefScale = dynamic(() => import('./posture-specimens').then((file) => file.ReliefScale));
export const MotionBoard = dynamic(() => import('./motion-board').then((file) => file.MotionBoard));
export const SlowMotion = dynamic(() => import('./internal-motion-demos').then((file) => file.SlowMotion));
export const MenuPair = dynamic(() => import('./internal-motion-demos').then((file) => file.MenuPair));
export const TabsPair = dynamic(() => import('./internal-motion-demos').then((file) => file.TabsPair));
export const NavigationPair = dynamic(() => import('./internal-motion-demos').then((file) => file.NavigationPair));
export const PrintStudio = dynamic(() => import('@/recipes/print-studio/print-studio').then((file) => file.PrintStudio));
export const Rosette = dynamic(() => import('@/recipes/rosette/rosette'));
export const Checklist = dynamic(() => import('@/recipes/workspace/checklist'));
export const Members = dynamic(() => import('@/recipes/workspace/members'));

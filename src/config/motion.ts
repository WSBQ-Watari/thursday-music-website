import type { Transition } from 'framer-motion';

/**
 * Disciplined Motion Timing Scale
 * - Micro interactions: 120-180ms
 * - Buttons & switches: 150-220ms
 * - Panels, tabs & dialogs: 250-350ms
 * - Major section entrances: 400-650ms
 */

export const motionEase = [0.22, 1, 0.36, 1] as const;

export const MOTION_TIMING = {
  micro: 0.15,
  button: 0.18,
  panel: 0.3,
  entrance: 0.52,
} as const;

export const microTransition: Transition = {
  duration: MOTION_TIMING.micro,
  ease: motionEase,
};

export const buttonTransition: Transition = {
  duration: MOTION_TIMING.button,
  ease: motionEase,
};

export const panelTransition: Transition = {
  duration: MOTION_TIMING.panel,
  ease: motionEase,
};

export const entranceTransition = (delay = 0): Transition => ({
  duration: MOTION_TIMING.entrance,
  delay,
  ease: motionEase,
});


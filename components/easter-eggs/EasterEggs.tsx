'use client';

import { MotionConfig } from 'framer-motion';
import { CommandPalette } from './CommandPalette';
import { ConsoleGreeting } from './ConsoleGreeting';
import { KonamiToast } from './KonamiToast';

export function EasterEggs() {
  return (
    <MotionConfig reducedMotion="user">
      <ConsoleGreeting />
      <KonamiToast />
      <CommandPalette />
    </MotionConfig>
  );
}

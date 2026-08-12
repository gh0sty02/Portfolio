'use client';

import { useKonamiCode } from '@/hooks/use-konami-code';
import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';

const REPO_URL = 'https://github.com/gh0sty02/Portfolio';

export function KonamiToast() {
  const [visible, setVisible] = useState(false);
  const unlock = useCallback(() => setVisible(true), []);
  useKonamiCode(unlock);

  useEffect(() => {
    if (!visible) return;
    const timeout = setTimeout(() => setVisible(false), 6000);
    return () => clearTimeout(timeout);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-4 left-4 right-4 z-[70] mx-auto max-w-sm border border-border bg-foreground p-4 font-mono text-xs text-background shadow-lg sm:left-auto sm:right-4"
          data-od-id="konami-toast"
          exit={{ opacity: 0, y: 16 }}
          initial={{ opacity: 0, y: 16 }}
          role="status"
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          <p className="font-bold uppercase tracking-wide">Konami unlocked</p>
          <p className="mt-2 leading-relaxed text-background/80">
            +30 lives, 0 bugs shipped today (allegedly).
          </p>
          <a
            className="mt-3 inline-block font-bold uppercase text-background underline underline-offset-4"
            data-od-id="konami-repository-link"
            href={REPO_URL}
            rel="noreferrer"
            target="_blank"
          >
            View this site&apos;s source
          </a>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

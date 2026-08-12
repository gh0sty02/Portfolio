'use client';

import { profile } from 'data/portfolio';
import { useEffect } from 'react';

export function ConsoleGreeting() {
  useEffect(() => {
    const title = 'font-size:16px;font-weight:700;color:oklch(18% 0.01 260);';
    const body = 'font-size:12px;color:oklch(48% 0.012 260);';
    const link = 'font-size:12px;color:oklch(48% 0.17 258);font-weight:700;';

    console.log(`%c${profile.name}`, title);
    console.log('%cPoking around the DevTools? Good instinct.', body);
    console.log(`%cLet\'s build something: %c${profile.email}`, body, link);
    console.log('%cTry the Konami code. Or hit Ctrl/Cmd+K.', body);
  }, []);

  return null;
}

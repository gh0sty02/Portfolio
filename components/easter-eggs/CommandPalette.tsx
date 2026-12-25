'use client';

import * as DialogPrimitive from '@radix-ui/react-dialog';
import { contactLinks, profile } from 'data/portfolio';
import { useRouter } from 'next/router';
import { useEffect, useRef, useState } from 'react';

type Line = { kind: 'input' | 'output'; text: string };

const SECTION_COMMANDS: Record<string, string> = {
  work: '/work',
  projects: '/work',
  services: '/services',
  about: '/about',
  experience: '/experience',
  skills: '/skills',
  writing: '/writing',
  contact: '/contact',
};

const WELCOME: Line[] = [
  { kind: 'output', text: `${profile.name} - type "help" to see what this does.` },
];

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<Line[]>(WELCOME);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const isCombo = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';
      if (isCombo) {
        event.preventDefault();
        setOpen((previous) => !previous);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [history]);

  function goToPage(href: string) {
    router.push(href);
  }

  function run(raw: string) {
    const command = raw.trim().toLowerCase();
    if (!command) return;

    const output: string[] = [];

    if (command === 'help') {
      output.push(
        'help, whoami, about, work, services, experience, skills, writing, contact, resume, links, sudo hire-me, clear, exit'
      );
    } else if (command === 'whoami') {
      output.push(`${profile.name} - ${profile.role}, ${profile.location}.`);
    } else if (command === 'about') {
      output.push(profile.intro);
      goToPage(SECTION_COMMANDS.about);
    } else if (command in SECTION_COMMANDS) {
      const href = SECTION_COMMANDS[command];
      output.push(`Opening ${command}...`);
      goToPage(href);
    } else if (command === 'resume') {
      output.push('Opening resume...');
      window.open(profile.resumeUrl, '_blank', 'noreferrer');
    } else if (command === 'links') {
      contactLinks.forEach((link) => {
        output.push(link.href ? `${link.label}: ${link.href}` : `${link.label}: ${link.detail}`);
      });
    } else if (['sudo hire-me', 'hire-me', 'hire'].includes(command)) {
      output.push('Permission granted. Opening contact...');
      goToPage(SECTION_COMMANDS.contact);
    } else if (command === 'clear') {
      setHistory([]);
      setValue('');
      return;
    } else if (command === 'exit' || command === 'close') {
      setOpen(false);
      return;
    } else if (command === 'konami') {
      output.push('Up up down down left right left right B A. On your keyboard, not here.');
    } else if (command === 'duck') {
      output.push('🦆 Rubber duck says: try reading the problem out loud.');
    } else if (command === 'coffee') {
      output.push("418 I'm a teapot. Try \"resume\" instead.");
    } else {
      output.push(`command not found: ${command}. Type "help".`);
    }

    const inputLine: Line = { kind: 'input', text: raw };
    const outputLines: Line[] = output.map((text) => ({ kind: 'output', text }));
    setHistory((previous) => [...previous, inputLine, ...outputLines]);
    setValue('');
  }

  return (
    <DialogPrimitive.Root onOpenChange={setOpen} open={open}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[70] bg-black/50" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-24 z-[70] w-[92vw] max-w-lg -translate-x-1/2 border border-border bg-background font-mono text-sm text-foreground shadow-lg"
          data-od-id="command-palette"
          onOpenAutoFocus={(event) => event.preventDefault()}
        >
          <DialogPrimitive.Title className="border-b border-border px-4 py-3 text-xs font-bold uppercase tracking-wide text-muted-foreground">
            {profile.name} / terminal
          </DialogPrimitive.Title>

          <div className="max-h-72 overflow-y-auto px-4 py-3" ref={scrollRef}>
            {history.map((line, index) => (
              <p className={line.kind === 'input' ? 'text-foreground' : 'text-muted-foreground'} key={index}>
                {line.kind === 'input' ? `> ${line.text}` : line.text}
              </p>
            ))}
          </div>

          <form
            className="flex items-center gap-2 border-t border-border px-4 py-3"
            onSubmit={(event) => {
              event.preventDefault();
              run(value);
            }}
          >
            <span aria-hidden="true" className="text-accent">
              &gt;
            </span>
            <input
              aria-label="Terminal command"
              autoComplete="off"
              className="w-full bg-transparent text-foreground outline-none placeholder:text-muted-foreground"
              data-od-id="command-palette-input"
              onChange={(event) => setValue(event.target.value)}
              placeholder="type help"
              ref={inputRef}
              spellCheck={false}
              value={value}
            />
          </form>

          <p className="border-t border-border px-4 py-2 text-[10px] uppercase tracking-wide text-muted-foreground">
            Esc to close · Cmd/Ctrl + K to toggle
          </p>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

'use client';

import { useState, type ReactNode } from 'react';
import { ChevronDownIcon, ChevronUpIcon, PanelsTopLeftIcon, ZapIcon } from 'lucide-react';

import { useTranslations } from 'next-intl';

interface DemoProps {
  code?: string;
  /** URL of the example source file, used to open it in online editors. */
  sourceUrl?: string;
  children: ReactNode;
}

/** Renders a live preview with optional source and online editor links. */
export function Demo({ code, sourceUrl, children }: DemoProps) {
  const t = useTranslations('docs.demo');
  const [expanded, setExpanded] = useState(false);

  const stackBlitzUrl = sourceUrl
    ? `https://stackblitz.com/fork/github?url=${encodeURIComponent(sourceUrl)}`
    : 'https://stackblitz.com/';
  const codeSandboxUrl = sourceUrl
    ? `https://codesandbox.io/s/?url=${encodeURIComponent(sourceUrl)}`
    : 'https://codesandbox.io/';

  return (
    <section className="overflow-hidden rounded-xl border">
      <div className="flex min-h-32 items-center justify-center p-6">{children}</div>

      <footer className="flex items-center justify-center gap-2 border-y px-2 py-1.5">
        <a
          href={stackBlitzUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={t('openStackBlitz')}
          title={t('openStackBlitz')}
          className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ZapIcon className="size-4" />
        </a>
        <a
          href={codeSandboxUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={t('openCodeSandbox')}
          title={t('openCodeSandbox')}
          className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <PanelsTopLeftIcon className="size-4" />
        </a>
      </footer>

      {code ? (
        <div className="relative">
          <pre
            className={`overflow-hidden p-4 font-mono text-[0.8125rem] leading-relaxed transition-[max-height] duration-300 ease-in-out ${expanded ? 'max-h-[1000px] border-transparent bg-transparent' : 'max-h-28 border-y border-border bg-background'}`}
          >
            <code>{code}</code>
          </pre>
          <div
            className={`absolute inset-0 flex items-end justify-center pb-2 transition-colors duration-300 ease-in-out ${expanded ? 'bg-transparent' : 'bg-gradient-to-b from-transparent to-card'}`}
          >
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded((value) => !value)}
              className="inline-flex items-center gap-1 rounded-md px-3 py-1 text-xs font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {expanded ? t('hideCode') : t('expandCode')}
              {expanded ? <ChevronUpIcon className="size-3.5" /> : <ChevronDownIcon className="size-3.5" />}
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}

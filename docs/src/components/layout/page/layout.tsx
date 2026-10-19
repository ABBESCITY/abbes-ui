'use client';

import type { ReactNode } from 'react';

interface PageLayoutProps {
  title: ReactNode;
  description?: ReactNode;
  extraAction?: ReactNode;
  children: ReactNode;
}

export function PageLayout({ title, description, extraAction, children }: PageLayoutProps) {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-3">
          <h1 className="font-heading text-3xl font-semibold tracking-tight">{title}</h1>
          {description ? <p className="max-w-2xl text-muted-foreground">{description}</p> : null}
        </div>
        {extraAction ? <div className="flex shrink-0 items-center gap-2">{extraAction}</div> : null}
      </header>
      {children}
    </div>
  );
}

import { cn } from 'cn';

import type { MDXComponents } from 'mdx/types';
import type { ComponentPropsWithoutRef } from 'react';

const components = {
  wrapper: ({ children }: ComponentPropsWithoutRef<'div'>) => <div className="flex flex-col gap-10">{children}</div>,

  h1: ({ children }: ComponentPropsWithoutRef<'h1'>) => (
    <h1 className="font-heading text-3xl font-semibold tracking-tight">{children}</h1>
  ),
  h2: ({ children, ...props }: ComponentPropsWithoutRef<'h2'>) => (
    <h2 {...props} className="font-heading scroll-m-20 text-xl font-semibold tracking-tight">
      {children}
    </h2>
  ),
  h3: ({ children, ...props }: ComponentPropsWithoutRef<'h3'>) => (
    <h3 {...props} className="font-heading scroll-m-20 text-base font-semibold tracking-tight">
      {children}
    </h3>
  ),
  h4: ({ children, ...props }: ComponentPropsWithoutRef<'h4'>) => (
    <h4 {...props} className="font-heading scroll-m-20 text-sm font-semibold tracking-tight">
      {children}
    </h4>
  ),

  p: ({ children, ...props }: ComponentPropsWithoutRef<'p'>) => (
    <p {...props} className="max-w-2xl text-pretty text-muted-foreground">
      {children}
    </p>
  ),
  a: ({ children, className, ...props }: ComponentPropsWithoutRef<'a'>) => (
    <a {...props} className={cn('font-medium underline underline-offset-4 hover:text-foreground', className)}>
      {children}
    </a>
  ),
  ul: ({ children, className, ...props }: ComponentPropsWithoutRef<'ul'>) => (
    <ul
      {...props}
      className={cn(
        'ml-5 flex list-disc flex-col gap-2 text-muted-foreground [&>li]:marker:text-foreground/40',
        className,
      )}
    >
      {children}
    </ul>
  ),
  ol: ({ children, className, ...props }: ComponentPropsWithoutRef<'ol'>) => (
    <ol
      {...props}
      className={cn(
        'ml-5 flex list-decimal flex-col gap-2 text-muted-foreground [&>li]:marker:text-foreground/40',
        className,
      )}
    >
      {children}
    </ol>
  ),
  blockquote: ({ children, className, ...props }: ComponentPropsWithoutRef<'blockquote'>) => (
    <blockquote {...props} className={cn('border-l-2 border-border pl-4 text-muted-foreground italic', className)}>
      {children}
    </blockquote>
  ),
  hr: ({ className, ...props }: ComponentPropsWithoutRef<'hr'>) => (
    <hr {...props} className={cn('border-t', className)} />
  ),

  code: ({ children, className, ...props }: ComponentPropsWithoutRef<'code'>) => (
    <code
      {...props}
      className={cn(
        'rounded-xs bg-muted px-1 py-0.5 font-mono text-[0.8125rem] text-foreground',
        className?.includes('language-') && 'bg-transparent p-0',
        className,
      )}
    >
      {children}
    </code>
  ),
  pre: ({ children, className, ...props }: ComponentPropsWithoutRef<'pre'>) => (
    <pre
      {...props}
      className={cn(
        'overflow-x-auto rounded-xl border bg-muted/40 p-4 font-mono text-[0.8125rem] leading-relaxed',
        className,
      )}
    >
      {children}
    </pre>
  ),

  table: ({ children, className, ...props }: ComponentPropsWithoutRef<'table'>) => (
    <div className="w-full overflow-x-auto rounded-xl border">
      <table {...props} className={cn('w-full text-sm', className)}>
        {children}
      </table>
    </div>
  ),
  thead: ({ children, className, ...props }: ComponentPropsWithoutRef<'thead'>) => (
    <thead {...props} className={cn('bg-muted/50', className)}>
      {children}
    </thead>
  ),
  th: ({ children, className, ...props }: ComponentPropsWithoutRef<'th'>) => (
    <th {...props} className={cn('px-4 py-2.5 text-left font-medium whitespace-nowrap', className)}>
      {children}
    </th>
  ),
  td: ({ children, className, ...props }: ComponentPropsWithoutRef<'td'>) => (
    <td
      {...props}
      className={cn('border-t px-4 py-2.5 align-top font-mono text-[0.8125rem] text-foreground', className)}
    >
      {children}
    </td>
  ),
} satisfies MDXComponents;

export function useMDXComponents(): MDXComponents {
  return components;
}

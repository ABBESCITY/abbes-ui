import { flattenThemePayload } from './compiler.ts';

import type { ApplyThemeOptions, ThemePayload, TokenVarName } from '../types/index.ts';

interface SavedStyleProperty {
  value: string;
  priority: string;
}

function readInlineProperty(style: CSSStyleDeclaration, prop: string): SavedStyleProperty {
  return {
    value: style.getPropertyValue(prop),
    priority: style.getPropertyPriority(prop),
  };
}

function restoreInlineProperty(
  style: CSSStyleDeclaration,
  prop: string,
  saved: SavedStyleProperty,
): void {
  if (saved.value) {
    style.setProperty(prop, saved.value, saved.priority);
  } else {
    style.removeProperty(prop);
  }
}

export function cssVar(token: TokenVarName, fallback?: string): string {
  if (fallback !== undefined && fallback.trim() !== '') {
    return `var(${token}, ${fallback})`;
  }
  return `var(${token})`;
}

export function applyTheme(
  payload: ThemePayload,
  options: ApplyThemeOptions = {},
): () => void {
  const target =
    options.target !== undefined
      ? options.target
      : typeof document !== 'undefined'
        ? document.documentElement
        : null;

  if (!target) {
    return () => {};
  }

  const flatVars = flattenThemePayload(payload);
  const previousValues = new Map<string, SavedStyleProperty>();

  for (const [varName, value] of Object.entries(flatVars)) {
    previousValues.set(varName, readInlineProperty(target.style, varName));
    target.style.setProperty(varName, value);
  }

  let previousColorScheme: SavedStyleProperty | undefined;

  if (options.colorScheme) {
    previousColorScheme = readInlineProperty(target.style, 'color-scheme');
    target.style.setProperty('color-scheme', options.colorScheme);
  }

  let cleaned = false;

  return () => {
    if (cleaned) {
      return;
    }
    cleaned = true;

    for (const [varName, saved] of previousValues.entries()) {
      restoreInlineProperty(target.style, varName, saved);
    }

    if (previousColorScheme) {
      restoreInlineProperty(target.style, 'color-scheme', previousColorScheme);
    }
  };
}

export function readTokenValue(token: TokenVarName, target?: Element | null): string {
  if (typeof window === 'undefined' || typeof window.getComputedStyle !== 'function') {
    return '';
  }

  const element =
    target !== undefined ? target : typeof document !== 'undefined' ? document.documentElement : null;

  if (!element) {
    return '';
  }

  return window.getComputedStyle(element).getPropertyValue(token).trim();
}

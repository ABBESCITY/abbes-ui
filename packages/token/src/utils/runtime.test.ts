// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from 'vitest';

import { applyTheme, cssVar, readTokenValue } from './runtime.ts';

afterEach(() => {
  document.documentElement.removeAttribute('style');
  document.body.innerHTML = '';
});

describe('cssVar', () => {
  it('wraps contract token name into CSS var() expression', () => {
    expect(cssVar('--md-sys-color-primary')).toBe('var(--md-sys-color-primary)');
  });

  it('includes fallback when provided', () => {
    expect(cssVar('--md-sys-color-primary', '#6750a4')).toBe(
      'var(--md-sys-color-primary, #6750a4)',
    );
  });

  it('omits empty or whitespace fallback string', () => {
    expect(cssVar('--md-sys-color-primary', '')).toBe('var(--md-sys-color-primary)');
    expect(cssVar('--md-sys-color-primary', '   ')).toBe('var(--md-sys-color-primary)');
  });
});

describe('applyTheme', () => {
  it('applies flattened tokens and colorScheme to documentElement and cleans up', () => {
    const cleanup = applyTheme(
      {
        color: { primary: '#6750a4' },
        customColors: {
          brand: {
            color: '#0061a4',
          },
        },
        extraVars: {
          '--ui-radius': '6px',
        },
      },
      { colorScheme: 'light' },
    );

    expect(document.documentElement.style.getPropertyValue('--md-sys-color-primary')).toBe(
      '#6750a4',
    );
    expect(document.documentElement.style.getPropertyValue('--md-sys-color-brand')).toBe('#0061a4');
    expect(document.documentElement.style.getPropertyValue('--ui-radius')).toBe('6px');
    expect(document.documentElement.style.getPropertyValue('color-scheme')).toBe('light');

    cleanup();

    expect(document.documentElement.style.getPropertyValue('--md-sys-color-primary')).toBe('');
    expect(document.documentElement.style.getPropertyValue('--md-sys-color-brand')).toBe('');
    expect(document.documentElement.style.getPropertyValue('--ui-radius')).toBe('');
    expect(document.documentElement.style.getPropertyValue('color-scheme')).toBe('');
  });

  it('restores previous inline values and priority on cleanup and is idempotent', () => {
    const scope = document.createElement('div');
    scope.style.setProperty('--md-sys-color-primary', '#111111', 'important');
    scope.style.setProperty('color-scheme', 'light');
    document.body.appendChild(scope);

    const cleanup = applyTheme(
      {
        color: { primary: '#d0bcff', surface: '#141218' },
      },
      { target: scope, colorScheme: 'dark' },
    );

    expect(scope.style.getPropertyValue('--md-sys-color-primary')).toBe('#d0bcff');
    expect(scope.style.getPropertyValue('--md-sys-color-surface')).toBe('#141218');
    expect(scope.style.getPropertyValue('color-scheme')).toBe('dark');

    cleanup();

    expect(scope.style.getPropertyValue('--md-sys-color-primary')).toBe('#111111');
    expect(scope.style.getPropertyPriority('--md-sys-color-primary')).toBe('important');
    expect(scope.style.getPropertyValue('--md-sys-color-surface')).toBe('');
    expect(scope.style.getPropertyValue('color-scheme')).toBe('light');

    // 后续再次修改后，重复调用旧 cleanup 不应覆盖新值
    scope.style.setProperty('--md-sys-color-primary', '#222222');
    cleanup();
    expect(scope.style.getPropertyValue('--md-sys-color-primary')).toBe('#222222');
  });

  it('returns no-op cleanup when target is null', () => {
    const cleanup = applyTheme({ color: { primary: '#6750a4' } }, { target: null });
    expect(() => cleanup()).not.toThrow();
    expect(document.documentElement.style.getPropertyValue('--md-sys-color-primary')).toBe('');
  });
});

describe('readTokenValue', () => {
  it('reads trimmed token value from documentElement by default', () => {
    document.documentElement.style.setProperty('--md-sys-color-primary', '  #6750a4  ');
    expect(readTokenValue('--md-sys-color-primary')).toBe('#6750a4');
  });

  it('reads token value from a scoped element', () => {
    const scope = document.createElement('section');
    scope.style.setProperty('--md-sys-shape-corner-medium', '12px');
    document.body.appendChild(scope);

    expect(readTokenValue('--md-sys-shape-corner-medium', scope)).toBe('12px');
  });

  it('returns empty string when token is unset or target is null', () => {
    expect(readTokenValue('--md-sys-color-primary')).toBe('');
    expect(readTokenValue('--md-sys-color-primary', null)).toBe('');
  });
});

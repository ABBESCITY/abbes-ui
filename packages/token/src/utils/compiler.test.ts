import { describe, expect, it } from 'vitest';

import { compileThemeToCss, flattenThemePayload } from './compiler.ts';

import type { ThemePayload } from '../types/index.ts';

describe('flattenThemePayload', () => {
  it('supports mutable ThemePayload assembly and trims/skips blank values', () => {
    const payload: ThemePayload = { color: {} };
    payload.color!.primary = '  #6750a4  ';
    payload.color!.onPrimary = '   ';

    expect(flattenThemePayload(payload)).toEqual({
      '--md-sys-color-primary': '#6750a4',
    });
  });

  it('flattens flat and nested contract dimensions into CSS variable entries', () => {
    const result = flattenThemePayload({
      color: {
        primary: '#6750a4',
        onPrimary: '#ffffff',
      },
      shape: {
        cornerMedium: '12px',
      },
      motion: {
        easing: {
          standard: 'cubic-bezier(0.2, 0, 0, 1)',
        },
        duration: {
          short2: '100ms',
        },
      },
      typescale: {
        fontPlain: 'Roboto, sans-serif',
        bodyMedium: {
          size: '14px',
          lineHeight: '20px',
        },
      },
      measurement: {
        space100: '8px',
      },
    });

    expect(result).toEqual({
      '--md-sys-color-primary': '#6750a4',
      '--md-sys-color-on-primary': '#ffffff',
      '--md-sys-shape-corner-medium': '12px',
      '--md-sys-motion-easing-standard': 'cubic-bezier(0.2, 0, 0, 1)',
      '--md-sys-motion-duration-short2': '100ms',
      '--md-sys-typescale-font-plain': 'Roboto, sans-serif',
      '--md-sys-typescale-body-medium-size': '14px',
      '--md-sys-typescale-body-medium-line-height': '20px',
      '--md-sys-measurement-space100': '8px',
    });
  });

  it('expands customColors into 4 roles and skips blank keys or undefined roles', () => {
    const result = flattenThemePayload({
      customColors: {
        brand: {
          color: '#0061a4',
          onColor: '#ffffff',
          colorContainer: '#d1e4ff',
          onColorContainer: '#001d36',
        },
        accent: {
          color: '#7d5260',
        },
        '   ': {
          color: '#000000',
        },
      },
    });

    expect(result).toEqual({
      '--md-sys-color-brand': '#0061a4',
      '--md-sys-color-on-brand': '#ffffff',
      '--md-sys-color-brand-container': '#d1e4ff',
      '--md-sys-color-on-brand-container': '#001d36',
      '--md-sys-color-accent': '#7d5260',
    });
  });

  it('includes valid extraVars and ignores undefined or non-custom-property keys', () => {
    const result = flattenThemePayload({
      extraVars: {
        '--ui-button-radius': '8px',
        '--md-sys-extra-border': undefined,
        ...({ notACssVar: '10px' } as Record<`--${string}`, string>),
      },
    });

    expect(result).toEqual({
      '--ui-button-radius': '8px',
    });
  });

  it('ignores unknown keys outside contract', () => {
    const result = flattenThemePayload({
      color: {
        primary: '#6750a4',
        ...({ unknownRole: '#123456' } as Record<string, string>),
      },
    });

    expect(result).toEqual({
      '--md-sys-color-primary': '#6750a4',
    });
  });
});

describe('compileThemeToCss', () => {
  it('returns empty string when payload has no variables and no colorScheme', () => {
    expect(compileThemeToCss({})).toBe('');
  });

  it('compiles with default :root selector', () => {
    const css = compileThemeToCss({
      color: { primary: '#6750a4' },
      shape: { cornerSmall: '8px' },
    });

    expect(css).toBe(
      [
        ':root {',
        '  --md-sys-color-primary: #6750a4;',
        '  --md-sys-shape-corner-small: 8px;',
        '}',
      ].join('\n'),
    );
  });

  it('supports custom selector, @layer, and colorScheme', () => {
    const css = compileThemeToCss(
      {
        color: { primary: '#d0bcff' },
        customColors: {
          brand: {
            color: '#9ecaff',
            onColor: '#003258',
            colorContainer: '#00497d',
            onColorContainer: '#d1e4ff',
          },
        },
        extraVars: {
          '--ui-surface-blur': '12px',
        },
      },
      {
        selector: '[data-theme="dark"]',
        layer: 'tokens',
        colorScheme: 'dark',
      },
    );

    expect(css).toBe(
      [
        '@layer tokens {',
        '  [data-theme="dark"] {',
        '    color-scheme: dark;',
        '    --md-sys-color-primary: #d0bcff;',
        '    --md-sys-color-brand: #9ecaff;',
        '    --md-sys-color-on-brand: #003258;',
        '    --md-sys-color-brand-container: #00497d;',
        '    --md-sys-color-on-brand-container: #d1e4ff;',
        '    --ui-surface-blur: 12px;',
        '  }',
        '}',
      ].join('\n'),
    );
  });

  it('emits CSS block when only colorScheme is specified', () => {
    const css = compileThemeToCss({}, { colorScheme: 'light' });

    expect(css).toBe([':root {', '  color-scheme: light;', '}'].join('\n'));
  });

  it('falls back to :root and skips @layer when selector or layer is whitespace', () => {
    const css = compileThemeToCss(
      { color: { primary: '#6750a4' } },
      { selector: '   ', layer: '   ' },
    );

    expect(css).toBe([':root {', '  --md-sys-color-primary: #6750a4;', '}'].join('\n'));
  });
});

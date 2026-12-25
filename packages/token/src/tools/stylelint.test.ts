import stylelint from 'stylelint';
import { describe, expect, it } from 'vitest';

import { contractVarsPlugin, getAllowedContractVars } from './stylelint.ts';

import type { ContractVarsRuleOptions } from './stylelint.ts';

async function lintCss(code: string, options?: ContractVarsRuleOptions) {
  const ruleConfig = options === undefined ? true : [true, options];
  const result = await stylelint.lint({
    code,
    config: {
      plugins: [contractVarsPlugin],
      rules: {
        'tokens/valid-contract-vars': ruleConfig,
      },
    },
  });

  return result.results[0]?.warnings ?? [];
}

describe('contractVarsPlugin (tokens/valid-contract-vars)', () => {
  it('re-exports getAllowedContractVars', () => {
    expect(getAllowedContractVars()).toContain('--md-sys-color-primary');
  });

  it('allows valid contract vars and default prefixes (--_, --ui-) with no secondary options', async () => {
    const warnings = await lintCss(`
      .btn {
        --_bg: var(--md-sys-color-primary);
        --ui-btn-radius: var(--md-sys-shape-corner-full);
        color: var(--md-sys-color-on-primary, var(--_fallback));
        background: var(--_bg);
      }
    `);

    expect(warnings).toHaveLength(0);
  });

  it('reports unknown --md-sys-* variable in both declaration and var() usage', async () => {
    const warnings = await lintCss(`
      .btn {
        --md-sys-color-nonexistent: red;
        color: var(--md-sys-color-typo);
      }
    `);

    expect(warnings).toHaveLength(2);
    expect(warnings[0]?.text).toContain('--md-sys-color-nonexistent');
    expect(warnings[1]?.text).toContain('--md-sys-color-typo');
  });

  it('allows registered customColors (4 roles) and extraVars', async () => {
    const warnings = await lintCss(
      `
      .badge {
        background: var(--md-sys-color-brand-container);
        color: var(--md-sys-color-on-brand-container);
        border-color: var(--md-sys-color-brand);
        gap: var(--md-sys-extra-gap);
      }
      `,
      {
        customColors: ['brand'],
        extraVars: ['--md-sys-extra-gap'],
      },
    );

    expect(warnings).toHaveLength(0);
  });

  it('reports disallowed prefixes in strict mode and allows them when strict is false', async () => {
    const css = `
      .card {
        --random-var: 12px;
        padding: var(--other-var);
      }
    `;

    const strictWarnings = await lintCss(css, { strict: true });
    expect(strictWarnings).toHaveLength(2);
    expect(strictWarnings[0]?.text).toContain('--random-var');
    expect(strictWarnings[1]?.text).toContain('--other-var');

    const looseWarnings = await lintCss(css, { strict: false });
    expect(looseWarnings).toHaveLength(0);
  });

  it('disallows overriding system variables when disallowSystemOverride is true, while allowing reads', async () => {
    const warnings = await lintCss(
      `
      .btn {
        --md-sys-color-primary: #ff0000;
        color: var(--md-sys-color-primary);
      }
      `,
      { disallowSystemOverride: true },
    );

    expect(warnings).toHaveLength(1);
    expect(warnings[0]?.text).toContain('禁止直接覆写系统变量');
    expect(warnings[0]?.text).toContain('--md-sys-color-primary');
  });

  it('supports custom allowedPrefixes', async () => {
    const warnings = await lintCss(
      `
      .widget {
        --cmp-bg: var(--md-sys-color-surface);
        background: var(--cmp-bg);
      }
      `,
      { allowedPrefixes: ['--cmp-'] },
    );

    expect(warnings).toHaveLength(0);
  });

  it('ignores var() inside strings, comments, or other function names', async () => {
    const warnings = await lintCss(`
      .demo {
        content: "var(--fake-in-double-quote)";
        font-family: 'var(--fake-in-single-quote)';
        color: /* var(--fake-in-comment) */ var(--md-sys-color-primary);
        width: my-var(--not-css-var-fn);
      }
    `);

    expect(warnings).toHaveLength(0);
  });

  it('rejects invalid secondary options instead of throwing at runtime', async () => {
    const result = await stylelint.lint({
      code: '.a { color: var(--md-sys-color-primary); }',
      config: {
        plugins: [contractVarsPlugin],
        rules: {
          'tokens/valid-contract-vars': [
            true,
            {
              systemPrefix: ['--md-sys-'],
              extraVars: ['missing-dashes'],
            },
          ],
        },
      },
    });

    const invalidWarnings = result.results[0]?.invalidOptionWarnings ?? [];
    expect(invalidWarnings.length).toBeGreaterThan(0);
  });
});

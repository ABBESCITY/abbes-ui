import { describe, expect, it } from 'vitest';

import {
  STANDARD_CONTRACT_VARS,
  collectContractVars,
  getAllowedContractVars,
  getCustomColorVarNames,
} from './contract.ts';
import { mdSysContracts } from '../contracts/index.ts';

describe('contract utils', () => {
  it('collects all 7 M3 contract dimensions without duplicates', () => {
    const vars = collectContractVars(mdSysContracts);
    const unique = new Set(vars);

    expect(vars.length).toBeGreaterThan(100);
    expect(unique.size).toBe(vars.length);
    expect(vars.every((v) => v.startsWith('--md-sys-'))).toBe(true);

    // 抽样校验 7 大维度均已收录
    expect(STANDARD_CONTRACT_VARS).toContain('--md-sys-color-primary');
    expect(STANDARD_CONTRACT_VARS).toContain('--md-sys-state-hover-state-layer-opacity');
    expect(STANDARD_CONTRACT_VARS).toContain('--md-sys-shape-corner-medium');
    expect(STANDARD_CONTRACT_VARS).toContain('--md-sys-motion-easing-standard');
    expect(STANDARD_CONTRACT_VARS).toContain('--md-sys-motion-duration-medium1');
    expect(STANDARD_CONTRACT_VARS).toContain('--md-sys-elevation-level2');
    expect(STANDARD_CONTRACT_VARS).toContain('--md-sys-typescale-body-medium-size');
    expect(STANDARD_CONTRACT_VARS).toContain('--md-sys-measurement-space100');
  });

  it('expands custom color name into 4 M3 color roles', () => {
    expect(getCustomColorVarNames('brand')).toEqual([
      '--md-sys-color-brand',
      '--md-sys-color-on-brand',
      '--md-sys-color-brand-container',
      '--md-sys-color-on-brand-container',
    ]);
  });

  it('merges standard vars, customColors, and valid extraVars', () => {
    const allowed = getAllowedContractVars({
      customColors: ['brand'],
      extraVars: ['--md-sys-custom-gap', 'invalid-not-css-var'],
    });

    expect(allowed).toContain('--md-sys-color-primary');
    expect(allowed).toContain('--md-sys-color-brand');
    expect(allowed).toContain('--md-sys-color-on-brand-container');
    expect(allowed).toContain('--md-sys-custom-gap');
    expect(allowed).not.toContain('invalid-not-css-var');
  });
});

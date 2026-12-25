import { mdSysContracts } from '../contracts/index.ts';

import type { AllowedVarsOptions, CssVarName } from '../types/index.ts';

export function collectContractVars(node: Record<string, unknown>): CssVarName[] {
  const result: CssVarName[] = [];

  for (const value of Object.values(node)) {
    if (typeof value === 'string' && value.startsWith('--')) {
      result.push(value as CssVarName);
    } else if (typeof value === 'object' && value !== null) {
      result.push(...collectContractVars(value as Record<string, unknown>));
    }
  }

  return result;
}

export function getCustomColorVarNames(
  name: string,
): readonly [CssVarName, CssVarName, CssVarName, CssVarName] {
  return [
    `--md-sys-color-${name}`,
    `--md-sys-color-on-${name}`,
    `--md-sys-color-${name}-container`,
    `--md-sys-color-on-${name}-container`,
  ] as const;
}

export const STANDARD_CONTRACT_VARS: readonly CssVarName[] = Object.freeze(
  collectContractVars(mdSysContracts),
);

export function getAllowedContractVars(options: AllowedVarsOptions = {}): CssVarName[] {
  const { customColors = [], extraVars = [] } = options;

  const customColorVars = customColors.flatMap((name) => [...getCustomColorVarNames(name)]);
  const validExtraVars = extraVars.filter((name): name is CssVarName => name.startsWith('--'));

  return [...STANDARD_CONTRACT_VARS, ...customColorVars, ...validExtraVars];
}

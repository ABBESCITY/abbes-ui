import { mdSysContracts } from '../contracts/index.ts';
import { getCustomColorVarNames } from './contract.ts';

import type {
  CompileThemeOptions,
  CssVarName,
  FlatTokenMap,
  ThemePayload,
} from '../types/index.ts';

function isNonEmptyValue(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function flattenContractSection(
  contractNode: Record<string, unknown>,
  valueNode: unknown,
  output: FlatTokenMap,
): void {
  if (typeof valueNode !== 'object' || valueNode === null) {
    return;
  }

  const record = valueNode as Record<string, unknown>;

  for (const [key, contractEntry] of Object.entries(contractNode)) {
    const rawValue = record[key];
    if (rawValue === undefined || rawValue === null) {
      continue;
    }

    if (typeof contractEntry === 'string') {
      if (isNonEmptyValue(rawValue)) {
        output[contractEntry as CssVarName] = rawValue.trim();
      }
    } else if (typeof contractEntry === 'object' && contractEntry !== null) {
      flattenContractSection(contractEntry as Record<string, unknown>, rawValue, output);
    }
  }
}

export function flattenThemePayload(payload: ThemePayload): FlatTokenMap {
  const result: FlatTokenMap = {};

  flattenContractSection(mdSysContracts, payload, result);

  if (payload.customColors) {
    for (const [name, roles] of Object.entries(payload.customColors)) {
      const normalizedName = name.trim();
      if (!normalizedName || !roles) {
        continue;
      }

      const [colorVar, onColorVar, containerVar, onContainerVar] =
        getCustomColorVarNames(normalizedName);

      if (isNonEmptyValue(roles.color)) {
        result[colorVar] = roles.color.trim();
      }
      if (isNonEmptyValue(roles.onColor)) {
        result[onColorVar] = roles.onColor.trim();
      }
      if (isNonEmptyValue(roles.colorContainer)) {
        result[containerVar] = roles.colorContainer.trim();
      }
      if (isNonEmptyValue(roles.onColorContainer)) {
        result[onContainerVar] = roles.onColorContainer.trim();
      }
    }
  }

  if (payload.extraVars) {
    for (const [varName, value] of Object.entries(payload.extraVars)) {
      if (varName.startsWith('--') && isNonEmptyValue(value)) {
        result[varName as CssVarName] = value.trim();
      }
    }
  }

  return result;
}

export function compileThemeToCss(
  payload: ThemePayload,
  options: CompileThemeOptions = {},
): string {
  const selector = options.selector?.trim() || ':root';
  const layer = options.layer?.trim() || undefined;
  const { colorScheme, indent = '  ' } = options;
  const flatVars = flattenThemePayload(payload);
  const declarations: string[] = [];

  if (colorScheme) {
    declarations.push(`color-scheme: ${colorScheme};`);
  }

  for (const [varName, value] of Object.entries(flatVars)) {
    declarations.push(`${varName}: ${value};`);
  }

  if (declarations.length === 0) {
    return '';
  }

  const innerIndent = layer ? `${indent}${indent}` : indent;
  const body = declarations.map((line) => `${innerIndent}${line}`).join('\n');

  if (layer) {
    return `@layer ${layer} {\n${indent}${selector} {\n${body}\n${indent}}\n}`;
  }

  return `${selector} {\n${body}\n}`;
}

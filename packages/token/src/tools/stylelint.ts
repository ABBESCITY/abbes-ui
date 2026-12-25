import stylelint from 'stylelint';

import { getAllowedContractVars } from '../utils/contract.ts';

import type { Plugin } from 'stylelint';
import type { AllowedVarsOptions } from '../types/index.ts';

export { getAllowedContractVars };

export type { AllowedVarsOptions };

export interface ContractVarsRuleOptions extends AllowedVarsOptions {
  systemPrefix?: string;
  allowedPrefixes?: readonly string[];
  strict?: boolean;
  disallowSystemOverride?: boolean;
}

const RULE_NAME = 'tokens/valid-contract-vars';
const CSS_COMMENT_OR_STRING_REGEX = /\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g;
const VAR_USAGE_REGEX = /(?<![a-zA-Z0-9_-])var\(\s*(--[a-zA-Z0-9_-]+)/g;

const INVALID_MESSAGES = stylelint.utils.ruleMessages(RULE_NAME, {
  unknownToken: (varName: string) =>
    `未在 Contract 中定义的系统变量 "${varName}"，请检查拼写或在 customColors / extraVars 中注册。`,
  disallowedPrefix: (varName: string, prefixesText: string) =>
    `不允许使用未约定前缀的变量 "${varName}"（仅允许 Contract 变量或 ${prefixesText}）。`,
  disallowedSystemOverride: (varName: string) =>
    `组件 CSS 中禁止直接覆写系统变量 "${varName}"，请使用组件局部变量（--_*）或对外覆写口（--ui-*）。`,
});

function isCssVarPrefix(value: unknown): value is string {
  return typeof value === 'string' && value.startsWith('--');
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isBoolean(value: unknown): value is boolean {
  return typeof value === 'boolean';
}

function stripCommentsAndStrings(value: string): string {
  return value.replace(CSS_COMMENT_OR_STRING_REGEX, '');
}

const RULE_FUNCTION: stylelint.Rule = (primaryOption: unknown, secondaryOptions?: unknown) => {
  return (root, result) => {
    const validOptions = stylelint.utils.validateOptions(
      result,
      RULE_NAME,
      { actual: primaryOption, possible: [true] },
      {
        actual: secondaryOptions,
        possible: {
          systemPrefix: [isCssVarPrefix],
          customColors: [isNonEmptyString],
          extraVars: [isCssVarPrefix],
          allowedPrefixes: [isCssVarPrefix],
          strict: [isBoolean],
          disallowSystemOverride: [isBoolean],
        },
        optional: true,
      },
    );

    if (!validOptions) return;

    const rawOptions = (secondaryOptions ?? {}) as Record<string, unknown>;
    for (const scalarKey of ['systemPrefix', 'strict', 'disallowSystemOverride'] as const) {
      if (Array.isArray(rawOptions[scalarKey])) {
        result.warn(
          `Invalid value "${JSON.stringify(rawOptions[scalarKey])}" for option "${scalarKey}" of rule "${RULE_NAME}"`,
          { stylelintType: 'invalidOption' },
        );
        return;
      }
    }

    const {
      systemPrefix = '--md-sys-',
      customColors = [],
      extraVars = [],
      allowedPrefixes = ['--_', '--ui-'],
      strict = true,
      disallowSystemOverride = false,
    } = (secondaryOptions ?? {}) as ContractVarsRuleOptions;

    const allowedSet = new Set<string>(getAllowedContractVars({ customColors, extraVars }));

    const checkVar = (
      varName: string,
      node: Parameters<typeof stylelint.utils.report>[0]['node'],
    ) => {
      if (allowedPrefixes.some((prefix) => varName.startsWith(prefix))) {
        return;
      }

      if (varName.startsWith(systemPrefix)) {
        if (!allowedSet.has(varName)) {
          stylelint.utils.report({
            result,
            ruleName: RULE_NAME,
            message: INVALID_MESSAGES.unknownToken(varName),
            node,
            word: varName,
          });
        }
        return;
      }

      if (strict) {
        stylelint.utils.report({
          result,
          ruleName: RULE_NAME,
          message: INVALID_MESSAGES.disallowedPrefix(varName, allowedPrefixes.join(' / ')),
          node,
          word: varName,
        });
      }
    };

    root.walkDecls((decl) => {
      if (decl.prop.startsWith('--')) {
        if (disallowSystemOverride && decl.prop.startsWith(systemPrefix)) {
          stylelint.utils.report({
            result,
            ruleName: RULE_NAME,
            message: INVALID_MESSAGES.disallowedSystemOverride(decl.prop),
            node: decl,
            word: decl.prop,
          });
        } else {
          checkVar(decl.prop, decl);
        }
      }

      if (decl.value.includes('var(')) {
        const sanitizedValue = stripCommentsAndStrings(decl.value);
        for (const match of sanitizedValue.matchAll(VAR_USAGE_REGEX)) {
          const varName = match[1];
          if (varName) checkVar(varName, decl);
        }
      }
    });
  };
};

RULE_FUNCTION.ruleName = RULE_NAME;
RULE_FUNCTION.messages = INVALID_MESSAGES;

export const contractVarsPlugin: Plugin = stylelint.createPlugin(RULE_NAME, RULE_FUNCTION);

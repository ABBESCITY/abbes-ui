import type { mdSysContracts } from '../contracts/index.ts';

export type CssVarName = `--${string}`;

export type ContractTree = {
  readonly [key: string]: CssVarName | ContractTree;
};

export type ExtractContractVars<T> = T extends CssVarName
  ? T
  : T extends Record<string, unknown>
    ? { [K in keyof T]: ExtractContractVars<T[K]> }[keyof T]
    : never;

export type ContractVarValues<T> = {
  -readonly [K in keyof T]: T[K] extends CssVarName ? string : ContractVarValues<T[K]>;
};

export type DeepPartial<T> = {
  -readonly [K in keyof T]?: T[K] extends Record<string, unknown> ? DeepPartial<T[K]> : T[K];
};

export type MdSysContracts = typeof mdSysContracts;

export type MdSysVar = ExtractContractVars<MdSysContracts>;

export type TokenVarName = MdSysVar | (CssVarName & {});

export type MdSysThemeValues = DeepPartial<ContractVarValues<MdSysContracts>>;

export interface CustomColorRoles {
  color: string;
  onColor: string;
  colorContainer: string;
  onColorContainer: string;
}

export interface ThemePayload extends MdSysThemeValues {
  customColors?: Record<string, Partial<CustomColorRoles>>;
  extraVars?: Record<CssVarName, string | undefined>;
}

export type FlatTokenMap = Record<CssVarName, string>;

export type ColorSchemeValue = 'light' | 'dark' | 'light dark' | 'normal';

export interface CompileThemeOptions {
  selector?: string;
  layer?: string;
  colorScheme?: ColorSchemeValue;
  indent?: string;
}

export interface ApplyThemeOptions {
  target?: HTMLElement | null;
  colorScheme?: ColorSchemeValue;
}

export interface AllowedVarsOptions {
  customColors?: readonly string[];
  extraVars?: readonly string[];
}

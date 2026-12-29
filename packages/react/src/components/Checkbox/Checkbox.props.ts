import type { CheckboxRootProps as BaseCheckboxRootProps } from '@base-ui/react/checkbox';

export type CheckboxColor = 'primary' | 'secondary' | 'tertiary' | 'error' | 'success' | 'warning' | 'info';

export type CheckboxSize = 'sm' | 'md' | 'lg';

export interface CheckboxProps extends Omit<BaseCheckboxRootProps, 'color' | 'children'> {
  /**
   * 复选框语义色，映射到 @zidian-ui/token colorContract 角色
   * @default 'primary'
   */
  color?: CheckboxColor;
  /**
   * 复选框尺寸（md 为 M3 标准 18dp 规格）
   * @default 'md'
   */
  size?: CheckboxSize;
  /**
   * 是否处于校验错误态
   * @default false
   */
  invalid?: boolean;
}

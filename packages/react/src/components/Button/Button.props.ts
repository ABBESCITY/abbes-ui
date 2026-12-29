import type { ButtonProps as BaseButtonProps } from '@base-ui/react/button';

export type ButtonColor = 'primary' | 'secondary' | 'tertiary' | 'error' | 'success' | 'warning' | 'info';

export type ButtonVariant = 'filled' | 'tonal' | 'outlined' | 'text' | 'elevated';

export interface ButtonProps extends Omit<BaseButtonProps, 'color'> {
  /**
   * 按钮语义色，映射到 @zidian-ui/token 的 colorContract 角色
   * @default 'primary'
   */
  color?: ButtonColor;
  /**
   * 按钮视觉变体
   * @default 'filled'
   */
  variant?: ButtonVariant;
  /**
   * 是否处于不可交互状态
   * @default false
   */
  disabled?: boolean;
}

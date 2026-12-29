import type { ReactNode } from 'react';
import type { InputProps as BaseInputProps } from '@base-ui/react/input';

export type InputColor = 'primary' | 'secondary' | 'tertiary' | 'error' | 'success' | 'warning' | 'info';

export type InputVariant = 'outlined' | 'filled';

export type InputSize = 'sm' | 'md' | 'lg';

export interface InputProps extends Omit<BaseInputProps, 'color' | 'size'> {
  /**
   * 输入框语义强调色（聚焦态边框/指示线与光标色），映射到 @zidian-ui/token colorContract
   * @default 'primary'
   */
  color?: InputColor;
  /**
   * 输入框视觉变体（遵循 M3 Text Field Outlined / Filled 规范）
   * @default 'outlined'
   */
  variant?: InputVariant;
  /**
   * 输入框尺寸
   * @default 'md'
   */
  size?: InputSize;
  /**
   * 是否处于校验错误态
   * @default false
   */
  invalid?: boolean;
  /**
   * 是否占满父容器宽度
   * @default false
   */
  fullWidth?: boolean;
  /**
   * 前置图标槽位
   */
  leadingIcon?: ReactNode;
  /**
   * 后置图标槽位
   */
  trailingIcon?: ReactNode;
}

import type { RadioRootProps as BaseRadioRootProps } from '@base-ui/react/radio';
import type { RadioGroupProps as BaseRadioGroupProps } from '@base-ui/react/radio-group';

export type RadioColor = 'primary' | 'secondary' | 'tertiary' | 'error' | 'success' | 'warning' | 'info';

export type RadioSize = 'sm' | 'md' | 'lg';

export type RadioGroupOrientation = 'horizontal' | 'vertical';

export interface RadioProps<Value = string> extends Omit<BaseRadioRootProps<Value>, 'color' | 'children'> {
  /**
   * 单选框语义色，映射到 @zidian-ui/token colorContract 角色（未指定时继承 RadioGroup）
   * @default 'primary'
   */
  color?: RadioColor;
  /**
   * 单选框尺寸（md 为 M3 标准 20dp 规格，未指定时继承 RadioGroup）
   * @default 'md'
   */
  size?: RadioSize;
  /**
   * 是否处于校验错误态（未指定时继承 RadioGroup）
   * @default false
   */
  invalid?: boolean;
}

export interface RadioGroupProps<Value = string> extends Omit<BaseRadioGroupProps<Value>, 'color'> {
  /**
   * 组内单选框默认语义色
   * @default 'primary'
   */
  color?: RadioColor;
  /**
   * 组内单选框默认尺寸
   * @default 'md'
   */
  size?: RadioSize;
  /**
   * 组内单选框是否处于校验错误态
   * @default false
   */
  invalid?: boolean;
  /**
   * 单选组排列方向
   * @default 'vertical'
   */
  orientation?: RadioGroupOrientation;
}

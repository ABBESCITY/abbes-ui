import type { CSSProperties, ReactNode } from 'react';
import type { SelectRootProps as BaseSelectRootProps } from '@base-ui/react/select';

export type SelectColor = 'primary' | 'secondary' | 'tertiary' | 'error' | 'success' | 'warning' | 'info';

export type SelectVariant = 'outlined' | 'filled';

export type SelectSize = 'sm' | 'md' | 'lg';

export interface SelectOption<Value extends string = string> {
  /**
   * 选项展示文案
   */
  label: ReactNode;
  /**
   * 选项值
   */
  value: Value;
  /**
   * 是否禁用该选项
   * @default false
   */
  disabled?: boolean;
}

export interface SelectOptionGroup<Value extends string = string> {
  /**
   * 分组标题
   */
  label: ReactNode;
  /**
   * 分组下的选项列表
   */
  options: readonly SelectOption<Value>[];
}

export type SelectItemOption<Value extends string = string> = SelectOption<Value> | SelectOptionGroup<Value>;

export interface SelectProps<Value extends string = string>
  extends Omit<BaseSelectRootProps<Value, false>, 'children' | 'items' | 'multiple'> {
  /**
   * 选项列表（支持平铺选项或分组选项）
   */
  options: readonly SelectItemOption<Value>[];
  /**
   * 选择器语义强调色，映射到 @zidian-ui/token colorContract
   * @default 'primary'
   */
  color?: SelectColor;
  /**
   * 选择器视觉变体（遵循 M3 Exposed Dropdown Menu Outlined / Filled 规范）
   * @default 'outlined'
   */
  variant?: SelectVariant;
  /**
   * 选择器尺寸
   * @default 'md'
   */
  size?: SelectSize;
  /**
   * 未选中时的占位文案
   */
  placeholder?: ReactNode;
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
   * 触发器附加类名
   */
  className?: string;
  /**
   * 触发器内联样式
   */
  style?: CSSProperties;
  /**
   * 触发器无障碍标签
   */
  'aria-label'?: string;
  /**
   * 触发器关联标签 ID
   */
  'aria-labelledby'?: string;
}

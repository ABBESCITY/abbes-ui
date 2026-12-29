import type { ReactNode } from 'react';
import type { SwitchRootProps as BaseSwitchRootProps } from '@base-ui/react/switch';

export type SwitchColor = 'primary' | 'secondary' | 'tertiary' | 'error' | 'success' | 'warning' | 'info';

export type SwitchSize = 'sm' | 'md' | 'lg';

export interface SwitchProps extends Omit<BaseSwitchRootProps, 'color' | 'children'> {
  /**
   * 开关语义色，映射到 @zidian-ui/token 的 colorContract 角色
   * @default 'primary'
   */
  color?: SwitchColor;
  /**
   * 开关尺寸（md 为 M3 标准 52x32 规格）
   * @default 'md'
   */
  size?: SwitchSize;
  /**
   * 是否在滑块内展示 M3 默认状态图标（选中勾选 / 未选中关闭）
   * @default false
   */
  showIcons?: boolean;
  /**
   * 选中态自定义滑块图标（传入时自动启用选中态图标）
   */
  checkedIcon?: ReactNode;
  /**
   * 未选中态自定义滑块图标（传入时自动启用未选中态图标）
   */
  uncheckedIcon?: ReactNode;
}

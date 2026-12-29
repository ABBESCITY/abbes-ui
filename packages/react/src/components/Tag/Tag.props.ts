import type { HTMLAttributes, KeyboardEvent, MouseEvent, ReactNode } from 'react';

export type TagColor = 'neutral' | 'primary' | 'secondary' | 'tertiary' | 'error' | 'success' | 'warning' | 'info';

export type TagVariant = 'tonal' | 'outlined' | 'filled' | 'elevated';

export type TagSize = 'sm' | 'md' | 'lg';

export interface TagProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'color'> {
  /**
   * 标签语义色，映射到 @zidian-ui/token 的 colorContract 角色
   * @default 'primary'
   */
  color?: TagColor;
  /**
   * 标签视觉变体（遵循 M3 Chip / Tag 规范）
   * @default 'tonal'
   */
  variant?: TagVariant;
  /**
   * 标签尺寸
   * @default 'md'
   */
  size?: TagSize;
  /**
   * 前置图标或头像槽位
   */
  leadingIcon?: ReactNode;
  /**
   * 后置图标槽位（与 closable 同时存在时位于关闭按钮之前）
   */
  trailingIcon?: ReactNode;
  /**
   * 是否处于选中态（类似 M3 Filter Chip，传入 boolean 时标签变为可交互）
   */
  selected?: boolean;
  /**
   * 选中态时是否自动展示前置勾选图标（当未传入 leadingIcon 时生效）
   * @default true
   */
  showSelectedIcon?: boolean;
  /**
   * 是否显示关闭/移除按钮（类似 M3 Input Chip）
   * @default false
   */
  closable?: boolean;
  /**
   * 点击关闭按钮或按下 Backspace / Delete 时触发
   */
  onClose?: (event: MouseEvent<HTMLButtonElement> | KeyboardEvent<HTMLSpanElement>) => void;
  /**
   * 关闭按钮的无障碍标签
   * @default 'Remove'
   */
  closeLabel?: string;
  /**
   * 是否处于不可交互状态
   * @default false
   */
  disabled?: boolean;
}

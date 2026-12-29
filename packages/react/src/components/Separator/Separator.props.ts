import type { SeparatorProps as BaseSeparatorProps } from '@base-ui/react/separator';

export type SeparatorVariant = 'full-width' | 'inset' | 'middle-inset';

export type SeparatorColor = 'default' | 'strong';

export interface SeparatorProps extends BaseSeparatorProps {
  /**
   * 分隔线间距变体（遵循 M3 Divider 规范）
   * @default 'full-width'
   */
  variant?: SeparatorVariant;
  /**
   * 分隔线对比度层级
   * @default 'default'
   */
  color?: SeparatorColor;
}

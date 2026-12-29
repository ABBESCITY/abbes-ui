import clsx from 'clsx';
import { forwardRef } from 'react';

import { Separator as BaseSeparator } from '@base-ui/react/separator';

import './index.token.scss';
import './index.style.scss';

import type { SeparatorProps } from './Separator.props';

export const Separator = forwardRef<HTMLDivElement, SeparatorProps>(function Separator(
  {
    orientation = 'horizontal',
    variant = 'full-width',
    color = 'default',
    className,
    children,
    ...rest
  },
  ref,
) {
  const hasLabel = children !== undefined && children !== null && children !== '';

  const resolvedClassName =
    typeof className === 'function'
      ? (state: BaseSeparator.State) => clsx('zui-separator', className(state))
      : clsx('zui-separator', className);

  return (
    <BaseSeparator
      ref={ref}
      orientation={orientation}
      data-orientation={orientation}
      data-variant={variant}
      data-color={color}
      data-has-label={hasLabel ? '' : undefined}
      className={resolvedClassName}
      {...rest}
    >
      {hasLabel ? <span className="zui-separator__label">{children}</span> : null}
    </BaseSeparator>
  );
});

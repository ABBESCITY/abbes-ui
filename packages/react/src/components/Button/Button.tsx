import clsx from 'clsx';
import { forwardRef } from 'react';

import { Button as BaseButton } from '@base-ui/react/button';

import './index.token.scss';
import './index.style.scss';

import type { ButtonProps } from './Button.props';

export const Button = forwardRef<HTMLElement, ButtonProps>(function Button(
  { color = 'primary', variant = 'filled', disabled = false, className, ...rest },
  ref,
) {
  const resolvedClassName =
    typeof className === 'function'
      ? (state: BaseButton.State) => clsx('zui-button', className(state))
      : clsx('zui-button', className);

  return (
    <BaseButton
      ref={ref}
      disabled={disabled}
      data-color={color}
      data-variant={variant}
      className={resolvedClassName}
      {...rest}
    />
  );
});

import clsx from 'clsx';
import { forwardRef } from 'react';

import { Input as BaseInput } from '@base-ui/react/input';

import './index.token.scss';
import './index.style.scss';

import type { InputProps } from './Input.props';

export const Input = forwardRef<HTMLElement, InputProps>(function Input(
  {
    color = 'primary',
    variant = 'outlined',
    size = 'md',
    invalid = false,
    fullWidth = false,
    disabled = false,
    readOnly = false,
    leadingIcon,
    trailingIcon,
    className,
    style,
    'aria-invalid': ariaInvalid,
    ...rest
  },
  ref,
) {
  const isFunctionClassName = typeof className === 'function';
  const isFunctionStyle = typeof style === 'function';
  const resolvedInputClassName = isFunctionClassName
    ? (state: BaseInput.State) => clsx('zui-input__control', className(state))
    : 'zui-input__control';

  return (
    <div
      data-color={color}
      data-variant={variant}
      data-size={size}
      data-invalid={invalid ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
      data-readonly={readOnly ? '' : undefined}
      data-full-width={fullWidth ? '' : undefined}
      data-has-leading={leadingIcon ? '' : undefined}
      data-has-trailing={trailingIcon ? '' : undefined}
      className={clsx('zui-input', !isFunctionClassName && className)}
      style={isFunctionStyle ? undefined : style}
    >
      {leadingIcon ? <span className="zui-input__leading">{leadingIcon}</span> : null}
      <BaseInput
        ref={ref}
        disabled={disabled}
        readOnly={readOnly}
        aria-invalid={ariaInvalid ?? (invalid ? true : undefined)}
        className={resolvedInputClassName}
        style={isFunctionStyle ? style : undefined}
        {...rest}
      />
      {trailingIcon ? <span className="zui-input__trailing">{trailingIcon}</span> : null}
    </div>
  );
});

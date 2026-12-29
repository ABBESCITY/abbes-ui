import clsx from 'clsx';
import { forwardRef } from 'react';

import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';

import './index.token.scss';
import './index.style.scss';

import type { CheckboxRootState } from '@base-ui/react/checkbox';
import type { CheckboxProps } from './Checkbox.props';

function CheckIcon() {
  return (
    <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M6.75 12.13L3.62 9L2.56 10.06L6.75 14.25L15.75 5.25L14.69 4.19L6.75 12.13Z"
        fill="currentColor"
      />
    </svg>
  );
}

function IndeterminateIcon() {
  return (
    <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" focusable="false">
      <path d="M4 8.25H14V9.75H4V8.25Z" fill="currentColor" />
    </svg>
  );
}

export const Checkbox = forwardRef<HTMLElement, CheckboxProps>(function Checkbox(
  {
    color = 'primary',
    size = 'md',
    invalid = false,
    disabled = false,
    className,
    'aria-invalid': ariaInvalid,
    ...rest
  },
  ref,
) {
  const resolvedClassName =
    typeof className === 'function'
      ? (state: CheckboxRootState) => clsx('zui-checkbox', className(state))
      : clsx('zui-checkbox', className);

  return (
    <BaseCheckbox.Root
      ref={ref}
      disabled={disabled}
      aria-invalid={ariaInvalid ?? (invalid ? true : undefined)}
      data-color={color}
      data-size={size}
      data-invalid={invalid ? '' : undefined}
      className={resolvedClassName}
      {...rest}
    >
      <BaseCheckbox.Indicator className="zui-checkbox__indicator" keepMounted>
        <span className="zui-checkbox__icon zui-checkbox__icon--checked">
          <CheckIcon />
        </span>
        <span className="zui-checkbox__icon zui-checkbox__icon--indeterminate">
          <IndeterminateIcon />
        </span>
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  );
});

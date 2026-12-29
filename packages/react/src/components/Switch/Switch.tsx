import clsx from 'clsx';
import { forwardRef } from 'react';

import { Switch as BaseSwitch } from '@base-ui/react/switch';

import './index.token.scss';
import './index.style.scss';

import type { SwitchRootState } from '@base-ui/react/switch';
import type { SwitchProps } from './Switch.props';

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M6.36 10.78L3.58 8L2.63 8.94L6.36 12.67L14.36 4.67L13.42 3.73L6.36 10.78Z"
        fill="currentColor"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M12.67 4.27L11.73 3.33L8 7.06L4.27 3.33L3.33 4.27L7.06 8L3.33 11.73L4.27 12.67L8 8.94L11.73 12.67L12.67 11.73L8.94 8L12.67 4.27Z"
        fill="currentColor"
      />
    </svg>
  );
}

export const Switch = forwardRef<HTMLElement, SwitchProps>(function Switch(
  {
    color = 'primary',
    size = 'md',
    showIcons = false,
    checkedIcon,
    uncheckedIcon,
    disabled = false,
    className,
    ...rest
  },
  ref,
) {
  const resolvedCheckedIcon = checkedIcon ?? (showIcons ? <CheckIcon /> : null);
  const resolvedUncheckedIcon = uncheckedIcon ?? (showIcons ? <CloseIcon /> : null);

  const resolvedClassName =
    typeof className === 'function'
      ? (state: SwitchRootState) => clsx('zui-switch', className(state))
      : clsx('zui-switch', className);

  return (
    <BaseSwitch.Root
      ref={ref}
      disabled={disabled}
      data-color={color}
      data-size={size}
      data-has-unchecked-icon={resolvedUncheckedIcon ? '' : undefined}
      className={resolvedClassName}
      {...rest}
    >
      <BaseSwitch.Thumb className="zui-switch__thumb">
        {resolvedCheckedIcon ? (
          <span className="zui-switch__icon zui-switch__icon--checked">{resolvedCheckedIcon}</span>
        ) : null}
        {resolvedUncheckedIcon ? (
          <span className="zui-switch__icon zui-switch__icon--unchecked">{resolvedUncheckedIcon}</span>
        ) : null}
      </BaseSwitch.Thumb>
    </BaseSwitch.Root>
  );
});

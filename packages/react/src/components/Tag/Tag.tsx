import clsx from 'clsx';
import { forwardRef } from 'react';

import './index.token.scss';
import './index.style.scss';

import type { KeyboardEvent, MouseEvent } from 'react';
import type { TagProps } from './Tag.props';

function CheckIcon() {
  return (
    <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M6.75 12.1275L3.6225 9L2.5575 10.0575L6.75 14.25L15.75 5.25L14.6925 4.1925L6.75 12.1275Z"
        fill="currentColor"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M14.25 4.8075L13.1925 3.75L9 7.9425L4.8075 3.75L3.75 4.8075L7.9425 9L3.75 13.1925L4.8075 14.25L9 10.0575L13.1925 14.25L14.25 13.1925L10.0575 9L14.25 4.8075Z"
        fill="currentColor"
      />
    </svg>
  );
}

export const Tag = forwardRef<HTMLSpanElement, TagProps>(function Tag(
  {
    color = 'primary',
    variant = 'tonal',
    size = 'md',
    leadingIcon,
    trailingIcon,
    selected,
    showSelectedIcon = true,
    closable = false,
    onClose,
    closeLabel = 'Remove',
    disabled = false,
    className,
    children,
    onClick,
    onKeyDown,
    role,
    tabIndex,
    ...rest
  },
  ref,
) {
  const isInteractive = Boolean(onClick) || selected !== undefined;
  const resolvedLeadingIcon = leadingIcon ?? (selected && showSelectedIcon ? <CheckIcon /> : null);
  const hasLeading = Boolean(resolvedLeadingIcon);
  const hasTrailing = Boolean(trailingIcon) || closable;

  const handleClick = (event: MouseEvent<HTMLSpanElement>) => {
    if (disabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
    onKeyDown?.(event);

    if (disabled || event.defaultPrevented || event.target !== event.currentTarget) {
      return;
    }

    if (isInteractive && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      event.currentTarget.click();
      return;
    }

    if (closable && (event.key === 'Backspace' || event.key === 'Delete')) {
      event.preventDefault();
      onClose?.(event);
    }
  };

  const handleCloseClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    if (disabled) {
      event.preventDefault();
      return;
    }
    onClose?.(event);
  };

  const resolvedRole = role ?? (isInteractive ? 'button' : undefined);
  const resolvedTabIndex = tabIndex ?? (isInteractive ? (disabled ? -1 : 0) : undefined);

  return (
    <span
      ref={ref}
      role={resolvedRole}
      tabIndex={resolvedTabIndex}
      aria-disabled={disabled ? true : undefined}
      aria-pressed={selected !== undefined ? selected : undefined}
      data-color={color}
      data-variant={variant}
      data-size={size}
      data-interactive={isInteractive ? '' : undefined}
      data-selected={selected ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
      data-has-leading={hasLeading ? '' : undefined}
      data-has-trailing={hasTrailing ? '' : undefined}
      className={clsx('zui-tag', className)}
      onClick={isInteractive ? handleClick : undefined}
      onKeyDown={isInteractive || closable ? handleKeyDown : onKeyDown}
      {...rest}
    >
      {resolvedLeadingIcon ? <span className="zui-tag__leading">{resolvedLeadingIcon}</span> : null}
      <span className="zui-tag__label">{children}</span>
      {trailingIcon ? <span className="zui-tag__trailing">{trailingIcon}</span> : null}
      {closable ? (
        <button
          type="button"
          className="zui-tag__close"
          aria-label={closeLabel}
          disabled={disabled}
          onClick={handleCloseClick}
        >
          <CloseIcon />
        </button>
      ) : null}
    </span>
  );
});

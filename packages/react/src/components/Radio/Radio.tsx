import clsx from 'clsx';
import { createContext, forwardRef, useContext, useMemo } from 'react';

import { Radio as BaseRadio } from '@base-ui/react/radio';
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group';

import './index.token.scss';
import './index.style.scss';

import type { ForwardedRef, ReactElement, RefAttributes } from 'react';
import type { RadioRootState } from '@base-ui/react/radio';
import type { RadioGroupState } from '@base-ui/react/radio-group';
import type { RadioColor, RadioGroupProps, RadioProps, RadioSize } from './Radio.props';

interface RadioGroupContextValue {
  color?: RadioColor;
  size?: RadioSize;
  invalid?: boolean;
}

const RadioGroupContext = createContext<RadioGroupContextValue>({});

function RadioGroupInner<Value = string>(
  {
    color = 'primary',
    size = 'md',
    invalid = false,
    orientation = 'vertical',
    className,
    children,
    ...rest
  }: RadioGroupProps<Value>,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const contextValue = useMemo<RadioGroupContextValue>(
    () => ({ color, size, invalid }),
    [color, size, invalid],
  );

  const resolvedClassName =
    typeof className === 'function'
      ? (state: RadioGroupState) => clsx('zui-radio-group', className(state))
      : clsx('zui-radio-group', className);

  return (
    <RadioGroupContext.Provider value={contextValue}>
      <BaseRadioGroup
        ref={ref}
        data-orientation={orientation}
        className={resolvedClassName}
        {...rest}
      >
        {children}
      </BaseRadioGroup>
    </RadioGroupContext.Provider>
  );
}

export const RadioGroup = forwardRef(RadioGroupInner) as <Value = string>(
  props: RadioGroupProps<Value> & RefAttributes<HTMLDivElement>,
) => ReactElement | null;

function RadioInner<Value = string>(
  {
    color,
    size,
    invalid,
    disabled = false,
    className,
    'aria-invalid': ariaInvalid,
    ...rest
  }: RadioProps<Value>,
  ref: ForwardedRef<HTMLButtonElement>,
) {
  const group = useContext(RadioGroupContext);
  const resolvedColor = color ?? group.color ?? 'primary';
  const resolvedSize = size ?? group.size ?? 'md';
  const resolvedInvalid = invalid ?? group.invalid ?? false;

  const resolvedClassName =
    typeof className === 'function'
      ? (state: RadioRootState) => clsx('zui-radio', className(state))
      : clsx('zui-radio', className);

  return (
    <BaseRadio.Root
      ref={ref}
      disabled={disabled}
      aria-invalid={ariaInvalid ?? (resolvedInvalid ? true : undefined)}
      data-color={resolvedColor}
      data-size={resolvedSize}
      data-invalid={resolvedInvalid ? '' : undefined}
      className={resolvedClassName}
      {...rest}
    >
      <BaseRadio.Indicator className="zui-radio__indicator" keepMounted />
    </BaseRadio.Root>
  );
}

export const Radio = forwardRef(RadioInner) as <Value = string>(
  props: RadioProps<Value> & RefAttributes<HTMLButtonElement>,
) => ReactElement | null;

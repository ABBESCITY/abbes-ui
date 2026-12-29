import clsx from 'clsx';
import { forwardRef, useMemo } from 'react';

import { Select as BaseSelect } from '@base-ui/react/select';

import './index.token.scss';
import './index.style.scss';

import type { ForwardedRef, ReactElement, RefAttributes } from 'react';
import type { SelectItemOption, SelectOption, SelectOptionGroup, SelectProps } from './Select.props';

function isOptionGroup<Value extends string>(
  item: SelectItemOption<Value>,
): item is SelectOptionGroup<Value> {
  return 'options' in item;
}

function ArrowDropDownIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M7 10L12 15L17 10H7Z" fill="currentColor" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M7.95 13.48L4.48 10L3.3 11.17L7.95 15.83L17.95 5.83L16.78 4.65L7.95 13.48Z"
        fill="currentColor"
      />
    </svg>
  );
}

function SelectInner<Value extends string = string>(
  {
    options,
    color = 'primary',
    variant = 'outlined',
    size = 'md',
    placeholder = 'Select...',
    invalid = false,
    fullWidth = false,
    disabled = false,
    readOnly = false,
    leadingIcon,
    className,
    style,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledBy,
    ...rest
  }: SelectProps<Value>,
  ref: ForwardedRef<HTMLButtonElement>,
) {
  const flatItems = useMemo(() => {
    const list: Array<{ label: SelectOption<Value>['label']; value: Value }> = [];
    for (const entry of options) {
      if (isOptionGroup(entry)) {
        for (const opt of entry.options) {
          list.push({ label: opt.label, value: opt.value });
        }
      } else {
        list.push({ label: entry.label, value: entry.value });
      }
    }
    return list;
  }, [options]);

  const renderOption = (option: SelectOption<Value>) => (
    <BaseSelect.Item
      key={option.value}
      value={option.value}
      disabled={option.disabled}
      className="zui-select-item"
    >
      <BaseSelect.ItemText className="zui-select-item-text">{option.label}</BaseSelect.ItemText>
      <BaseSelect.ItemIndicator className="zui-select-item-indicator">
        <CheckIcon />
      </BaseSelect.ItemIndicator>
    </BaseSelect.Item>
  );

  return (
    <BaseSelect.Root items={flatItems} disabled={disabled} readOnly={readOnly} {...rest}>
      <BaseSelect.Trigger
        ref={ref}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-invalid={invalid ? true : undefined}
        data-color={color}
        data-variant={variant}
        data-size={size}
        data-invalid={invalid ? '' : undefined}
        data-full-width={fullWidth ? '' : undefined}
        data-has-leading={leadingIcon ? '' : undefined}
        className={clsx('zui-select', className)}
        style={style}
      >
        {leadingIcon ? <span className="zui-select__leading">{leadingIcon}</span> : null}
        <BaseSelect.Value className="zui-select__value" placeholder={placeholder} />
        <BaseSelect.Icon className="zui-select__icon">
          <ArrowDropDownIcon />
        </BaseSelect.Icon>
      </BaseSelect.Trigger>

      <BaseSelect.Portal>
        <BaseSelect.Positioner
          className="zui-select-positioner"
          alignItemWithTrigger={false}
          sideOffset={4}
        >
          <BaseSelect.Popup
            className="zui-select-popup"
            data-color={color}
            data-size={size}
          >
            <BaseSelect.List className="zui-select-list">
              {options.map((entry, index) =>
                isOptionGroup(entry) ? (
                  <BaseSelect.Group key={`group-${index}`} className="zui-select-group">
                    <BaseSelect.GroupLabel className="zui-select-group-label">
                      {entry.label}
                    </BaseSelect.GroupLabel>
                    {entry.options.map(renderOption)}
                  </BaseSelect.Group>
                ) : (
                  renderOption(entry)
                ),
              )}
            </BaseSelect.List>
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
}

export const Select = forwardRef(SelectInner) as <Value extends string = string>(
  props: SelectProps<Value> & RefAttributes<HTMLButtonElement>,
) => ReactElement | null;

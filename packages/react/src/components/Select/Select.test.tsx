// @vitest-environment happy-dom
import { act, createRef } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { Select } from './Select';

import type { Root } from 'react-dom/client';
import type { SelectItemOption } from './Select.props';

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const fruitOptions: SelectItemOption[] = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Cherry', value: 'cherry', disabled: true },
];

describe('Select', () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  it('renders trigger with M3 default attributes and placeholder', () => {
    act(() => {
      root.render(<Select options={fruitOptions} placeholder="Choose fruit" aria-label="Fruit" />);
    });

    const trigger = container.querySelector('.zui-select') as HTMLButtonElement;
    expect(trigger).not.toBeNull();
    expect(trigger.getAttribute('data-variant')).toBe('outlined');
    expect(trigger.getAttribute('data-color')).toBe('primary');
    expect(trigger.getAttribute('data-size')).toBe('md');
    expect(trigger.textContent).toContain('Choose fruit');
  });

  it('supports variant, color, size, invalid, disabled, fullWidth, leadingIcon and ref', () => {
    const ref = createRef<HTMLButtonElement>();

    act(() => {
      root.render(
        <Select
          ref={ref}
          options={fruitOptions}
          defaultValue="apple"
          variant="filled"
          color="secondary"
          size="lg"
          invalid
          disabled
          fullWidth
          leadingIcon={<span data-testid="lead">*</span>}
          className="custom-select"
        />,
      );
    });

    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    expect(ref.current?.classList.contains('custom-select')).toBe(true);
    expect(ref.current?.getAttribute('data-variant')).toBe('filled');
    expect(ref.current?.getAttribute('data-color')).toBe('secondary');
    expect(ref.current?.getAttribute('data-size')).toBe('lg');
    expect(ref.current?.hasAttribute('data-invalid')).toBe(true);
    expect(ref.current?.hasAttribute('data-full-width')).toBe(true);
    expect(ref.current?.hasAttribute('data-has-leading')).toBe(true);
    expect(ref.current?.getAttribute('aria-invalid')).toBe('true');
    expect(ref.current?.disabled).toBe(true);
    expect(ref.current?.textContent).toContain('Apple');
    expect(container.querySelector('[data-testid="lead"]')?.textContent).toBe('*');
  });

  it('opens popup, renders grouped options, and selects an item', () => {
    const onValueChange = vi.fn();
    const groupedOptions: SelectItemOption[] = [
      {
        label: 'Fruits',
        options: [
          { label: 'Apple', value: 'apple' },
          { label: 'Mango', value: 'mango' },
        ],
      },
    ];

    act(() => {
      root.render(
        <Select
          options={groupedOptions}
          defaultOpen
          onValueChange={onValueChange}
          aria-label="Grouped fruit"
        />,
      );
    });

    const popup = document.body.querySelector('.zui-select-popup');
    expect(popup).not.toBeNull();
    expect(document.body.querySelector('.zui-select-group-label')?.textContent).toBe('Fruits');

    const items = document.body.querySelectorAll('.zui-select-item');
    expect(items.length).toBe(2);

    act(() => {
      (items[1] as HTMLElement).click();
    });

    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onValueChange.mock.calls[0]?.[0]).toBe('mango');
  });
});

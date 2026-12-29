// @vitest-environment happy-dom
import { act, createRef } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { Input } from './Input';

import type { Root } from 'react-dom/client';

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

describe('Input', () => {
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

  it('renders input with M3 default attributes', () => {
    act(() => {
      root.render(<Input placeholder="Enter text" />);
    });

    const wrapper = container.querySelector('.zui-input') as HTMLDivElement;
    const input = container.querySelector('.zui-input__control') as HTMLInputElement;

    expect(wrapper).not.toBeNull();
    expect(input).not.toBeNull();
    expect(wrapper.getAttribute('data-variant')).toBe('outlined');
    expect(wrapper.getAttribute('data-color')).toBe('primary');
    expect(wrapper.getAttribute('data-size')).toBe('md');
    expect(input.placeholder).toBe('Enter text');
  });

  it('supports variant, color, size, fullWidth, invalid, disabled and ref forwarding', () => {
    const ref = createRef<HTMLElement>();

    act(() => {
      root.render(
        <Input
          ref={ref}
          variant="filled"
          color="secondary"
          size="lg"
          fullWidth
          invalid
          disabled
          className="custom-input"
        />,
      );
    });

    const wrapper = container.querySelector('.zui-input') as HTMLDivElement;
    const input = container.querySelector('.zui-input__control') as HTMLInputElement;

    expect(ref.current).toBe(input);
    expect(wrapper.classList.contains('custom-input')).toBe(true);
    expect(wrapper.getAttribute('data-variant')).toBe('filled');
    expect(wrapper.getAttribute('data-color')).toBe('secondary');
    expect(wrapper.getAttribute('data-size')).toBe('lg');
    expect(wrapper.hasAttribute('data-full-width')).toBe(true);
    expect(wrapper.hasAttribute('data-invalid')).toBe(true);
    expect(wrapper.hasAttribute('data-disabled')).toBe(true);
    expect(input.disabled).toBe(true);
    expect(input.getAttribute('aria-invalid')).toBe('true');
  });

  it('renders leadingIcon and trailingIcon slots', () => {
    act(() => {
      root.render(
        <Input
          leadingIcon={<span data-testid="lead">@</span>}
          trailingIcon={<span data-testid="trail">.com</span>}
        />,
      );
    });

    const wrapper = container.querySelector('.zui-input') as HTMLDivElement;
    expect(wrapper.hasAttribute('data-has-leading')).toBe(true);
    expect(wrapper.hasAttribute('data-has-trailing')).toBe(true);
    expect(container.querySelector('[data-testid="lead"]')?.textContent).toBe('@');
    expect(container.querySelector('[data-testid="trail"]')?.textContent).toBe('.com');
  });

  it('fires onValueChange when input value changes', () => {
    const onValueChange = vi.fn();

    act(() => {
      root.render(<Input defaultValue="" onValueChange={onValueChange} />);
    });

    const input = container.querySelector('.zui-input__control') as HTMLInputElement;
    const valueSetter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;

    act(() => {
      valueSetter?.call(input, 'Material 3');
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });

    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onValueChange.mock.calls[0]?.[0]).toBe('Material 3');
  });
});

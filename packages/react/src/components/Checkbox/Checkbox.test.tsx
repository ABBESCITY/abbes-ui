// @vitest-environment happy-dom
import { act, createRef } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { Checkbox } from './Checkbox';

import type { Root } from 'react-dom/client';

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

describe('Checkbox', () => {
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

  it('renders checkbox with M3 default attributes', () => {
    act(() => {
      root.render(<Checkbox aria-label="Accept terms" />);
    });

    const cb = container.querySelector('.zui-checkbox') as HTMLElement;
    expect(cb).not.toBeNull();
    expect(cb.getAttribute('role')).toBe('checkbox');
    expect(cb.getAttribute('aria-checked')).toBe('false');
    expect(cb.getAttribute('data-color')).toBe('primary');
    expect(cb.getAttribute('data-size')).toBe('md');
    expect(cb.hasAttribute('data-unchecked')).toBe(true);
  });

  it('toggles state on click and calls onCheckedChange', () => {
    const onCheckedChange = vi.fn();

    act(() => {
      root.render(<Checkbox aria-label="Subscribe" onCheckedChange={onCheckedChange} />);
    });

    const cb = container.querySelector('.zui-checkbox') as HTMLElement;

    act(() => {
      cb.click();
    });

    expect(onCheckedChange).toHaveBeenCalledTimes(1);
    expect(onCheckedChange.mock.calls[0]?.[0]).toBe(true);
    expect(cb.getAttribute('aria-checked')).toBe('true');
    expect(cb.hasAttribute('data-checked')).toBe(true);
  });

  it('supports indeterminate, invalid, color, size, function className and ref', () => {
    const ref = createRef<HTMLElement>();

    act(() => {
      root.render(
        <Checkbox
          ref={ref}
          aria-label="Select all"
          indeterminate
          invalid
          color="secondary"
          size="lg"
          className={(state) => (state.indeterminate ? 'is-mixed' : '')}
        />,
      );
    });

    expect(ref.current).not.toBeNull();
    expect(ref.current?.getAttribute('aria-checked')).toBe('mixed');
    expect(ref.current?.hasAttribute('data-indeterminate')).toBe(true);
    expect(ref.current?.hasAttribute('data-invalid')).toBe(true);
    expect(ref.current?.getAttribute('aria-invalid')).toBe('true');
    expect(ref.current?.getAttribute('data-color')).toBe('secondary');
    expect(ref.current?.getAttribute('data-size')).toBe('lg');
    expect(ref.current?.classList.contains('is-mixed')).toBe(true);
  });

  it('blocks interaction when disabled', () => {
    const onCheckedChange = vi.fn();

    act(() => {
      root.render(<Checkbox aria-label="Disabled" disabled onCheckedChange={onCheckedChange} />);
    });

    const cb = container.querySelector('.zui-checkbox') as HTMLElement;
    expect(cb.hasAttribute('data-disabled')).toBe(true);

    act(() => {
      cb.click();
    });

    expect(onCheckedChange).not.toHaveBeenCalled();
  });
});

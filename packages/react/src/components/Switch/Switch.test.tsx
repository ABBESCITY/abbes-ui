// @vitest-environment happy-dom
import { act, createRef } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { Switch } from './Switch';

import type { Root } from 'react-dom/client';

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

describe('Switch', () => {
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

  it('renders switch with M3 default attributes', () => {
    act(() => {
      root.render(<Switch aria-label="Notifications" />);
    });

    const sw = container.querySelector('.zui-switch') as HTMLElement;
    const thumb = container.querySelector('.zui-switch__thumb') as HTMLElement;

    expect(sw).not.toBeNull();
    expect(thumb).not.toBeNull();
    expect(sw.getAttribute('role')).toBe('switch');
    expect(sw.getAttribute('aria-checked')).toBe('false');
    expect(sw.getAttribute('data-color')).toBe('primary');
    expect(sw.getAttribute('data-size')).toBe('md');
    expect(sw.hasAttribute('data-unchecked')).toBe(true);
    expect(sw.hasAttribute('data-has-unchecked-icon')).toBe(false);
  });

  it('toggles state in uncontrolled mode and invokes onCheckedChange', () => {
    const onCheckedChange = vi.fn();

    act(() => {
      root.render(<Switch aria-label="Dark mode" onCheckedChange={onCheckedChange} />);
    });

    const sw = container.querySelector('.zui-switch') as HTMLElement;
    const thumb = container.querySelector('.zui-switch__thumb') as HTMLElement;

    act(() => {
      sw.click();
    });

    expect(onCheckedChange).toHaveBeenCalledTimes(1);
    expect(onCheckedChange.mock.calls[0]?.[0]).toBe(true);
    expect(sw.getAttribute('aria-checked')).toBe('true');
    expect(sw.hasAttribute('data-checked')).toBe(true);
    expect(thumb.hasAttribute('data-checked')).toBe(true);

    act(() => {
      sw.click();
    });

    expect(onCheckedChange).toHaveBeenCalledTimes(2);
    expect(onCheckedChange.mock.calls[1]?.[0]).toBe(false);
    expect(sw.getAttribute('aria-checked')).toBe('false');
    expect(sw.hasAttribute('data-unchecked')).toBe(true);
  });

  it('supports controlled checked prop', () => {
    const onCheckedChange = vi.fn();

    act(() => {
      root.render(<Switch aria-label="Sync" checked={false} onCheckedChange={onCheckedChange} />);
    });

    const sw = container.querySelector('.zui-switch') as HTMLElement;

    act(() => {
      sw.click();
    });

    expect(onCheckedChange).toHaveBeenCalledTimes(1);
    expect(onCheckedChange.mock.calls[0]?.[0]).toBe(true);
    expect(sw.getAttribute('aria-checked')).toBe('false');

    act(() => {
      root.render(<Switch aria-label="Sync" checked onCheckedChange={onCheckedChange} />);
    });

    expect(sw.getAttribute('aria-checked')).toBe('true');
    expect(sw.hasAttribute('data-checked')).toBe(true);
  });

  it('supports color, size, function className and ref forwarding', () => {
    const ref = createRef<HTMLElement>();

    act(() => {
      root.render(
        <Switch
          ref={ref}
          aria-label="Status"
          defaultChecked
          color="success"
          size="lg"
          className={(state) => (state.checked ? 'is-on' : 'is-off')}
        />,
      );
    });

    expect(ref.current).not.toBeNull();
    expect(ref.current?.classList.contains('zui-switch')).toBe(true);
    expect(ref.current?.classList.contains('is-on')).toBe(true);
    expect(ref.current?.getAttribute('data-color')).toBe('success');
    expect(ref.current?.getAttribute('data-size')).toBe('lg');
  });

  it('renders M3 default icons when showIcons is enabled and supports custom icons', () => {
    act(() => {
      root.render(<Switch aria-label="With icons" showIcons />);
    });

    const sw = container.querySelector('.zui-switch') as HTMLElement;
    expect(sw.hasAttribute('data-has-unchecked-icon')).toBe(true);
    expect(container.querySelector('.zui-switch__icon--checked svg')).not.toBeNull();
    expect(container.querySelector('.zui-switch__icon--unchecked svg')).not.toBeNull();

    act(() => {
      root.render(
        <Switch
          aria-label="Custom icons"
          checkedIcon={<span data-testid="on">ON</span>}
          uncheckedIcon={<span data-testid="off">OFF</span>}
        />,
      );
    });

    expect(container.querySelector('[data-testid="on"]')?.textContent).toBe('ON');
    expect(container.querySelector('[data-testid="off"]')?.textContent).toBe('OFF');
  });

  it('blocks interaction when disabled or readOnly', () => {
    const onCheckedChange = vi.fn();

    act(() => {
      root.render(<Switch aria-label="Disabled switch" disabled onCheckedChange={onCheckedChange} />);
    });

    const sw = container.querySelector('.zui-switch') as HTMLElement;
    expect(sw.hasAttribute('data-disabled')).toBe(true);

    act(() => {
      sw.click();
    });
    expect(onCheckedChange).not.toHaveBeenCalled();

    act(() => {
      root.render(<Switch aria-label="Readonly switch" readOnly onCheckedChange={onCheckedChange} />);
    });

    expect(sw.hasAttribute('data-readonly')).toBe(true);

    act(() => {
      sw.click();
    });
    expect(onCheckedChange).not.toHaveBeenCalled();
  });
});

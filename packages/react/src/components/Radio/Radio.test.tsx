// @vitest-environment happy-dom
import { act, createRef } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { Radio, RadioGroup } from './Radio';

import type { Root } from 'react-dom/client';

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

describe('Radio & RadioGroup', () => {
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

  it('renders radio group and selects items via click', () => {
    const onValueChange = vi.fn();

    act(() => {
      root.render(
        <RadioGroup aria-label="Plan" defaultValue="free" onValueChange={onValueChange}>
          <Radio value="free" aria-label="Free" />
          <Radio value="pro" aria-label="Pro" />
        </RadioGroup>,
      );
    });

    const group = container.querySelector('.zui-radio-group') as HTMLDivElement;
    const radios = container.querySelectorAll('.zui-radio');

    expect(group.getAttribute('role')).toBe('radiogroup');
    expect(group.getAttribute('data-orientation')).toBe('vertical');
    expect(radios.length).toBe(2);
    expect(radios[0]?.getAttribute('aria-checked')).toBe('true');
    expect(radios[1]?.getAttribute('aria-checked')).toBe('false');

    act(() => {
      (radios[1] as HTMLElement).click();
    });

    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onValueChange.mock.calls[0]?.[0]).toBe('pro');
    expect(radios[0]?.getAttribute('aria-checked')).toBe('false');
    expect(radios[1]?.getAttribute('aria-checked')).toBe('true');
  });

  it('propagates color, size, invalid from RadioGroup and allows per-radio override', () => {
    const groupRef = createRef<HTMLDivElement>();

    act(() => {
      root.render(
        <RadioGroup ref={groupRef} orientation="horizontal" color="tertiary" size="lg" invalid>
          <Radio value="a" aria-label="Option A" />
          <Radio value="b" aria-label="Option B" color="success" size="sm" invalid={false} />
        </RadioGroup>,
      );
    });

    const radios = container.querySelectorAll('.zui-radio');

    expect(groupRef.current).toBeInstanceOf(HTMLDivElement);
    expect(groupRef.current?.getAttribute('data-orientation')).toBe('horizontal');

    expect(radios[0]?.getAttribute('data-color')).toBe('tertiary');
    expect(radios[0]?.getAttribute('data-size')).toBe('lg');
    expect(radios[0]?.hasAttribute('data-invalid')).toBe(true);
    expect(radios[0]?.getAttribute('aria-invalid')).toBe('true');

    expect(radios[1]?.getAttribute('data-color')).toBe('success');
    expect(radios[1]?.getAttribute('data-size')).toBe('sm');
    expect(radios[1]?.hasAttribute('data-invalid')).toBe(false);
  });

  it('blocks selection when disabled', () => {
    const onValueChange = vi.fn();

    act(() => {
      root.render(
        <RadioGroup aria-label="Disabled group" defaultValue="a" onValueChange={onValueChange}>
          <Radio value="a" aria-label="A" />
          <Radio value="b" aria-label="B" disabled />
        </RadioGroup>,
      );
    });

    const radios = container.querySelectorAll('.zui-radio');
    expect(radios[1]?.hasAttribute('data-disabled')).toBe(true);

    act(() => {
      (radios[1] as HTMLElement).click();
    });

    expect(onValueChange).not.toHaveBeenCalled();
  });
});

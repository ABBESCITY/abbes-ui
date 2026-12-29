// @vitest-environment happy-dom
import { act, createRef } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { Separator } from './Separator';

import type { Root } from 'react-dom/client';

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

describe('Separator', () => {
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

  it('renders horizontal separator with M3 default attributes', () => {
    act(() => {
      root.render(<Separator />);
    });

    const el = container.querySelector('.zui-separator') as HTMLDivElement;
    expect(el).not.toBeNull();
    expect(el.getAttribute('role')).toBe('separator');
    expect(el.getAttribute('aria-orientation')).toBe('horizontal');
    expect(el.getAttribute('data-orientation')).toBe('horizontal');
    expect(el.getAttribute('data-variant')).toBe('full-width');
    expect(el.getAttribute('data-color')).toBe('default');
    expect(el.hasAttribute('data-has-label')).toBe(false);
  });

  it('supports vertical orientation, inset variants, color, function className and ref', () => {
    const ref = createRef<HTMLDivElement>();

    act(() => {
      root.render(
        <Separator
          ref={ref}
          orientation="vertical"
          variant="middle-inset"
          color="strong"
          className={(state) => `orient-${state.orientation}`}
        />,
      );
    });

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current?.getAttribute('aria-orientation')).toBe('vertical');
    expect(ref.current?.getAttribute('data-orientation')).toBe('vertical');
    expect(ref.current?.getAttribute('data-variant')).toBe('middle-inset');
    expect(ref.current?.getAttribute('data-color')).toBe('strong');
    expect(ref.current?.classList.contains('orient-vertical')).toBe(true);
  });

  it('renders centered label when children is provided', () => {
    act(() => {
      root.render(<Separator>OR</Separator>);
    });

    const el = container.querySelector('.zui-separator') as HTMLDivElement;
    const label = container.querySelector('.zui-separator__label') as HTMLSpanElement;

    expect(el.hasAttribute('data-has-label')).toBe(true);
    expect(label).not.toBeNull();
    expect(label.textContent).toBe('OR');
  });
});

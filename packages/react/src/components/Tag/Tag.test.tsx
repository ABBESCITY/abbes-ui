// @vitest-environment happy-dom
import { act, createRef } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { Tag } from './Tag';

import type { Root } from 'react-dom/client';

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

describe('Tag', () => {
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

  it('renders static tag with M3 default attributes', () => {
    act(() => {
      root.render(<Tag>Material 3</Tag>);
    });

    const tag = container.querySelector('.zui-tag') as HTMLSpanElement;
    expect(tag).not.toBeNull();
    expect(tag.tagName).toBe('SPAN');
    expect(tag.textContent).toBe('Material 3');
    expect(tag.getAttribute('data-color')).toBe('primary');
    expect(tag.getAttribute('data-variant')).toBe('tonal');
    expect(tag.getAttribute('data-size')).toBe('md');
    expect(tag.hasAttribute('data-interactive')).toBe(false);
    expect(tag.getAttribute('role')).toBeNull();
    expect(tag.getAttribute('tabindex')).toBeNull();
  });

  it('supports color, variant, size, className and ref forwarding', () => {
    const ref = createRef<HTMLSpanElement>();

    act(() => {
      root.render(
        <Tag ref={ref} color="success" variant="outlined" size="sm" className="custom-tag">
          Active
        </Tag>,
      );
    });

    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
    expect(ref.current?.classList.contains('zui-tag')).toBe(true);
    expect(ref.current?.classList.contains('custom-tag')).toBe(true);
    expect(ref.current?.getAttribute('data-color')).toBe('success');
    expect(ref.current?.getAttribute('data-variant')).toBe('outlined');
    expect(ref.current?.getAttribute('data-size')).toBe('sm');
  });

  it('handles clickable interaction via mouse and keyboard', () => {
    const onClick = vi.fn();

    act(() => {
      root.render(<Tag onClick={onClick}>Filter</Tag>);
    });

    const tag = container.querySelector('.zui-tag') as HTMLSpanElement;
    expect(tag.hasAttribute('data-interactive')).toBe(true);
    expect(tag.getAttribute('role')).toBe('button');
    expect(tag.getAttribute('tabindex')).toBe('0');

    act(() => {
      tag.click();
    });
    expect(onClick).toHaveBeenCalledTimes(1);

    act(() => {
      tag.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
    });
    expect(onClick).toHaveBeenCalledTimes(2);

    act(() => {
      tag.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true }));
    });
    expect(onClick).toHaveBeenCalledTimes(3);
  });

  it('supports selected state with automatic M3 check icon', () => {
    act(() => {
      root.render(<Tag selected>Selected</Tag>);
    });

    const tag = container.querySelector('.zui-tag') as HTMLSpanElement;
    expect(tag.getAttribute('aria-pressed')).toBe('true');
    expect(tag.hasAttribute('data-selected')).toBe(true);
    expect(tag.hasAttribute('data-has-leading')).toBe(true);
    expect(tag.querySelector('.zui-tag__leading svg')).not.toBeNull();

    act(() => {
      root.render(
        <Tag selected showSelectedIcon={false}>
          No Icon
        </Tag>,
      );
    });

    expect(tag.hasAttribute('data-has-leading')).toBe(false);
    expect(tag.querySelector('.zui-tag__leading')).toBeNull();
  });

  it('supports closable button without bubbling to tag onClick and supports Delete/Backspace', () => {
    const onClick = vi.fn();
    const onClose = vi.fn();

    act(() => {
      root.render(
        <Tag onClick={onClick} closable onClose={onClose} closeLabel="删除标签">
          Removable
        </Tag>,
      );
    });

    const tag = container.querySelector('.zui-tag') as HTMLSpanElement;
    const closeBtn = container.querySelector('.zui-tag__close') as HTMLButtonElement;
    expect(closeBtn).not.toBeNull();
    expect(closeBtn.getAttribute('aria-label')).toBe('删除标签');
    expect(tag.hasAttribute('data-has-trailing')).toBe(true);

    act(() => {
      closeBtn.click();
    });
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onClick).not.toHaveBeenCalled();

    act(() => {
      tag.dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace', bubbles: true, cancelable: true }));
    });
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it('blocks interactions when disabled', () => {
    const onClick = vi.fn();
    const onClose = vi.fn();

    act(() => {
      root.render(
        <Tag disabled onClick={onClick} closable onClose={onClose}>
          Disabled
        </Tag>,
      );
    });

    const tag = container.querySelector('.zui-tag') as HTMLSpanElement;
    const closeBtn = container.querySelector('.zui-tag__close') as HTMLButtonElement;

    expect(tag.hasAttribute('data-disabled')).toBe(true);
    expect(tag.getAttribute('aria-disabled')).toBe('true');
    expect(tag.getAttribute('tabindex')).toBe('-1');
    expect(closeBtn.disabled).toBe(true);

    act(() => {
      tag.click();
      closeBtn.click();
      tag.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
      tag.dispatchEvent(new KeyboardEvent('keydown', { key: 'Delete', bubbles: true, cancelable: true }));
    });

    expect(onClick).not.toHaveBeenCalled();
    expect(onClose).not.toHaveBeenCalled();
  });

  it('renders custom leadingIcon and trailingIcon slots', () => {
    act(() => {
      root.render(
        <Tag
          leadingIcon={<span data-testid="lead">L</span>}
          trailingIcon={<span data-testid="trail">T</span>}
        >
          With Icons
        </Tag>,
      );
    });

    const tag = container.querySelector('.zui-tag') as HTMLSpanElement;
    expect(tag.hasAttribute('data-has-leading')).toBe(true);
    expect(tag.hasAttribute('data-has-trailing')).toBe(true);
    expect(tag.querySelector('[data-testid="lead"]')?.textContent).toBe('L');
    expect(tag.querySelector('[data-testid="trail"]')?.textContent).toBe('T');
  });
});

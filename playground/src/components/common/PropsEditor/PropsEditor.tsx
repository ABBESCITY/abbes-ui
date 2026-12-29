import { Button } from '@zidian-ui/react';

import './PropsEditor.scss';

import type { ReactNode } from 'react';

export type SelectOption<V extends string = string> = V | { label: string; value: V };

interface BasePropSchema<K extends string> {
  name: K;
  label?: string;
  typeLabel?: string;
  description?: string;
}

export interface SelectPropSchema<K extends string, V extends string = string>
  extends BasePropSchema<K> {
  control: 'select';
  options: readonly SelectOption<V>[];
}

export interface BooleanPropSchema<K extends string> extends BasePropSchema<K> {
  control: 'boolean';
}

export interface TextPropSchema<K extends string> extends BasePropSchema<K> {
  control: 'text';
  placeholder?: string;
}

export interface NumberPropSchema<K extends string> extends BasePropSchema<K> {
  control: 'number';
  min?: number;
  max?: number;
  step?: number;
}

export type PropFieldSchema<T extends Record<string, unknown>> = {
  [K in keyof T & string]: T[K] extends boolean
    ? BooleanPropSchema<K>
    : T[K] extends number
      ? NumberPropSchema<K>
      : T[K] extends string
        ? SelectPropSchema<K, T[K]> | TextPropSchema<K>
        : never;
}[keyof T & string];

export interface PropsEditorProps<T extends Record<string, unknown>> {
  title?: string;
  eyebrow?: string;
  componentName?: string;
  schema: readonly PropFieldSchema<T>[];
  values: T;
  defaultValues?: T;
  onChange: <K extends keyof T & string>(key: K, value: T[K]) => void;
  onReset?: () => void;
  renderPreview: (values: T) => ReactNode;
  previewMeta?: ReactNode;
}

function normalizeOption(option: SelectOption): { label: string; value: string } {
  if (typeof option === 'string') {
    return { label: option, value: option };
  }
  return option;
}

function formatJsxPreview<T extends Record<string, unknown>>(
  componentName: string,
  values: T,
): string {
  const { children, ...rest } = values;
  const propsParts = Object.entries(rest)
    .filter(([, value]) => value !== undefined && value !== false && value !== '')
    .map(([key, value]) => {
      if (value === true) {
        return key;
      }
      if (typeof value === 'number') {
        return `${key}={${value}}`;
      }
      return `${key}="${String(value)}"`;
    });

  const propsStr = propsParts.length > 0 ? ` ${propsParts.join(' ')}` : '';
  const childText = typeof children === 'string' && children.length > 0 ? children : undefined;

  if (childText !== undefined) {
    return `<${componentName}${propsStr}>${childText}</${componentName}>`;
  }
  return `<${componentName}${propsStr} />`;
}

export function PropsEditor<T extends Record<string, unknown>>({
  title = 'Props Editor',
  eyebrow = 'Controls',
  componentName,
  schema,
  values,
  defaultValues,
  onChange,
  onReset,
  renderPreview,
  previewMeta,
}: PropsEditorProps<T>) {
  const isDirty =
    defaultValues !== undefined &&
    schema.some((field) => values[field.name] !== defaultValues[field.name]);

  const handleReset = () => {
    if (onReset) {
      onReset();
      return;
    }
    if (!defaultValues) {
      return;
    }
    for (const field of schema) {
      onChange(field.name, defaultValues[field.name]);
    }
  };

  return (
    <section className="props-editor" aria-label={title}>
      <div className="props-editor-heading">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h3>{title}</h3>
        </div>
        {(onReset || defaultValues) && (
          <Button variant="text" color="secondary" disabled={!isDirty && !onReset} onClick={handleReset}>
            Reset
          </Button>
        )}
      </div>

      <div className="props-editor-card">
        <div className="props-editor-stage">
          <div className="props-editor-preview">{renderPreview(values)}</div>
          {previewMeta && <div className="props-editor-meta">{previewMeta}</div>}
          {componentName && (
            <pre className="props-editor-code">
              <code>{formatJsxPreview(componentName, values)}</code>
            </pre>
          )}
        </div>

        <div className="props-editor-table-wrap">
          <table className="props-editor-table">
            <thead>
              <tr>
                <th>Prop</th>
                <th>Type</th>
                <th>Control</th>
              </tr>
            </thead>
            <tbody>
              {schema.map((field) => {
                const value = values[field.name];
                const inputId = `prop-editor-${field.name}`;

                return (
                  <tr key={field.name}>
                    <td className="prop-name-cell">
                      <label htmlFor={inputId} className="prop-name">
                        {field.label ?? field.name}
                      </label>
                      {field.description && (
                        <p className="prop-description">{field.description}</p>
                      )}
                    </td>
                    <td className="prop-type-cell">
                      <code className="prop-type-badge">
                        {field.typeLabel ?? field.control}
                      </code>
                    </td>
                    <td className="prop-control-cell">
                      {field.control === 'select' && (
                        <select
                          id={inputId}
                          className="prop-input"
                          value={String(value)}
                          onChange={(e) => onChange(field.name, e.target.value as T[typeof field.name])}
                        >
                          {field.options.map((opt) => {
                            const normalized = normalizeOption(opt);
                            return (
                              <option key={normalized.value} value={normalized.value}>
                                {normalized.label}
                              </option>
                            );
                          })}
                        </select>
                      )}

                      {field.control === 'boolean' && (
                        <label className="prop-switch">
                          <input
                            id={inputId}
                            type="checkbox"
                            checked={Boolean(value)}
                            onChange={(e) =>
                              onChange(field.name, e.target.checked as T[typeof field.name])
                            }
                          />
                          <span>{value ? 'true' : 'false'}</span>
                        </label>
                      )}

                      {field.control === 'text' && (
                        <input
                          id={inputId}
                          type="text"
                          className="prop-input"
                          value={String(value)}
                          placeholder={field.placeholder}
                          onChange={(e) => onChange(field.name, e.target.value as T[typeof field.name])}
                        />
                      )}

                      {field.control === 'number' && (
                        <input
                          id={inputId}
                          type="number"
                          className="prop-input"
                          value={Number(value)}
                          min={field.min}
                          max={field.max}
                          step={field.step}
                          onChange={(e) => {
                            const parsed = Number(e.target.value);
                            if (!Number.isNaN(parsed)) {
                              onChange(field.name, parsed as T[typeof field.name]);
                            }
                          }}
                        />
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

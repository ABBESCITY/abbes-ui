import { useState } from 'react';

import { Button, Select } from '@zidian-ui/react';
import { PropsEditor } from '@/components/common/PropsEditor';
import { PreviewLayout } from '@/components/layouts/page/PreviewLayout';

import './PreviewPage.scss';

import type { SelectColor, SelectItemOption, SelectSize, SelectVariant } from '@zidian-ui/react';
import type { PropFieldSchema } from '@/components/common/PropsEditor';

const variants: SelectVariant[] = ['outlined', 'filled'];
const colors: SelectColor[] = [
  'primary',
  'secondary',
  'tertiary',
  'error',
  'success',
  'warning',
  'info',
];
const sizes: SelectSize[] = ['sm', 'md', 'lg'];

const frameworkOptions: SelectItemOption[] = [
  { label: 'React', value: 'react' },
  { label: 'Vue', value: 'vue' },
  { label: 'Svelte', value: 'svelte' },
  { label: 'Angular (Disabled)', value: 'angular', disabled: true },
];

const groupedOptions: SelectItemOption[] = [
  {
    label: 'Design Systems',
    options: [
      { label: 'Material Design 3', value: 'm3' },
      { label: 'Human Interface', value: 'hig' },
      { label: 'Fluent UI', value: 'fluent' },
    ],
  },
  {
    label: 'Primitives',
    options: [
      { label: 'Base UI', value: 'base-ui' },
      { label: 'Radix UI', value: 'radix' },
    ],
  },
];

type SelectEditorValues = {
  variant: SelectVariant;
  color: SelectColor;
  size: SelectSize;
  placeholder: string;
  invalid: boolean;
  disabled: boolean;
  readOnly: boolean;
  fullWidth: boolean;
};

const defaultSelectValues: SelectEditorValues = {
  variant: 'outlined',
  color: 'primary',
  size: 'md',
  placeholder: 'Choose a framework...',
  invalid: false,
  disabled: false,
  readOnly: false,
  fullWidth: false,
};

const selectPropsSchema: readonly PropFieldSchema<SelectEditorValues>[] = [
  {
    name: 'variant',
    control: 'select',
    options: variants,
    typeLabel: variants.map((v) => `'${v}'`).join(' | '),
    description: 'M3 Select 视觉变体',
  },
  {
    name: 'color',
    control: 'select',
    options: colors,
    typeLabel: colors.map((c) => `'${c}'`).join(' | '),
    description: '聚焦与选中项语义强调色',
  },
  {
    name: 'size',
    control: 'select',
    options: sizes,
    typeLabel: sizes.map((s) => `'${s}'`).join(' | '),
    description: '选择器尺寸',
  },
  {
    name: 'placeholder',
    control: 'text',
    typeLabel: 'ReactNode',
    placeholder: 'Placeholder text',
    description: '未选中时的占位文案',
  },
  {
    name: 'invalid',
    control: 'boolean',
    typeLabel: 'boolean',
    description: '校验错误态',
  },
  {
    name: 'disabled',
    control: 'boolean',
    typeLabel: 'boolean',
    description: '禁用状态',
  },
  {
    name: 'readOnly',
    control: 'boolean',
    typeLabel: 'boolean',
    description: '只读状态',
  },
  {
    name: 'fullWidth',
    control: 'boolean',
    typeLabel: 'boolean',
    description: '占满容器宽度',
  },
];

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM11 19.93C7.05 19.44 4 16.08 4 12C4 11.38 4.08 10.79 4.21 10.21L9 15V16C9 17.1 9.9 18 11 18V19.93ZM17.9 17.39C17.64 16.58 16.9 16 16 16H15V13C15 12.45 14.55 12 14 12H8V10H10C10.55 10 11 9.55 11 9V7H13C14.1 7 15 6.1 15 5V4.59C17.93 5.78 20 8.65 20 12C20 14.08 19.2 15.97 17.9 17.39Z"
        fill="currentColor"
      />
    </svg>
  );
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

interface SelectPreviewPageProps {
  mode: 'dark' | 'light';
  onToggleMode: () => void;
}

export default function SelectPreviewPage({ mode, onToggleMode }: SelectPreviewPageProps) {
  const [editorValues, setEditorValues] = useState<SelectEditorValues>(defaultSelectValues);
  const [previewValue, setPreviewValue] = useState<string | null>('react');

  const handlePropChange = <K extends keyof SelectEditorValues>(
    key: K,
    value: SelectEditorValues[K],
  ) => {
    setEditorValues((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setEditorValues(defaultSelectValues);
    setPreviewValue('react');
  };

  return (
    <>
      <PreviewLayout
        title="Select"
        action={
          <Button variant="outlined" color="secondary" onClick={onToggleMode}>
            Theme: {capitalize(mode)}
          </Button>
        }
      >
        <div className="preview-row">
          <span className="preview-label">Variants</span>
          <div className="input-grid">
            {variants.map((variant) => (
              <Select
                key={variant}
                variant={variant}
                fullWidth
                options={frameworkOptions}
                defaultValue="react"
                placeholder={`${capitalize(variant)} select`}
              />
            ))}
          </div>
        </div>

        <div className="preview-row">
          <span className="preview-label">Colors</span>
          <div className="input-grid">
            {colors.map((color) => (
              <Select
                key={color}
                color={color}
                fullWidth
                options={frameworkOptions}
                defaultValue="react"
                placeholder={`${capitalize(color)} select`}
              />
            ))}
          </div>
        </div>

        <div className="preview-row">
          <span className="preview-label">Sizes</span>
          <div className="input-grid">
            {sizes.map((size) => (
              <Select
                key={size}
                size={size}
                fullWidth
                options={frameworkOptions}
                placeholder={`Size ${size.toUpperCase()}`}
              />
            ))}
          </div>
        </div>

        <div className="preview-row">
          <span className="preview-label">Grouped & Icon</span>
          <div className="input-grid">
            <Select
              fullWidth
              leadingIcon={<GlobeIcon />}
              options={groupedOptions}
              defaultValue="m3"
              placeholder="Design system"
            />
            <Select
              variant="filled"
              fullWidth
              leadingIcon={<GlobeIcon />}
              options={groupedOptions}
              placeholder="Choose an option"
            />
          </div>
        </div>

        <div className="preview-row">
          <span className="preview-label">States</span>
          <div className="input-grid">
            <Select fullWidth invalid options={frameworkOptions} defaultValue="react" />
            <Select
              variant="filled"
              fullWidth
              invalid
              options={frameworkOptions}
              defaultValue="vue"
            />
            <Select fullWidth disabled options={frameworkOptions} defaultValue="react" />
            <Select
              variant="filled"
              fullWidth
              disabled
              options={frameworkOptions}
              defaultValue="svelte"
            />
            <Select fullWidth readOnly options={frameworkOptions} defaultValue="react" />
          </div>
        </div>
      </PreviewLayout>

      <PropsEditor
        title="Select Props"
        componentName="Select"
        schema={selectPropsSchema}
        values={editorValues}
        defaultValues={defaultSelectValues}
        onChange={handlePropChange}
        onReset={handleReset}
        previewMeta={<span>Value: {previewValue ?? 'null'}</span>}
        renderPreview={(props) => (
          <Select
            options={frameworkOptions}
            variant={props.variant}
            color={props.color}
            size={props.size}
            placeholder={props.placeholder}
            invalid={props.invalid}
            disabled={props.disabled}
            readOnly={props.readOnly}
            fullWidth={props.fullWidth}
            value={previewValue}
            onValueChange={setPreviewValue}
          />
        )}
      />
    </>
  );
}

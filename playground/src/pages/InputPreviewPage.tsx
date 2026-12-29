import { useState } from 'react';

import { Button, Input } from '@zidian-ui/react';
import { PropsEditor } from '@/components/common/PropsEditor';
import { PreviewLayout } from '@/components/layouts/page/PreviewLayout';

import './PreviewPage.scss';

import type { InputColor, InputSize, InputVariant } from '@zidian-ui/react';
import type { PropFieldSchema } from '@/components/common/PropsEditor';

const variants: InputVariant[] = ['outlined', 'filled'];
const colors: InputColor[] = [
  'primary',
  'secondary',
  'tertiary',
  'error',
  'success',
  'warning',
  'info',
];
const sizes: InputSize[] = ['sm', 'md', 'lg'];

type InputEditorValues = {
  variant: InputVariant;
  color: InputColor;
  size: InputSize;
  placeholder: string;
  invalid: boolean;
  disabled: boolean;
  readOnly: boolean;
  fullWidth: boolean;
};

const defaultInputValues: InputEditorValues = {
  variant: 'outlined',
  color: 'primary',
  size: 'md',
  placeholder: 'Enter text...',
  invalid: false,
  disabled: false,
  readOnly: false,
  fullWidth: false,
};

const inputPropsSchema: readonly PropFieldSchema<InputEditorValues>[] = [
  {
    name: 'variant',
    control: 'select',
    options: variants,
    typeLabel: variants.map((v) => `'${v}'`).join(' | '),
    description: 'M3 Text Field 视觉变体',
  },
  {
    name: 'color',
    control: 'select',
    options: colors,
    typeLabel: colors.map((c) => `'${c}'`).join(' | '),
    description: '聚焦态语义强调色',
  },
  {
    name: 'size',
    control: 'select',
    options: sizes,
    typeLabel: sizes.map((s) => `'${s}'`).join(' | '),
    description: '输入框高度尺寸',
  },
  {
    name: 'placeholder',
    control: 'text',
    typeLabel: 'string',
    placeholder: 'Placeholder text',
    description: '占位提示文案',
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

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M15.5 14H14.71L14.43 13.73C15.41 12.59 16 11.11 16 9.5C16 5.91 13.09 3 9.5 3C5.91 3 3 5.91 3 9.5C3 13.09 5.91 16 9.5 16C11.11 16 12.59 15.41 13.73 14.43L14 14.71V15.5L19 20.49L20.49 19L15.5 14ZM9.5 14C7.01 14 5 11.99 5 9.5C5 7.01 7.01 5 9.5 5C11.99 5 14 7.01 14 9.5C14 11.99 11.99 14 9.5 14Z"
        fill="currentColor"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20 4H4C2.9 4 2.01 4.9 2.01 6L2 18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4ZM20 8L12 13L4 8V6L12 11L20 6V8Z"
        fill="currentColor"
      />
    </svg>
  );
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

interface InputPreviewPageProps {
  mode: 'dark' | 'light';
  onToggleMode: () => void;
}

export default function InputPreviewPage({ mode, onToggleMode }: InputPreviewPageProps) {
  const [editorValues, setEditorValues] = useState<InputEditorValues>(defaultInputValues);
  const [previewValue, setPreviewValue] = useState('');

  const handlePropChange = <K extends keyof InputEditorValues>(
    key: K,
    value: InputEditorValues[K],
  ) => {
    setEditorValues((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setEditorValues(defaultInputValues);
    setPreviewValue('');
  };

  return (
    <>
      <PreviewLayout
        title="Input"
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
              <Input
                key={variant}
                variant={variant}
                fullWidth
                placeholder={`${capitalize(variant)} input`}
              />
            ))}
          </div>
        </div>

        <div className="preview-row">
          <span className="preview-label">Colors</span>
          <div className="input-grid">
            {colors.map((color) => (
              <Input
                key={color}
                color={color}
                fullWidth
                placeholder={`${capitalize(color)} focus`}
              />
            ))}
          </div>
        </div>

        <div className="preview-row">
          <span className="preview-label">Sizes</span>
          <div className="input-grid">
            {sizes.map((size) => (
              <Input
                key={size}
                size={size}
                fullWidth
                placeholder={`Size ${size.toUpperCase()}`}
              />
            ))}
          </div>
        </div>

        <div className="preview-row">
          <span className="preview-label">With Icons</span>
          <div className="input-grid">
            <Input
              fullWidth
              leadingIcon={<SearchIcon />}
              placeholder="Search components..."
            />
            <Input
              variant="filled"
              fullWidth
              leadingIcon={<MailIcon />}
              placeholder="Email address"
            />
          </div>
        </div>

        <div className="preview-row">
          <span className="preview-label">States</span>
          <div className="input-grid">
            <Input fullWidth invalid defaultValue="Invalid value" />
            <Input variant="filled" fullWidth invalid defaultValue="Invalid filled" />
            <Input fullWidth disabled defaultValue="Disabled outlined" />
            <Input variant="filled" fullWidth disabled defaultValue="Disabled filled" />
            <Input fullWidth readOnly defaultValue="Read-only value" />
          </div>
        </div>
      </PreviewLayout>

      <PropsEditor
        title="Input Props"
        componentName="Input"
        schema={inputPropsSchema}
        values={editorValues}
        defaultValues={defaultInputValues}
        onChange={handlePropChange}
        onReset={handleReset}
        previewMeta={<span>Length: {previewValue.length}</span>}
        renderPreview={(props) => (
          <Input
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

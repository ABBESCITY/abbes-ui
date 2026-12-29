import { useState } from 'react';

import { Button } from '@zidian-ui/react';
import { PropsEditor } from '@/components/common/PropsEditor';
import { PreviewLayout } from '@/components/layouts/page/PreviewLayout';

import './PreviewPage.scss';

import type { ButtonColor, ButtonVariant } from '@zidian-ui/react';
import type { PropFieldSchema } from '@/components/common/PropsEditor';

const variants: ButtonVariant[] = ['filled', 'tonal', 'outlined', 'text', 'elevated'];
const colors: ButtonColor[] = [
  'primary',
  'secondary',
  'tertiary',
  'error',
  'success',
  'warning',
  'info',
];

type ButtonEditorValues = {
  variant: ButtonVariant;
  color: ButtonColor;
  disabled: boolean;
  children: string;
};

const defaultButtonValues: ButtonEditorValues = {
  variant: 'filled',
  color: 'primary',
  disabled: false,
  children: 'Button',
};

const buttonPropsSchema: readonly PropFieldSchema<ButtonEditorValues>[] = [
  {
    name: 'variant',
    control: 'select',
    options: variants,
    typeLabel: variants.map((v) => `'${v}'`).join(' | '),
    description: '按钮视觉变体',
  },
  {
    name: 'color',
    control: 'select',
    options: colors,
    typeLabel: colors.map((c) => `'${c}'`).join(' | '),
    description: '按钮语义色角色',
  },
  {
    name: 'disabled',
    control: 'boolean',
    typeLabel: 'boolean',
    description: '不可交互状态',
  },
  {
    name: 'children',
    control: 'text',
    typeLabel: 'ReactNode',
    placeholder: 'Button label',
    description: '按钮文案内容',
  },
];

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

interface PreviewPageProps {
  mode: 'dark' | 'light';
  onToggleMode: () => void;
}

export default function PreviewPage({ mode, onToggleMode }: PreviewPageProps) {
  const [editorValues, setEditorValues] = useState<ButtonEditorValues>(defaultButtonValues);
  const [clickCount, setClickCount] = useState(0);

  const handlePropChange = <K extends keyof ButtonEditorValues>(
    key: K,
    value: ButtonEditorValues[K],
  ) => {
    setEditorValues((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setEditorValues(defaultButtonValues);
    setClickCount(0);
  };

  return (
    <>
      <PreviewLayout
        title="Button"
        action={
          <Button variant="outlined" color="secondary" onClick={onToggleMode}>
            Theme: {capitalize(mode)}
          </Button>
        }
      >
        <div className="preview-row">
          <span className="preview-label">Variants</span>
          <div className="button-grid">
            {variants.map((variant) => (
              <Button key={variant} variant={variant} style={{ minWidth: '96px' }}>
                {capitalize(variant)}
              </Button>
            ))}
          </div>
        </div>

        <div className="preview-row">
          <span className="preview-label">Colors</span>
          <div className="button-grid">
            {colors.map((color) => (
              <Button key={color} color={color} style={{ minWidth: '96px' }}>
                {capitalize(color)}
              </Button>
            ))}
          </div>
        </div>

        <div className="preview-row">
          <span className="preview-label">Disabled</span>
          <div className="button-grid">
            {variants.map((variant) => (
              <Button key={variant} variant={variant} disabled style={{ minWidth: '96px' }}>
                {capitalize(variant)}
              </Button>
            ))}
          </div>
        </div>
      </PreviewLayout>

      <PropsEditor
        title="Button Props"
        componentName="Button"
        schema={buttonPropsSchema}
        values={editorValues}
        defaultValues={defaultButtonValues}
        onChange={handlePropChange}
        onReset={handleReset}
        previewMeta={<span>Clicks: {clickCount}</span>}
        renderPreview={(props) => (
          <Button
            variant={props.variant}
            color={props.color}
            disabled={props.disabled}
            onClick={() => setClickCount((count) => count + 1)}
          >
            {props.children || 'Button'}
          </Button>
        )}
      />
    </>
  );
}

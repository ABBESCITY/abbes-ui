import { useState } from 'react';

import { Button, Checkbox } from '@zidian-ui/react';
import { PropsEditor } from '@/components/common/PropsEditor';
import { PreviewLayout } from '@/components/layouts/page/PreviewLayout';

import './PreviewPage.scss';

import type { CheckboxColor, CheckboxSize } from '@zidian-ui/react';
import type { PropFieldSchema } from '@/components/common/PropsEditor';

const colors: CheckboxColor[] = [
  'primary',
  'secondary',
  'tertiary',
  'error',
  'success',
  'warning',
  'info',
];
const sizes: CheckboxSize[] = ['sm', 'md', 'lg'];

type CheckboxEditorValues = {
  color: CheckboxColor;
  size: CheckboxSize;
  checked: boolean;
  indeterminate: boolean;
  invalid: boolean;
  disabled: boolean;
  readOnly: boolean;
};

const defaultCheckboxValues: CheckboxEditorValues = {
  color: 'primary',
  size: 'md',
  checked: true,
  indeterminate: false,
  invalid: false,
  disabled: false,
  readOnly: false,
};

const checkboxPropsSchema: readonly PropFieldSchema<CheckboxEditorValues>[] = [
  {
    name: 'color',
    control: 'select',
    options: colors,
    typeLabel: colors.map((c) => `'${c}'`).join(' | '),
    description: '复选框语义色角色',
  },
  {
    name: 'size',
    control: 'select',
    options: sizes,
    typeLabel: sizes.map((s) => `'${s}'`).join(' | '),
    description: '复选框尺寸（md 为 M3 标准 18dp）',
  },
  {
    name: 'checked',
    control: 'boolean',
    typeLabel: 'boolean',
    description: '选中状态',
  },
  {
    name: 'indeterminate',
    control: 'boolean',
    typeLabel: 'boolean',
    description: '半选状态',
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
    description: '不可交互状态',
  },
  {
    name: 'readOnly',
    control: 'boolean',
    typeLabel: 'boolean',
    description: '只读状态',
  },
];

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

interface CheckboxPreviewPageProps {
  mode: 'dark' | 'light';
  onToggleMode: () => void;
}

export default function CheckboxPreviewPage({ mode, onToggleMode }: CheckboxPreviewPageProps) {
  const [editorValues, setEditorValues] = useState<CheckboxEditorValues>(defaultCheckboxValues);
  const [changeCount, setChangeCount] = useState(0);

  const handlePropChange = <K extends keyof CheckboxEditorValues>(
    key: K,
    value: CheckboxEditorValues[K],
  ) => {
    setEditorValues((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setEditorValues(defaultCheckboxValues);
    setChangeCount(0);
  };

  return (
    <>
      <PreviewLayout
        title="Checkbox"
        action={
          <Button variant="outlined" color="secondary" onClick={onToggleMode}>
            Theme: {capitalize(mode)}
          </Button>
        }
      >
        <div className="preview-row">
          <span className="preview-label">Basic</span>
          <div className="switch-group">
            <label className="switch-item">
              <Checkbox aria-label="Unchecked" />
              <span>Unchecked</span>
            </label>
            <label className="switch-item">
              <Checkbox aria-label="Checked" defaultChecked />
              <span>Checked</span>
            </label>
            <label className="switch-item">
              <Checkbox aria-label="Indeterminate" indeterminate />
              <span>Indeterminate</span>
            </label>
          </div>
        </div>

        <div className="preview-row">
          <span className="preview-label">Colors</span>
          <div className="switch-group">
            {colors.map((color) => (
              <label key={color} className="switch-item">
                <Checkbox aria-label={capitalize(color)} color={color} defaultChecked />
                <span>{capitalize(color)}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="preview-row">
          <span className="preview-label">Sizes</span>
          <div className="switch-group">
            {sizes.map((size) => (
              <label key={size} className="switch-item">
                <Checkbox aria-label={`Size ${size.toUpperCase()}`} size={size} defaultChecked />
                <span>{size.toUpperCase()}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="preview-row">
          <span className="preview-label">States</span>
          <div className="switch-group">
            <label className="switch-item">
              <Checkbox aria-label="Invalid unchecked" invalid />
              <span>Invalid</span>
            </label>
            <label className="switch-item">
              <Checkbox aria-label="Invalid checked" invalid defaultChecked />
              <span>Invalid Checked</span>
            </label>
            <label className="switch-item">
              <Checkbox aria-label="Disabled unchecked" disabled />
              <span>Disabled</span>
            </label>
            <label className="switch-item">
              <Checkbox aria-label="Disabled checked" disabled defaultChecked />
              <span>Disabled Checked</span>
            </label>
            <label className="switch-item">
              <Checkbox aria-label="Disabled indeterminate" disabled indeterminate />
              <span>Disabled Mixed</span>
            </label>
          </div>
        </div>
      </PreviewLayout>

      <PropsEditor
        title="Checkbox Props"
        componentName="Checkbox"
        schema={checkboxPropsSchema}
        values={editorValues}
        defaultValues={defaultCheckboxValues}
        onChange={handlePropChange}
        onReset={handleReset}
        previewMeta={
          <span>
            Checked: {String(editorValues.checked)} · Changes: {changeCount}
          </span>
        }
        renderPreview={(props) => (
          <Checkbox
            aria-label="Interactive checkbox preview"
            color={props.color}
            size={props.size}
            checked={props.checked}
            indeterminate={props.indeterminate}
            invalid={props.invalid}
            disabled={props.disabled}
            readOnly={props.readOnly}
            onCheckedChange={(nextChecked) => {
              handlePropChange('checked', nextChecked);
              if (props.indeterminate) {
                handlePropChange('indeterminate', false);
              }
              setChangeCount((count) => count + 1);
            }}
          />
        )}
      />
    </>
  );
}

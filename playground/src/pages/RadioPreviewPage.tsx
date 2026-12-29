import { useState } from 'react';

import { Button, Radio, RadioGroup } from '@zidian-ui/react';
import { PropsEditor } from '@/components/common/PropsEditor';
import { PreviewLayout } from '@/components/layouts/page/PreviewLayout';

import './PreviewPage.scss';

import type { RadioColor, RadioGroupOrientation, RadioSize } from '@zidian-ui/react';
import type { PropFieldSchema } from '@/components/common/PropsEditor';

const colors: RadioColor[] = [
  'primary',
  'secondary',
  'tertiary',
  'error',
  'success',
  'warning',
  'info',
];
const sizes: RadioSize[] = ['sm', 'md', 'lg'];
const orientations: RadioGroupOrientation[] = ['horizontal', 'vertical'];

type RadioEditorValues = {
  color: RadioColor;
  size: RadioSize;
  orientation: RadioGroupOrientation;
  invalid: boolean;
  disabled: boolean;
  readOnly: boolean;
};

const defaultRadioValues: RadioEditorValues = {
  color: 'primary',
  size: 'md',
  orientation: 'horizontal',
  invalid: false,
  disabled: false,
  readOnly: false,
};

const radioPropsSchema: readonly PropFieldSchema<RadioEditorValues>[] = [
  {
    name: 'color',
    control: 'select',
    options: colors,
    typeLabel: colors.map((c) => `'${c}'`).join(' | '),
    description: '单选框语义色角色',
  },
  {
    name: 'size',
    control: 'select',
    options: sizes,
    typeLabel: sizes.map((s) => `'${s}'`).join(' | '),
    description: '单选框尺寸（md 为 M3 标准 20dp）',
  },
  {
    name: 'orientation',
    control: 'select',
    options: orientations,
    typeLabel: orientations.map((o) => `'${o}'`).join(' | '),
    description: '单选组排列方向',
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
];

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

interface RadioPreviewPageProps {
  mode: 'dark' | 'light';
  onToggleMode: () => void;
}

export default function RadioPreviewPage({ mode, onToggleMode }: RadioPreviewPageProps) {
  const [editorValues, setEditorValues] = useState<RadioEditorValues>(defaultRadioValues);
  const [selectedPlan, setSelectedPlan] = useState('pro');

  const handlePropChange = <K extends keyof RadioEditorValues>(
    key: K,
    value: RadioEditorValues[K],
  ) => {
    setEditorValues((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setEditorValues(defaultRadioValues);
    setSelectedPlan('pro');
  };

  return (
    <>
      <PreviewLayout
        title="Radio"
        action={
          <Button variant="outlined" color="secondary" onClick={onToggleMode}>
            Theme: {capitalize(mode)}
          </Button>
        }
      >
        <div className="preview-row">
          <span className="preview-label">Basic</span>
          <RadioGroup aria-label="Basic radio" defaultValue="m3" orientation="horizontal">
            <label className="switch-item">
              <Radio value="m3" />
              <span>Material 3</span>
            </label>
            <label className="switch-item">
              <Radio value="m2" />
              <span>Material 2</span>
            </label>
            <label className="switch-item">
              <Radio value="custom" />
              <span>Custom</span>
            </label>
          </RadioGroup>
        </div>

        <div className="preview-row">
          <span className="preview-label">Colors</span>
          <div className="switch-group">
            {colors.map((color) => (
              <RadioGroup key={color} aria-label={capitalize(color)} defaultValue="on" color={color}>
                <label className="switch-item">
                  <Radio value="on" />
                  <span>{capitalize(color)}</span>
                </label>
              </RadioGroup>
            ))}
          </div>
        </div>

        <div className="preview-row">
          <span className="preview-label">Sizes</span>
          <div className="switch-group">
            {sizes.map((size) => (
              <RadioGroup key={size} aria-label={`Size ${size}`} defaultValue="on" size={size}>
                <label className="switch-item">
                  <Radio value="on" />
                  <span>{size.toUpperCase()}</span>
                </label>
              </RadioGroup>
            ))}
          </div>
        </div>

        <div className="preview-row">
          <span className="preview-label">States</span>
          <div className="switch-group">
            <RadioGroup aria-label="Invalid radio" defaultValue="a" orientation="horizontal" invalid>
              <label className="switch-item">
                <Radio value="a" />
                <span>Invalid Selected</span>
              </label>
              <label className="switch-item">
                <Radio value="b" />
                <span>Invalid Unselected</span>
              </label>
            </RadioGroup>
            <RadioGroup aria-label="Disabled radio" defaultValue="a" orientation="horizontal" disabled>
              <label className="switch-item">
                <Radio value="a" />
                <span>Disabled On</span>
              </label>
              <label className="switch-item">
                <Radio value="b" />
                <span>Disabled Off</span>
              </label>
            </RadioGroup>
          </div>
        </div>
      </PreviewLayout>

      <PropsEditor
        title="RadioGroup Props"
        componentName="RadioGroup"
        schema={radioPropsSchema}
        values={editorValues}
        defaultValues={defaultRadioValues}
        onChange={handlePropChange}
        onReset={handleReset}
        previewMeta={<span>Value: {selectedPlan}</span>}
        renderPreview={(props) => (
          <RadioGroup
            aria-label="Interactive radio preview"
            color={props.color}
            size={props.size}
            orientation={props.orientation}
            invalid={props.invalid}
            disabled={props.disabled}
            readOnly={props.readOnly}
            value={selectedPlan}
            onValueChange={setSelectedPlan}
          >
            <label className="switch-item">
              <Radio value="free" />
              <span>Free</span>
            </label>
            <label className="switch-item">
              <Radio value="pro" />
              <span>Pro</span>
            </label>
            <label className="switch-item">
              <Radio value="enterprise" />
              <span>Enterprise</span>
            </label>
          </RadioGroup>
        )}
      />
    </>
  );
}

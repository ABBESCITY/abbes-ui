import { useState } from 'react';

import { Button, Switch } from '@zidian-ui/react';
import { PropsEditor } from '@/components/common/PropsEditor';
import { PreviewLayout } from '@/components/layouts/page/PreviewLayout';

import './PreviewPage.scss';

import type { SwitchColor, SwitchSize } from '@zidian-ui/react';
import type { PropFieldSchema } from '@/components/common/PropsEditor';

const colors: SwitchColor[] = [
  'primary',
  'secondary',
  'tertiary',
  'error',
  'success',
  'warning',
  'info',
];
const sizes: SwitchSize[] = ['sm', 'md', 'lg'];

type SwitchEditorValues = {
  color: SwitchColor;
  size: SwitchSize;
  checked: boolean;
  showIcons: boolean;
  disabled: boolean;
  readOnly: boolean;
};

const defaultSwitchValues: SwitchEditorValues = {
  color: 'primary',
  size: 'md',
  checked: true,
  showIcons: false,
  disabled: false,
  readOnly: false,
};

const switchPropsSchema: readonly PropFieldSchema<SwitchEditorValues>[] = [
  {
    name: 'color',
    control: 'select',
    options: colors,
    typeLabel: colors.map((c) => `'${c}'`).join(' | '),
    description: '开关语义色角色',
  },
  {
    name: 'size',
    control: 'select',
    options: sizes,
    typeLabel: sizes.map((s) => `'${s}'`).join(' | '),
    description: '开关尺寸（md 为 M3 标准 52x32 规格）',
  },
  {
    name: 'checked',
    control: 'boolean',
    typeLabel: 'boolean',
    description: '开关选中状态',
  },
  {
    name: 'showIcons',
    control: 'boolean',
    typeLabel: 'boolean',
    description: '滑块内展示 M3 状态图标',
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
    description: '只读状态（不可切换但可聚焦）',
  },
];

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

interface SwitchPreviewPageProps {
  mode: 'dark' | 'light';
  onToggleMode: () => void;
}

export default function SwitchPreviewPage({ mode, onToggleMode }: SwitchPreviewPageProps) {
  const [editorValues, setEditorValues] = useState<SwitchEditorValues>(defaultSwitchValues);
  const [changeCount, setChangeCount] = useState(0);

  const handlePropChange = <K extends keyof SwitchEditorValues>(
    key: K,
    value: SwitchEditorValues[K],
  ) => {
    setEditorValues((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setEditorValues(defaultSwitchValues);
    setChangeCount(0);
  };

  return (
    <>
      <PreviewLayout
        title="Switch"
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
              <Switch aria-label="Unchecked" />
              <span>Unchecked</span>
            </label>
            <label className="switch-item">
              <Switch aria-label="Checked" defaultChecked />
              <span>Checked</span>
            </label>
            <label className="switch-item">
              <Switch aria-label="With icons unchecked" showIcons />
              <span>Icons (Off)</span>
            </label>
            <label className="switch-item">
              <Switch aria-label="With icons checked" defaultChecked showIcons />
              <span>Icons (On)</span>
            </label>
          </div>
        </div>

        <div className="preview-row">
          <span className="preview-label">Colors</span>
          <div className="switch-group">
            {colors.map((color) => (
              <label key={color} className="switch-item">
                <Switch aria-label={capitalize(color)} color={color} defaultChecked />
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
                <Switch
                  aria-label={`Size ${size.toUpperCase()}`}
                  size={size}
                  defaultChecked
                  showIcons
                />
                <span>{size.toUpperCase()}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="preview-row">
          <span className="preview-label">Disabled</span>
          <div className="switch-group">
            <label className="switch-item">
              <Switch aria-label="Disabled unchecked" disabled />
              <span>Off</span>
            </label>
            <label className="switch-item">
              <Switch aria-label="Disabled checked" defaultChecked disabled />
              <span>On</span>
            </label>
            <label className="switch-item">
              <Switch aria-label="Disabled with icons" defaultChecked showIcons disabled />
              <span>Icons</span>
            </label>
            <label className="switch-item">
              <Switch aria-label="Read only" defaultChecked readOnly />
              <span>ReadOnly</span>
            </label>
          </div>
        </div>
      </PreviewLayout>

      <PropsEditor
        title="Switch Props"
        componentName="Switch"
        schema={switchPropsSchema}
        values={editorValues}
        defaultValues={defaultSwitchValues}
        onChange={handlePropChange}
        onReset={handleReset}
        previewMeta={
          <span>
            Checked: {String(editorValues.checked)} · Changes: {changeCount}
          </span>
        }
        renderPreview={(props) => (
          <Switch
            aria-label="Interactive switch preview"
            color={props.color}
            size={props.size}
            checked={props.checked}
            showIcons={props.showIcons}
            disabled={props.disabled}
            readOnly={props.readOnly}
            onCheckedChange={(nextChecked) => {
              handlePropChange('checked', nextChecked);
              setChangeCount((count) => count + 1);
            }}
          />
        )}
      />
    </>
  );
}

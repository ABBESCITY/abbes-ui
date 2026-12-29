import { useState } from 'react';

import { Button, Separator } from '@zidian-ui/react';
import { PropsEditor } from '@/components/common/PropsEditor';
import { PreviewLayout } from '@/components/layouts/page/PreviewLayout';

import './PreviewPage.scss';

import type { SeparatorColor, SeparatorVariant } from '@zidian-ui/react';
import type { PropFieldSchema } from '@/components/common/PropsEditor';

type SeparatorOrientation = 'horizontal' | 'vertical';

const orientations: SeparatorOrientation[] = ['horizontal', 'vertical'];
const variants: SeparatorVariant[] = ['full-width', 'inset', 'middle-inset'];
const colors: SeparatorColor[] = ['default', 'strong'];

type SeparatorEditorValues = {
  orientation: SeparatorOrientation;
  variant: SeparatorVariant;
  color: SeparatorColor;
  children: string;
};

const defaultSeparatorValues: SeparatorEditorValues = {
  orientation: 'horizontal',
  variant: 'full-width',
  color: 'default',
  children: '',
};

const separatorPropsSchema: readonly PropFieldSchema<SeparatorEditorValues>[] = [
  {
    name: 'orientation',
    control: 'select',
    options: orientations,
    typeLabel: orientations.map((o) => `'${o}'`).join(' | '),
    description: '分隔线方向',
  },
  {
    name: 'variant',
    control: 'select',
    options: variants,
    typeLabel: variants.map((v) => `'${v}'`).join(' | '),
    description: 'M3 Divider 缩进变体',
  },
  {
    name: 'color',
    control: 'select',
    options: colors,
    typeLabel: colors.map((c) => `'${c}'`).join(' | '),
    description: '分隔线对比度层级',
  },
  {
    name: 'children',
    control: 'text',
    typeLabel: 'ReactNode',
    placeholder: 'Optional label (horizontal)',
    description: '水平分隔线居中标签文案',
  },
];

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

interface SeparatorPreviewPageProps {
  mode: 'dark' | 'light';
  onToggleMode: () => void;
}

export default function SeparatorPreviewPage({ mode, onToggleMode }: SeparatorPreviewPageProps) {
  const [editorValues, setEditorValues] = useState<SeparatorEditorValues>(defaultSeparatorValues);

  const handlePropChange = <K extends keyof SeparatorEditorValues>(
    key: K,
    value: SeparatorEditorValues[K],
  ) => {
    setEditorValues((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setEditorValues(defaultSeparatorValues);
  };

  return (
    <>
      <PreviewLayout
        title="Separator"
        action={
          <Button variant="outlined" color="secondary" onClick={onToggleMode}>
            Theme: {capitalize(mode)}
          </Button>
        }
      >
        <div className="preview-row">
          <span className="preview-label">Variants</span>
          <div className="separator-stack">
            {variants.map((variant) => (
              <div key={variant} className="separator-demo-item">
                <span className="separator-demo-caption">{variant}</span>
                <Separator variant={variant} />
              </div>
            ))}
          </div>
        </div>

        <div className="preview-row">
          <span className="preview-label">Colors</span>
          <div className="separator-stack">
            {colors.map((color) => (
              <div key={color} className="separator-demo-item">
                <span className="separator-demo-caption">{capitalize(color)}</span>
                <Separator color={color} />
              </div>
            ))}
          </div>
        </div>

        <div className="preview-row">
          <span className="preview-label">With Label</span>
          <div className="separator-stack">
            <Separator>OR</Separator>
            <Separator color="strong">Section</Separator>
          </div>
        </div>

        <div className="preview-row">
          <span className="preview-label">Vertical</span>
          <div className="separator-vertical-row">
            <span>Overview</span>
            <Separator orientation="vertical" />
            <span>Specs</span>
            <Separator orientation="vertical" color="strong" />
            <span>Guidelines</span>
          </div>
        </div>
      </PreviewLayout>

      <PropsEditor
        title="Separator Props"
        componentName="Separator"
        schema={separatorPropsSchema}
        values={editorValues}
        defaultValues={defaultSeparatorValues}
        onChange={handlePropChange}
        onReset={handleReset}
        renderPreview={(props) =>
          props.orientation === 'vertical' ? (
            <div className="separator-vertical-row">
              <span>Left</span>
              <Separator
                orientation="vertical"
                variant={props.variant}
                color={props.color}
              />
              <span>Right</span>
            </div>
          ) : (
            <div style={{ width: '100%', maxWidth: '360px' }}>
              <Separator
                orientation="horizontal"
                variant={props.variant}
                color={props.color}
              >
                {props.children || undefined}
              </Separator>
            </div>
          )
        }
      />
    </>
  );
}

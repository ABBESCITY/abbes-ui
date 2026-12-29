import { useState } from 'react';

import { Button, Tag } from '@zidian-ui/react';
import { PropsEditor } from '@/components/common/PropsEditor';
import { PreviewLayout } from '@/components/layouts/page/PreviewLayout';

import './PreviewPage.scss';

import type { TagColor, TagSize, TagVariant } from '@zidian-ui/react';
import type { PropFieldSchema } from '@/components/common/PropsEditor';

const variants: TagVariant[] = ['tonal', 'outlined', 'filled', 'elevated'];
const colors: TagColor[] = [
  'neutral',
  'primary',
  'secondary',
  'tertiary',
  'error',
  'success',
  'warning',
  'info',
];
const sizes: TagSize[] = ['sm', 'md', 'lg'];
const initialClosableTags = ['Design', 'Frontend', 'Material 3', 'React'];

type TagEditorValues = {
  variant: TagVariant;
  color: TagColor;
  size: TagSize;
  selected: boolean;
  showSelectedIcon: boolean;
  closable: boolean;
  disabled: boolean;
  children: string;
};

const defaultTagValues: TagEditorValues = {
  variant: 'tonal',
  color: 'primary',
  size: 'md',
  selected: false,
  showSelectedIcon: true,
  closable: false,
  disabled: false,
  children: 'Material 3',
};

const tagPropsSchema: readonly PropFieldSchema<TagEditorValues>[] = [
  {
    name: 'variant',
    control: 'select',
    options: variants,
    typeLabel: variants.map((v) => `'${v}'`).join(' | '),
    description: '标签视觉变体（遵循 M3 Chip / Tag 规范）',
  },
  {
    name: 'color',
    control: 'select',
    options: colors,
    typeLabel: colors.map((c) => `'${c}'`).join(' | '),
    description: '标签语义色角色',
  },
  {
    name: 'size',
    control: 'select',
    options: sizes,
    typeLabel: sizes.map((s) => `'${s}'`).join(' | '),
    description: '标签尺寸',
  },
  {
    name: 'selected',
    control: 'boolean',
    typeLabel: 'boolean',
    description: '选中态（M3 Filter Chip）',
  },
  {
    name: 'showSelectedIcon',
    control: 'boolean',
    typeLabel: 'boolean',
    description: '选中态时是否显示前置勾选图标',
  },
  {
    name: 'closable',
    control: 'boolean',
    typeLabel: 'boolean',
    description: '显示关闭按钮（M3 Input Chip）',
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
    placeholder: 'Tag label',
    description: '标签文案内容',
  },
];

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

interface TagPreviewPageProps {
  mode: 'dark' | 'light';
  onToggleMode: () => void;
}

export default function TagPreviewPage({ mode, onToggleMode }: TagPreviewPageProps) {
  const [editorValues, setEditorValues] = useState<TagEditorValues>(defaultTagValues);
  const [selectedVariants, setSelectedVariants] = useState<Record<TagVariant, boolean>>({
    tonal: true,
    outlined: true,
    filled: false,
    elevated: false,
  });
  const [closableTags, setClosableTags] = useState<string[]>(initialClosableTags);
  const [clickCount, setClickCount] = useState(0);
  const [closeCount, setCloseCount] = useState(0);

  const handlePropChange = <K extends keyof TagEditorValues>(
    key: K,
    value: TagEditorValues[K],
  ) => {
    setEditorValues((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setEditorValues(defaultTagValues);
    setClickCount(0);
    setCloseCount(0);
  };

  const toggleVariantSelected = (variant: TagVariant) => {
    setSelectedVariants((prev) => ({ ...prev, [variant]: !prev[variant] }));
  };

  const removeTag = (label: string) => {
    setClosableTags((prev) => prev.filter((item) => item !== label));
  };

  return (
    <>
      <PreviewLayout
        title="Tag"
        action={
          <Button variant="outlined" color="secondary" onClick={onToggleMode}>
            Theme: {capitalize(mode)}
          </Button>
        }
      >
        <div className="preview-row">
          <span className="preview-label">Variants</span>
          <div className="tag-group">
            {variants.map((variant) => (
              <Tag key={variant} variant={variant}>
                {capitalize(variant)}
              </Tag>
            ))}
          </div>
        </div>

        <div className="preview-row">
          <span className="preview-label">Colors</span>
          <div className="tag-group">
            {colors.map((color) => (
              <Tag key={color} color={color}>
                {capitalize(color)}
              </Tag>
            ))}
          </div>
        </div>

        <div className="preview-row">
          <span className="preview-label">Sizes</span>
          <div className="tag-group">
            {sizes.map((size) => (
              <Tag key={size} size={size}>
                Size {size.toUpperCase()}
              </Tag>
            ))}
          </div>
        </div>

        <div className="preview-row">
          <span className="preview-label">Selectable</span>
          <div className="tag-group">
            {variants.map((variant) => (
              <Tag
                key={variant}
                variant={variant}
                selected={selectedVariants[variant]}
                onClick={() => toggleVariantSelected(variant)}
              >
                {capitalize(variant)}
              </Tag>
            ))}
          </div>
        </div>

        <div className="preview-row">
          <span className="preview-label">Closable</span>
          <div className="tag-group">
            {closableTags.length > 0 ? (
              closableTags.map((label) => (
                <Tag
                  key={label}
                  variant="outlined"
                  color="neutral"
                  closable
                  onClose={() => removeTag(label)}
                >
                  {label}
                </Tag>
              ))
            ) : (
              <Button
                variant="text"
                color="secondary"
                onClick={() => setClosableTags(initialClosableTags)}
              >
                Reset Tags
              </Button>
            )}
          </div>
        </div>

        <div className="preview-row">
          <span className="preview-label">Disabled</span>
          <div className="tag-group">
            {variants.map((variant) => (
              <Tag key={variant} variant={variant} disabled>
                {capitalize(variant)}
              </Tag>
            ))}
            <Tag variant="outlined" closable disabled>
              Closable
            </Tag>
          </div>
        </div>
      </PreviewLayout>

      <PropsEditor
        title="Tag Props"
        componentName="Tag"
        schema={tagPropsSchema}
        values={editorValues}
        defaultValues={defaultTagValues}
        onChange={handlePropChange}
        onReset={handleReset}
        previewMeta={
          <span>
            Clicks: {clickCount} · Closes: {closeCount}
          </span>
        }
        renderPreview={(props) => (
          <Tag
            variant={props.variant}
            color={props.color}
            size={props.size}
            selected={props.selected}
            showSelectedIcon={props.showSelectedIcon}
            closable={props.closable}
            disabled={props.disabled}
            onClick={() => setClickCount((count) => count + 1)}
            onClose={() => setCloseCount((count) => count + 1)}
          >
            {props.children || 'Tag'}
          </Tag>
        )}
      />
    </>
  );
}

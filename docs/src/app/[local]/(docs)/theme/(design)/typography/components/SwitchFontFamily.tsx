'use client';
import { useTranslations } from 'next-intl';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuHeading,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { ALargeSmallIcon, ChevronDownIcon } from 'lucide-react';

import { useAppDispatch, useAppSelector } from '@/hooks/useAppStore';
import { setFontFamily } from '@/lib/store/slice/themeSlice';

const fontFamilies = [
  { label: 'Geist', value: 'Geist', css: 'var(--font-sans)' },
  { label: 'Arial', value: 'Arial', css: 'Arial, sans-serif' },
  { label: 'Georgia', value: 'Georgia', css: 'Georgia, serif' },
  { label: 'Courier New', value: 'Courier New', css: '"Courier New", monospace' },
];

export function SwitchFontFamily() {
  const t = useTranslations('docs.theme.fontFamily');
  const dispatch = useAppDispatch();
  const selectedFont = useAppSelector((state) => state.theme.fontFamily);
  const font = fontFamilies.find(({ value }) => value === selectedFont) ?? fontFamilies[0];
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" aria-label={t('change')} />}>
        <ALargeSmallIcon />
        <span>{font.label}</span>
        <ChevronDownIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuHeading>{t('label')}</DropdownMenuHeading>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={selectedFont} onValueChange={(value) => dispatch(setFontFamily(value))}>
          {fontFamilies.map((item) => (
            <DropdownMenuRadioItem key={item.value} value={item.value}>
              <span style={{ fontFamily: item.css }}>{item.label}</span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

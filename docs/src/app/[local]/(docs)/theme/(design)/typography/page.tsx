'use client';
import { useTranslations } from 'next-intl';

import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

import { PageLayout } from '@/components/layout/page/layout';
import { SwitchFontFamily } from './components/SwitchFontFamily';

import { getNavItems } from '@/lib/utils';
import { useLocalNav } from '@/hooks/useLocalNav';

export default function TypographyPage() {
  const nav = useLocalNav('docs.theme');
  const t = useTranslations('docs.theme.comingSoon');
  const item = getNavItems(nav).find((entry) => entry.href === '/theme/typography');

  if (!item) return null;

  return (
    <PageLayout title={item.title} description={item.description} extraAction={<SwitchFontFamily />}>
      <Card>
        <CardHeader>
          <CardTitle>{t('title')}</CardTitle>
          <CardDescription>{t('description')}</CardDescription>
        </CardHeader>
      </Card>
    </PageLayout>
  );
}

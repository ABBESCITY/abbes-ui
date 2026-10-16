'use client';

import { useTranslations } from 'next-intl';

import { useLocalNav } from '@/hooks/useLocalNav';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PageLayout } from '@/components/layout/page/layout';
import { getNavItems } from '@/lib/utils';

export default function SpacePage() {
  const nav = useLocalNav('docs.theme');
  const t = useTranslations('docs.theme.comingSoon');
  const item = getNavItems(nav).find((entry) => entry.href === '/theme/space');

  if (!item) return null;

  return (
    <PageLayout title={item.title} description={item.description}>
      <Card>
        <CardHeader>
          <CardTitle>{t('title')}</CardTitle>
          <CardDescription>{t('description')}</CardDescription>
        </CardHeader>
      </Card>
    </PageLayout>
  );
}

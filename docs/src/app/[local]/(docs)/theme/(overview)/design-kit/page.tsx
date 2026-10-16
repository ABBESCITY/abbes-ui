'use client';

import { useTranslations } from 'next-intl';

import { PageLayout } from '@/components/layout/page/layout';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

import { useLocalNav } from '@/hooks/useLocalNav';
import { getNavItems } from '@/lib/utils';

export default function DesignKitPage() {
  const nav = useLocalNav('docs.theme');
  const t = useTranslations('docs.theme.comingSoon');
  const item = getNavItems(nav).find((entry) => entry.href === '/theme/design-kit');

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

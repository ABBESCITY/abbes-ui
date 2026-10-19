import { getLocale, getTranslations } from 'next-intl/server';

import { routing } from '@/lib/i18n/routing';

import TagDocsEn from './content/en.mdx';
import TagDocsZh from './content/zh.mdx';

import type { ComponentType } from 'react';
import { PageLayout } from '@/components/layout/page/layout';

const contents = {
  en: TagDocsEn,
  zh: TagDocsZh,
} satisfies Record<(typeof routing.locales)[number], ComponentType>;

export default async function TagPage() {
  const locale = await getLocale();
  const t = await getTranslations('docs.components.pages.tag');
  const Content = contents[locale as keyof typeof contents] ?? contents[routing.defaultLocale];

  return (
    <PageLayout title={t('title')} description={t('description')}>
      <Content />
    </PageLayout>
  );
}

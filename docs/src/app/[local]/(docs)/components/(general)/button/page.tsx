import { getLocale, getTranslations } from 'next-intl/server';

import { routing } from '@/lib/i18n/routing';

import ButtonDocsEn from './content/en.mdx';
import ButtonDocsZh from './content/zh.mdx';

import type { ComponentType } from 'react';
import { PageLayout } from '@/components/layout/page/layout';

const contents = {
  en: ButtonDocsEn,
  zh: ButtonDocsZh,
} satisfies Record<(typeof routing.locales)[number], ComponentType>;

export default async function ButtonPage() {
  const locale = await getLocale();
  const t = await getTranslations('docs.components.pages.button');
  const Content = contents[locale as keyof typeof contents] ?? contents[routing.defaultLocale];

  return (
    <PageLayout title={t('title')} description={t('description')}>
      <Content />
    </PageLayout>
  );
}

"use client";

import { CTAEmptyState } from '@/components/ui/CTAEmptyState';
import { Trophy } from 'lucide-react';
import sharedStyles from '@/styles/shared.module.css';
import { useLanguage } from '@/i18n/LanguageContext';

export default function AcademiesPage() {
  const { t } = useLanguage();

  return (
    <div className={sharedStyles.container}>
      <CTAEmptyState
        icon={<Trophy size={40} />}
        title={t('cta.academiesTitle')}
        description={t('cta.academiesDesc')}
        primaryActionLabel={t('cta.exploreWonderkids')}
        primaryActionHref="/wonderkids"
        secondaryActionLabel={t('sidebar.story')}
        secondaryActionHref="/story"
      />
    </div>
  );
}

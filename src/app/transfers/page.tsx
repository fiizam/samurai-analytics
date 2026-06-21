"use client";

import { CTAEmptyState } from '@/components/ui/CTAEmptyState';
import { Map } from 'lucide-react';
import sharedStyles from '@/styles/shared.module.css';
import { useLanguage } from '@/i18n/LanguageContext';

export default function TransfersPage() {
  const { t } = useLanguage();

  return (
    <div className={sharedStyles.container}>
      <CTAEmptyState
        icon={<Map size={40} />}
        title={t('cta.transfersTitle')}
        description={t('cta.transfersDesc')}
        primaryActionLabel={t('cta.goToCompare')}
        primaryActionHref="/compare"
      />
    </div>
  );
}

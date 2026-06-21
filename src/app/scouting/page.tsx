"use client";

import { CTAEmptyState } from '@/components/ui/CTAEmptyState';
import { Database } from 'lucide-react';
import sharedStyles from '@/styles/shared.module.css';
import { useLanguage } from '@/i18n/LanguageContext';

export default function ScoutingPage() {
  const { t } = useLanguage();

  return (
    <div className={sharedStyles.container}>
      <CTAEmptyState
        icon={<Database size={40} />}
        title={t('cta.scoutingTitle')}
        description={t('cta.scoutingDesc')}
        primaryActionLabel={t('cta.goToExplorer')}
        primaryActionHref="/explorer"
      />
    </div>
  );
}

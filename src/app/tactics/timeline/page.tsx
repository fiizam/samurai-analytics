"use client";

import { CTAEmptyState } from '@/components/ui/CTAEmptyState';
import { Network } from 'lucide-react';
import sharedStyles from '@/styles/shared.module.css';
import { useLanguage } from '@/i18n/LanguageContext';

export default function TacticsTimelinePage() {
  const { t } = useLanguage();
  
  return (
    <div className={sharedStyles.container}>
      <CTAEmptyState
        icon={<Network size={40} />}
        title={t('cta.timelineTitle')}
        description={t('cta.timelineDesc')}
        primaryActionLabel={t('cta.goToExplorer')}
        primaryActionHref="/explorer"
        secondaryActionLabel={t('cta.returnHome')}
        secondaryActionHref="/"
      />
    </div>
  );
}

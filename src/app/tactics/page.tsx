"use client";

import { CTAEmptyState } from '@/components/ui/CTAEmptyState';
import { TrendingUp } from 'lucide-react';
import sharedStyles from '@/styles/shared.module.css';
import { useLanguage } from '@/i18n/LanguageContext';

export default function TacticsPage() {
  const { t } = useLanguage();

  return (
    <div className={sharedStyles.container}>
      <CTAEmptyState
        icon={<TrendingUp size={40} />}
        title={t('cta.tacticsTitle')}
        description={t('cta.tacticsDesc')}
        primaryActionLabel={t('cta.goToTimeline')}
        primaryActionHref="/tactics/timeline"
      />
    </div>
  );
}

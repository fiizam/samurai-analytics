"use client";

import { CTAEmptyState } from '@/components/ui/CTAEmptyState';
import { MessageSquareText } from 'lucide-react';
import sharedStyles from '@/styles/shared.module.css';
import { useLanguage } from '@/i18n/LanguageContext';

export default function MatchInsightPage() {
  const { t } = useLanguage();

  return (
    <div className={sharedStyles.container}>
      <CTAEmptyState
        icon={<MessageSquareText size={40} />}
        title={t('cta.insightTitle')}
        description={t('cta.insightDesc')}
        primaryActionLabel={t('cta.browseClubs')}
        primaryActionHref="/explorer"
      />
    </div>
  );
}

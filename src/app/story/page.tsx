"use client";

import { CTAEmptyState } from '@/components/ui/CTAEmptyState';
import { Flag } from 'lucide-react';
import sharedStyles from '@/styles/shared.module.css';
import { useLanguage } from '@/i18n/LanguageContext';

export default function StoryModePage() {
  const { t } = useLanguage();

  return (
    <div className={sharedStyles.container}>
      <CTAEmptyState
        icon={<Flag size={40} />}
        title={t('cta.storyTitle')}
        description={t('cta.storyDesc')}
        primaryActionLabel={t('cta.exploreWonderkids')}
        primaryActionHref="/wonderkids"
        secondaryActionLabel={t('cta.returnHome')}
        secondaryActionHref="/"
      />
    </div>
  );
}

"use client";

import { CTAEmptyState } from '@/components/ui/CTAEmptyState';
import { Settings } from 'lucide-react';
import sharedStyles from '@/styles/shared.module.css';
import { useLanguage } from '@/i18n/LanguageContext';

export default function SettingsPage() {
  const { t } = useLanguage();

  return (
    <div className={sharedStyles.container}>
      <CTAEmptyState
        icon={<Settings size={40} />}
        title={t('cta.settingsTitle')}
        description={t('cta.settingsDesc')}
        primaryActionLabel={t('cta.returnHome')}
        primaryActionHref="/"
      />
    </div>
  );
}

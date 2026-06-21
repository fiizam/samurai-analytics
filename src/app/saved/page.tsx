"use client";

import { useStore } from '@/store/useStore';
import { FadeIn } from '@/components/ui/FadeIn';
import { Bookmark, FileText, ChevronRight, X } from 'lucide-react';
import Link from 'next/link';
import styles from './page.module.css';
import sharedStyles from '@/styles/shared.module.css';
import { useLanguage } from '@/i18n/LanguageContext';

export default function SavedPage() {
  const { bookmarks, savedAnalyses, removeBookmark } = useStore();
  const { t } = useLanguage();

  return (
    <FadeIn>
      <div className={sharedStyles.container}>
        <div className={styles.header}>
          <h1 className={sharedStyles.title}>{t('saved.title')}</h1>
          <p className={sharedStyles.subtitle}>{t('saved.subtitle')}</p>
        </div>

        <div className={styles.workspaceGrid}>
          {/* BOOKMARKS SECTION */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>
              <Bookmark size={20} /> {t('saved.bookmarked')}
            </h2>
            
            {bookmarks.length === 0 ? (
              <div className={styles.emptyState}>
                <p>{t('saved.noBookmarks')}</p>
                <Link href="/explorer" className={styles.linkBtn}>{t('saved.goToExplorer')}</Link>
              </div>
            ) : (
              <div className={styles.listContainer}>
                {bookmarks.map((player) => (
                  <div key={player.id} className={styles.listItem}>
                    <div className={styles.itemAvatar}>{player.name.charAt(0)}</div>
                    <div className={styles.itemInfo}>
                      <h3>{player.name}</h3>
                      <p>{player.club} • {player.position}</p>
                    </div>
                    <div className={styles.itemActions}>
                      <span className={styles.ratingBadge}>{player.aiRating}</span>
                      <button 
                        className={styles.removeBtn} 
                        onClick={() => removeBookmark(player.id)}
                        aria-label="Remove Bookmark"
                      >
                        <X size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* SAVED ANALYSES SECTION */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>
              <FileText size={20} /> {t('saved.savedReports')}
            </h2>
            
            {savedAnalyses.length === 0 ? (
              <div className={styles.emptyState}>
                <p>{t('saved.noReports')}</p>
              </div>
            ) : (
              <div className={styles.listContainer}>
                {savedAnalyses.map((report, idx) => (
                  <div key={idx} className={styles.reportItem}>
                    <div className={styles.reportIcon}>
                      <FileText size={24} color="var(--accent-blue)" />
                    </div>
                    <div className={styles.reportInfo}>
                      <h3>{report}</h3>
                      <p>{t('saved.generatedBy')}</p>
                    </div>
                    <button className={styles.viewBtn}>
                      {t('saved.view')} <ChevronRight size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </FadeIn>
  );
}

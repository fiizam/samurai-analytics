"use client";

import { useStore } from '@/store/useStore';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { FadeIn } from '@/components/ui/FadeIn';
import { X, Plus, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import styles from './page.module.css';
import sharedStyles from '@/styles/shared.module.css';
import { useLanguage } from '@/i18n/LanguageContext';

export default function ComparePage() {
  const { compareCart, removeFromCompare, clearCompare } = useStore();
  const { t } = useLanguage();

  // Colors for up to 3 compared subjects
  const colors = ['var(--accent-blue)', '#10b981', '#f59e0b'];

  // Process data for Recharts Radar
  // Recharts radar expects data like: { subject: 'Pace', A: 80, B: 90, C: 85 }
  const radarDataMap = new Map<string, any>();
  
  compareCart.forEach((player, index) => {
    player.radarData.forEach(stat => {
      if (!radarDataMap.has(stat.subject)) {
        radarDataMap.set(stat.subject, { subject: stat.subject, fullMark: stat.fullMark });
      }
      const dataPoint = radarDataMap.get(stat.subject);
      dataPoint[player.name] = stat.A;
    });
  });

  const chartData = Array.from(radarDataMap.values());

  return (
    <FadeIn>
      <div className={sharedStyles.container}>
        <div className={styles.header}>
          <div>
            <h1 className={sharedStyles.title}>{t('compare.title')}</h1>
            <p className={sharedStyles.subtitle}>{t('compare.subtitle')}</p>
          </div>
          {compareCart.length > 0 && (
            <button className={styles.clearBtn} onClick={clearCompare}>
              {t('compare.clearAll')}
            </button>
          )}
        </div>

        {compareCart.length === 0 ? (
          <div className={styles.emptyState}>
            <AlertCircle size={48} className={styles.emptyIcon} />
            <h2>{t('compare.emptyTitle')}</h2>
            <p>{t('compare.emptyDesc')}</p>
            <Link href="/explorer" className={styles.primaryBtn}>
              <Plus size={18} /> {t('compare.goToExplorer')}
            </Link>
          </div>
        ) : (
          <div className={styles.compareGrid}>
            <div className={styles.chartSection}>
              <h3 className={styles.sectionTitle}>{t('compare.attrCompare')}</h3>
              <div className={styles.chartWrapper}>
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="75%" data={chartData}>
                    <PolarGrid stroke="var(--border-strong)" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', borderRadius: '8px', border: '1px solid var(--border-subtle)' }} />
                    <Legend wrapperStyle={{ paddingTop: '20px' }} />
                    {compareCart.map((player, index) => (
                      <Radar
                        key={player.id}
                        name={player.name}
                        dataKey={player.name}
                        stroke={colors[index % colors.length]}
                        fill={colors[index % colors.length]}
                        fillOpacity={0.4}
                      />
                    ))}
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className={styles.statsSection}>
              <h3 className={styles.sectionTitle}>{t('compare.statsBreakdown')}</h3>
              <div className={styles.cardsContainer}>
                {compareCart.map((player, index) => (
                  <div key={player.id} className={styles.playerCard}>
                    <div className={styles.cardHeader}>
                      <div>
                        <h4 className={styles.playerName}>{player.name}</h4>
                        <p className={styles.playerClub}>{player.club} • {player.position}</p>
                      </div>
                      <button 
                        className={styles.removeBtn} 
                        onClick={() => removeFromCompare(player.id)}
                        aria-label="Remove"
                      >
                        <X size={16} />
                      </button>
                    </div>
                    
                    <div className={styles.statsList}>
                      <div className={styles.statRow}>
                        <span>{t('compare.age')}</span>
                        <span className={styles.statValue}>{player.age}</span>
                      </div>
                      <div className={styles.statRow}>
                        <span>{t('compare.value')}</span>
                        <span className={styles.statValue}>€{player.marketValue}m</span>
                      </div>
                      <div className={styles.statRow}>
                        <span>{t('compare.potential')}</span>
                        <span className={styles.statValue} style={{ color: colors[index % colors.length] }}>
                          {player.potentialScore}
                        </span>
                      </div>
                      <div className={styles.statRow}>
                        <span>{t('compare.aiRating')}</span>
                        <span className={styles.statValue}>{player.aiRating}</span>
                      </div>
                      <div className={styles.statRow}>
                        <span>xG / xA</span>
                        <span className={styles.statValue}>{player.xG} / {player.xA}</span>
                      </div>
                    </div>
                  </div>
                ))}
                
                {compareCart.length < 3 && (
                  <Link href="/explorer" className={styles.addMoreCard}>
                    <Plus size={32} />
                    <span>{t('compare.addMore')}</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </FadeIn>
  );
}

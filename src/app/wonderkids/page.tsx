"use client";

import { useState } from 'react';
import { wonderkidsData, Wonderkid } from '@/data/wonderkidsData';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';
import { FadeIn } from '@/components/ui/FadeIn';
import { X, Trophy, Activity, TrendingUp } from 'lucide-react';
import styles from './page.module.css';
import sharedStyles from '@/styles/shared.module.css';
import { useLanguage } from '@/i18n/LanguageContext';

export default function WonderkidsPage() {
  const [selectedPlayer, setSelectedPlayer] = useState<Wonderkid | null>(null);
  const { t } = useLanguage();

  return (
    <FadeIn>
      <div className={sharedStyles.container}>
        <div className={styles.header}>
          <h1 className={sharedStyles.title}>{t('wonderkids.title')}</h1>
          <p className={sharedStyles.subtitle}>{t('wonderkids.subtitle')}</p>
        </div>

        <div className={styles.grid}>
          {wonderkidsData.map((player) => (
            <div key={player.id} className={styles.card} onClick={() => setSelectedPlayer(player)}>
              <div className={styles.cardTop}>
                <div className={styles.playerAvatar}>{player.name.charAt(0)}</div>
                <div className={styles.cardInfo}>
                  <h3 className={styles.playerName}>{player.name}</h3>
                  <p className={styles.playerClub}>{player.club}</p>
                </div>
                <div className={styles.ratingBadge}>{player.aiRating}</div>
              </div>
              
              <div className={styles.statsRow}>
                <div className={styles.statCol}>
                  <span className={styles.statKey}>{t('wonderkids.age')}</span>
                  <span className={styles.statVal}>{player.age}</span>
                </div>
                <div className={styles.statCol}>
                  <span className={styles.statKey}>{t('wonderkids.pos')}</span>
                  <span className={styles.statVal}>{player.position}</span>
                </div>
                <div className={styles.statCol}>
                  <span className={styles.statKey}>{t('wonderkids.value')}</span>
                  <span className={styles.statVal}>€{player.marketValue}m</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedPlayer && (
          <div className={styles.modalOverlay} onClick={() => setSelectedPlayer(null)}>
            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
              <button className={styles.closeBtn} onClick={() => setSelectedPlayer(null)}>
                <X size={24} />
              </button>
              
              <div className={styles.modalHeader}>
                <div className={styles.modalAvatar}>{selectedPlayer.name.charAt(0)}</div>
                <div>
                  <h2 className={styles.modalName}>{selectedPlayer.name}</h2>
                  <p className={styles.modalClub}>{selectedPlayer.club} • {selectedPlayer.position} • {selectedPlayer.age} yrs</p>
                </div>
              </div>

              <div className={styles.modalBody}>
                <div className={styles.modalLeft}>
                  <h3 className={styles.sectionTitle}>{t('wonderkids.aiReport')}</h3>
                  <div className={styles.insightBox}>
                    <Trophy size={18} className={styles.insightIcon} />
                    <div>
                      <h4>{t('wonderkids.potScore')}</h4>
                      <p>{selectedPlayer.potentialScore}/100 - {t('wonderkids.worldClass')}</p>
                    </div>
                  </div>
                  <div className={styles.insightBox}>
                    <TrendingUp size={18} className={styles.insightIcon} />
                    <div>
                      <h4>{t('wonderkids.transferPred')}</h4>
                      <p>{selectedPlayer.transferPrediction}</p>
                    </div>
                  </div>
                  <div className={styles.insightBox}>
                    <Activity size={18} className={styles.insightIcon} />
                    <div>
                      <h4>{t('wonderkids.seasonPerf')}</h4>
                      <p>{selectedPlayer.minutesPlayed} {t('wonderkids.mins')}, {selectedPlayer.goals} {t('wonderkids.goals')}, {selectedPlayer.assists} {t('wonderkids.assists')} (xG {selectedPlayer.xG})</p>
                    </div>
                  </div>
                </div>

                <div className={styles.modalRight}>
                  <h3 className={styles.sectionTitle}>{t('wonderkids.attrRadar')}</h3>
                  <div className={styles.radarWrapper}>
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="70%" data={selectedPlayer.radarData}>
                        <PolarGrid stroke="var(--border-strong)" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                        <Tooltip />
                        <Radar
                          name={selectedPlayer.name}
                          dataKey="A"
                          stroke="var(--accent-blue)"
                          fill="var(--accent-blue)"
                          fillOpacity={0.5}
                        />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </FadeIn>
  );
}

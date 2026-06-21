"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { AIInsightCard } from '@/components/ui/AIInsightCard';
import { ChartCard } from '@/components/ui/ChartCard';
import { FadeIn } from '@/components/ui/FadeIn';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import styles from './page.module.css';
import { useLanguage } from '@/i18n/LanguageContext';
import { PageTransition } from '@/components/ui/PageTransition';

const playersInEuropeData = [
  { country: 'Japan', players: 84, top5: 42 },
  { country: 'South Korea', players: 41, top5: 18 },
  { country: 'Australia', players: 38, top5: 6 },
  { country: 'Saudi Arabia', players: 5, top5: 1 },
];

export default function Home() {
  const { t } = useLanguage();

  const teamAttributesData = [
    { subject: t('dashboard.radar.tactical'), Japan: 90, SouthKorea: 75, Australia: 80, SaudiArabia: 70 },
    { subject: t('dashboard.radar.technical'), Japan: 85, SouthKorea: 88, Australia: 70, SaudiArabia: 75 },
    { subject: t('dashboard.radar.physicality'), Japan: 75, SouthKorea: 85, Australia: 90, SaudiArabia: 72 },
    { subject: t('dashboard.radar.pace'), Japan: 88, SouthKorea: 92, Australia: 78, SaudiArabia: 85 },
    { subject: t('dashboard.radar.youth'), Japan: 95, SouthKorea: 80, Australia: 75, SaudiArabia: 65 },
    { subject: t('dashboard.radar.adaptability'), Japan: 88, SouthKorea: 82, Australia: 78, SaudiArabia: 60 },
  ];

  return (
    <PageTransition>
      <div className={styles.dashboard}>
        <FadeIn direction="up">
          <header className={styles.header}>
            <h1 className={styles.title}>{t('dashboard.title')}</h1>
            <p className={styles.subtitle}>{t('dashboard.subtitle')}</p>
          </header>
        </FadeIn>

        <div className={styles.statsRow}>
          <FadeIn direction="up" delay={0.1}>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>{t('dashboard.totalPlayers')}</div>
              <AnimatedCounter value={120} suffix="+" className={styles.statValue} />
            </div>
          </FadeIn>
          
          <FadeIn direction="up" delay={0.2}>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>{t('dashboard.top5Leagues')}</div>
              <AnimatedCounter value={42} className={styles.statValue} />
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.3}>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>{t('dashboard.avgAge')}</div>
              <AnimatedCounter value={23.4} className={styles.statValue} />
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.4}>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>{t('dashboard.ntRanking')}</div>
              <AnimatedCounter value={17} direction="down" className={styles.statValue} />
            </div>
          </FadeIn>
        </div>

        <div className={styles.grid}>
          <FadeIn direction="up" delay={0.5}>
            <ChartCard 
              title={t('dashboard.chart1Title')} 
              description={t('dashboard.chart1Desc')}
            >
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={playersInEuropeData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-subtle)" />
                  <XAxis dataKey="country" axisLine={false} tickLine={false} tick={{fill: 'var(--text-secondary)'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: 'var(--text-secondary)'}} />
                  <Tooltip 
                    cursor={{fill: 'var(--bg-secondary)'}} 
                    contentStyle={{borderRadius: '12px', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-lg)'}} 
                  />
                  <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                  <Bar dataKey="players" name={t('dashboard.totalPlayers')} fill="var(--accent-blue)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="top5" name={t('dashboard.top5Leagues')} fill="var(--accent-red)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </FadeIn>

          <FadeIn direction="up" delay={0.6}>
            <ChartCard 
              title={t('dashboard.chart2Title')} 
              description={t('dashboard.chart2Desc')}
            >
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={teamAttributesData}>
                  <PolarGrid stroke="var(--border-subtle)" />
                  <PolarAngleAxis dataKey="subject" tick={{fill: 'var(--text-secondary)', fontSize: 12, fontWeight: 500}} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar name="Japan" dataKey="Japan" stroke="var(--accent-blue)" strokeWidth={2} fill="var(--accent-blue)" fillOpacity={0.15} />
                  <Radar name="South Korea" dataKey="SouthKorea" stroke="var(--accent-red)" strokeWidth={2} fill="var(--accent-red)" fillOpacity={0.15} />
                  <Tooltip contentStyle={{borderRadius: '12px', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-lg)'}} />
                  <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                </RadarChart>
              </ResponsiveContainer>
            </ChartCard>
          </FadeIn>

          <FadeIn direction="up" delay={0.7} fullWidth>
            <AIInsightCard 
              className={styles.fullWidth}
              title={t('dashboard.insightTitle')} 
              content={t('dashboard.insightContent')}
            />
          </FadeIn>
        </div>
      </div>
    </PageTransition>
  );
}

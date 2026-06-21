"use client";

import { useState } from 'react';
import { FadeIn } from '@/components/ui/FadeIn';
import { Database, BrainCircuit, Activity, Network, Layers, ShieldCheck, Play } from 'lucide-react';
import sharedStyles from '@/styles/shared.module.css';
import styles from './page.module.css';
import { useLanguage } from '@/i18n/LanguageContext';
import { AlgorithmModal } from '@/components/ui/AlgorithmModal';

export default function HelpPage() {
  const { t } = useLanguage();
  const [activeModal, setActiveModal] = useState<'base' | 'cosine' | 'weighted' | 'network' | 'ai' | null>(null);

  return (
    <FadeIn>
      <div className={sharedStyles.container}>
        <div className={styles.header}>
          <h1 className={sharedStyles.title}>{t('help.title')}</h1>
          <p className={sharedStyles.subtitle}>
            {t('help.subtitle')}
          </p>
        </div>

        <div className={styles.contentGrid}>
          {/* Section 1: Concept */}
          <section className={styles.docSection}>
            <div className={styles.sectionHeader}>
              <div className={styles.iconWrapper}><Activity size={24} /></div>
              <h2>{t('help.concept')}</h2>
            </div>
            <div className={styles.sectionBody}>
              <p>{t('help.conceptP1')}</p>
              <p>{t('help.conceptP2')}</p>
            </div>
          </section>

          {/* Section 2: Data Sources */}
          <section className={styles.docSection}>
            <div className={styles.sectionHeader}>
              <div className={styles.iconWrapper}><Database size={24} /></div>
              <h2>{t('help.data')}</h2>
            </div>
            <div className={styles.sectionBody}>
              <p>{t('help.dataP1')}</p>
              <ul className={styles.featureList}>
                <li><strong>{t('help.dataSources')}</strong></li>
                <li><strong>{t('help.dataStructure')}</strong></li>
              </ul>
            </div>
          </section>

          {/* Section 3: AI Models & Algorithms */}
          <section className={`${styles.docSection} ${styles.fullWidth}`}>
            <div className={styles.sectionHeader}>
              <div className={styles.iconWrapper}><BrainCircuit size={24} /></div>
              <h2>{t('help.models')}</h2>
            </div>
            <div className={styles.sectionBody}>
              <p>{t('help.modelsP1')}</p>
              
              <div className={styles.algoGrid}>
                <div className={styles.algoCard}>
                  <h3>{t('help.model1Title')}</h3>
                  <p>{t('help.model1Desc')}</p>
                  <button className={styles.previewBtn} onClick={() => setActiveModal('base')}>
                    <Play size={14} fill="currentColor" /> {t('help.previewBtn')}
                  </button>
                </div>
                
                <div className={styles.algoCard}>
                  <h3>{t('help.model2Title')}</h3>
                  <p>{t('help.model2Desc')}</p>
                  <button className={styles.previewBtn} onClick={() => setActiveModal('cosine')}>
                    <Play size={14} fill="currentColor" /> {t('help.previewBtn')}
                  </button>
                </div>

                <div className={styles.algoCard}>
                  <h3>{t('help.model3Title')}</h3>
                  <p>{t('help.model3Desc')}</p>
                  <button className={styles.previewBtn} onClick={() => setActiveModal('weighted')}>
                    <Play size={14} fill="currentColor" /> {t('help.previewBtn')}
                  </button>
                </div>

                <div className={styles.algoCard}>
                  <h3>{t('help.model4Title')}</h3>
                  <p>{t('help.model4Desc')}</p>
                  <button className={styles.previewBtn} onClick={() => setActiveModal('network')}>
                    <Play size={14} fill="currentColor" /> {t('help.previewBtn')}
                  </button>
                </div>

                <div className={styles.algoCard}>
                  <h3>{t('help.model5Title')}</h3>
                  <p>{t('help.model5Desc')}</p>
                  <button className={styles.previewBtn} onClick={() => setActiveModal('ai')}>
                    <Play size={14} fill="currentColor" /> {t('help.previewBtn')}
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Section 4: Workflow */}
          <section className={styles.docSection}>
            <div className={styles.sectionHeader}>
              <div className={styles.iconWrapper}><Layers size={24} /></div>
              <h2>{t('help.workflow')}</h2>
            </div>
            <div className={styles.sectionBody}>
              <p>{t('help.workflowP1')}</p>
              <ul className={styles.featureList}>
                <li>{t('help.step1')}</li>
                <li>{t('help.step2')}</li>
                <li>{t('help.step3')}</li>
                <li>{t('help.step4')}</li>
                <li>{t('help.step5')}</li>
              </ul>
            </div>
          </section>

          {/* Section 5: Rationale */}
          <section className={styles.docSection}>
            <div className={styles.sectionHeader}>
              <div className={styles.iconWrapper}><ShieldCheck size={24} /></div>
              <h2>{t('help.rationale')}</h2>
            </div>
            <div className={styles.sectionBody}>
              <p>{t('help.rationaleP1')}</p>
            </div>
          </section>

        </div>
      </div>

      <AlgorithmModal 
        isOpen={activeModal !== null} 
        onClose={() => setActiveModal(null)} 
        algorithmId={activeModal || 'base'} 
        title={activeModal ? t(`help.model${['base', 'cosine', 'weighted', 'network', 'ai'].indexOf(activeModal) + 1}Title`) : ''} 
      />
    </FadeIn>
  );
}

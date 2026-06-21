"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Pause, ChevronRight, ChevronLeft, BarChart3, TrendingUp, Network, BrainCircuit, Activity } from 'lucide-react';
import styles from './AlgorithmModal.module.css';
import { useLanguage } from '@/i18n/LanguageContext';

type AlgorithmId = 'base' | 'cosine' | 'weighted' | 'network' | 'ai';

interface AlgorithmModalProps {
  isOpen: boolean;
  onClose: () => void;
  algorithmId: AlgorithmId;
  title: string;
}

// ----------------------------------------------------
// VIZ 1: Base Normalization
// ----------------------------------------------------
function BaseNormalizationViz({ step, t }: { step: number; t: any }) {
  return (
    <AnimatePresence mode="wait">
      {step === 0 && (
        <motion.div key="s0" className={styles.vizStep} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
          <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            <div style={{ padding: '2rem', background: 'var(--bg-primary)', borderRadius: '12px', border: '1px dashed var(--accent-red)' }}>
              <h3>Player A</h3>
              <p>10 Goals</p>
              <p>3000 Mins</p>
            </div>
            <div style={{ padding: '2rem', background: 'var(--bg-primary)', borderRadius: '12px', border: '1px dashed var(--accent-blue)' }}>
              <h3>Player B</h3>
              <p>8 Goals</p>
              <p>900 Mins</p>
            </div>
          </div>
        </motion.div>
      )}
      {step === 1 && (
        <motion.div key="s1" className={styles.vizStep} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.2 }}>
          <Activity size={80} color="var(--accent-blue)" />
          <h2 style={{ marginTop: '1rem' }}>/ 90 Minutes</h2>
        </motion.div>
      )}
      {step === 2 && (
        <motion.div key="s2" className={styles.vizStep} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2rem', height: '200px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              <motion.div initial={{ height: 0 }} animate={{ height: '40px' }} style={{ width: '60px', background: 'var(--accent-red)', borderRadius: '4px 4px 0 0' }} />
              <span>Player A (0.3/90)</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              <motion.div initial={{ height: 0 }} animate={{ height: '180px' }} style={{ width: '60px', background: 'var(--accent-blue)', borderRadius: '4px 4px 0 0' }} />
              <span>Player B (0.8/90)</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ----------------------------------------------------
// VIZ 2: Cosine Similarity
// ----------------------------------------------------
function CosineSimilarityViz({ step, t }: { step: number; t: any }) {
  return (
    <AnimatePresence mode="wait">
      {step === 0 && (
        <motion.div key="s0" className={styles.vizStep} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <BarChart3 size={80} color="var(--text-secondary)" />
          <h3 style={{ marginTop: '1rem' }}>Mapping Stats to Vectors...</h3>
        </motion.div>
      )}
      {step === 1 && (
        <motion.div key="s1" className={styles.vizStep} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div style={{ position: 'relative', width: '300px', height: '300px', borderLeft: '2px solid var(--text-primary)', borderBottom: '2px solid var(--text-primary)' }}>
            <motion.div initial={{ width: 0 }} animate={{ width: '250px' }} style={{ position: 'absolute', bottom: 0, left: 0, height: '4px', background: 'var(--accent-blue)', transformOrigin: 'left', rotate: '-30deg' }} />
            <motion.div initial={{ width: 0 }} animate={{ width: '200px' }} style={{ position: 'absolute', bottom: 0, left: 0, height: '4px', background: 'var(--accent-red)', transformOrigin: 'left', rotate: '-45deg' }} />
          </div>
        </motion.div>
      )}
      {step === 2 && (
        <motion.div key="s2" className={styles.vizStep} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div style={{ position: 'relative', width: '300px', height: '300px', borderLeft: '2px solid var(--text-primary)', borderBottom: '2px solid var(--text-primary)' }}>
            <div style={{ position: 'absolute', bottom: 0, left: 0, height: '4px', width: '250px', background: 'var(--accent-blue)', transformOrigin: 'left', rotate: '-30deg' }} />
            <div style={{ position: 'absolute', bottom: 0, left: 0, height: '4px', width: '200px', background: 'var(--accent-red)', transformOrigin: 'left', rotate: '-45deg' }} />
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ position: 'absolute', bottom: '20px', left: '60px', color: 'var(--text-primary)', fontWeight: 'bold' }}>
              θ = 15° (96% Match)
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ----------------------------------------------------
// VIZ 3: Weighted Scoring
// ----------------------------------------------------
function WeightedScoringViz({ step, t }: { step: number; t: any }) {
  return (
    <AnimatePresence mode="wait">
      {step === 0 && (
        <motion.div key="s0" className={styles.vizStep} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div style={{ padding: '2rem', background: 'var(--bg-primary)', borderRadius: '12px', border: '2px solid var(--border-subtle)', textAlign: 'center' }}>
            <h2>Base Rating</h2>
            <h1 style={{ fontSize: '3rem', color: 'var(--accent-blue)' }}>75</h1>
          </div>
        </motion.div>
      )}
      {step === 1 && (
        <motion.div key="s1" className={styles.vizStep} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <div style={{ padding: '1rem', background: 'var(--bg-primary)', borderRadius: '12px', opacity: 0.5 }}>75</div>
            <span style={{ fontSize: '2rem' }}>×</span>
            <div style={{ padding: '1.5rem', background: 'var(--bg-primary)', borderRadius: '12px', border: '2px solid var(--accent-red)' }}>
              <h3>Age Multiplier (19yo)</h3>
              <p>+ 15%</p>
            </div>
          </div>
        </motion.div>
      )}
      {step === 2 && (
        <motion.div key="s2" className={styles.vizStep} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <h3>Final Potential Score</h3>
            <div style={{ width: '200px', height: '200px', borderRadius: '50%', border: '10px solid var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ fontSize: '4rem', margin: 0 }}>88</motion.h1>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ----------------------------------------------------
// VIZ 4: Network Analysis
// ----------------------------------------------------
function NetworkAnalysisViz({ step, t }: { step: number; t: any }) {
  return (
    <AnimatePresence mode="wait">
      {step === 0 && (
        <motion.div key="s0" className={styles.vizStep} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <Network size={80} color="var(--text-secondary)" />
          <h3 style={{ marginTop: '1rem' }}>Tracking Passes...</h3>
        </motion.div>
      )}
      {step === 1 && (
        <motion.div key="s1" className={styles.vizStep} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div style={{ position: 'relative', width: '300px', height: '300px' }}>
            <div style={{ position: 'absolute', top: '10%', left: '50%', width: '20px', height: '20px', background: 'var(--text-secondary)', borderRadius: '50%' }} />
            <div style={{ position: 'absolute', bottom: '20%', left: '20%', width: '20px', height: '20px', background: 'var(--text-secondary)', borderRadius: '50%' }} />
            <div style={{ position: 'absolute', bottom: '20%', right: '20%', width: '20px', height: '20px', background: 'var(--text-secondary)', borderRadius: '50%' }} />
            
            {/* Center Node */}
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '20px', height: '20px', background: 'var(--accent-blue)', borderRadius: '50%' }} />
            
            {/* Edges */}
            <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }}>
              <motion.line x1="50%" y1="15%" x2="50%" y2="50%" stroke="var(--border-subtle)" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} />
              <motion.line x1="25%" y1="80%" x2="50%" y2="50%" stroke="var(--border-subtle)" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} />
              <motion.line x1="75%" y1="80%" x2="50%" y2="50%" stroke="var(--border-subtle)" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} />
            </svg>
          </div>
        </motion.div>
      )}
      {step === 2 && (
        <motion.div key="s2" className={styles.vizStep} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div style={{ position: 'relative', width: '300px', height: '300px' }}>
            <div style={{ position: 'absolute', top: '10%', left: '50%', width: '20px', height: '20px', background: 'var(--text-secondary)', borderRadius: '50%' }} />
            <div style={{ position: 'absolute', bottom: '20%', left: '20%', width: '20px', height: '20px', background: 'var(--text-secondary)', borderRadius: '50%' }} />
            <div style={{ position: 'absolute', bottom: '20%', right: '20%', width: '20px', height: '20px', background: 'var(--text-secondary)', borderRadius: '50%' }} />
            
            {/* Center Node Expanded */}
            <motion.div 
              initial={{ scale: 1 }} 
              animate={{ scale: 3 }} 
              style={{ position: 'absolute', top: '50%', left: '50%', margin: '-10px 0 0 -10px', width: '20px', height: '20px', background: 'var(--accent-blue)', borderRadius: '50%' }} 
            />
            
            {/* Edges */}
            <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }}>
              <line x1="50%" y1="15%" x2="50%" y2="50%" stroke="var(--accent-blue)" strokeWidth="4" />
              <line x1="25%" y1="80%" x2="50%" y2="50%" stroke="var(--accent-blue)" strokeWidth="4" />
              <line x1="75%" y1="80%" x2="50%" y2="50%" stroke="var(--accent-blue)" strokeWidth="4" />
            </svg>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ----------------------------------------------------
// VIZ 5: AI Insight
// ----------------------------------------------------
function AIInsightViz({ step, t }: { step: number; t: any }) {
  return (
    <AnimatePresence mode="wait">
      {step === 0 && (
        <motion.div key="s0" className={styles.vizStep} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div style={{ padding: '2rem', background: 'var(--bg-primary)', borderRadius: '12px', border: '1px solid var(--border-subtle)', fontFamily: 'monospace' }}>
            {`{"xG": 0.85, "xA": 0.32, "passAcc": 88}`}
          </div>
        </motion.div>
      )}
      {step === 1 && (
        <motion.div key="s1" className={styles.vizStep} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
          <BrainCircuit size={80} color="var(--accent-blue)" />
          <h3 style={{ marginTop: '1rem' }}>Applying Heuristic Rules...</h3>
        </motion.div>
      )}
      {step === 2 && (
        <motion.div key="s2" className={styles.vizStep} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
          <div style={{ padding: '2rem', background: 'var(--bg-primary)', borderRadius: '12px', border: '1px solid var(--accent-blue)', maxWidth: '80%' }}>
            <p style={{ lineHeight: 1.6, fontSize: '1.1rem' }}>
              "Elite attacking output. With an xG in the 95th percentile, this player is ready for a Top 5 League transition."
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}


// ----------------------------------------------------
// MAIN MODAL COMPONENT
// ----------------------------------------------------
export function AlgorithmModal({ isOpen, onClose, algorithmId, title }: AlgorithmModalProps) {
  const { t } = useLanguage();
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Auto-play logic
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying && isOpen) {
      timer = setTimeout(() => {
        setStep((prev) => (prev >= 2 ? 0 : prev + 1));
      }, 3000); // 3 seconds per step
    }
    return () => clearTimeout(timer);
  }, [step, isPlaying, isOpen]);

  // Reset state when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      setStep(0);
      setIsPlaying(true);
    }
  }, [isOpen, algorithmId]);

  if (!isOpen) return null;

  const handleNext = () => setStep((prev) => (prev >= 2 ? 0 : prev + 1));
  const handlePrev = () => setStep((prev) => (prev <= 0 ? 2 : prev - 1));

  // Determine explanation text based on algo and step
  let explanationKey = '';
  if (algorithmId === 'base') explanationKey = `help.viz1S${step + 1}`;
  if (algorithmId === 'cosine') explanationKey = `help.viz2S${step + 1}`;
  if (algorithmId === 'weighted') explanationKey = `help.viz3S${step + 1}`;
  if (algorithmId === 'network') explanationKey = `help.viz4S${step + 1}`;
  if (algorithmId === 'ai') explanationKey = `help.viz5S${step + 1}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          className={styles.modalOverlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div 
            className={styles.modalContent}
            initial={{ scale: 0.95, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.header}>
              <h2 className={styles.title}>{title}</h2>
              <button className={styles.closeBtn} onClick={onClose} aria-label={t('help.modalClose')}>
                <X size={24} />
              </button>
            </div>

            <div className={styles.body}>
              <div className={styles.vizContainer}>
                {algorithmId === 'base' && <BaseNormalizationViz step={step} t={t} />}
                {algorithmId === 'cosine' && <CosineSimilarityViz step={step} t={t} />}
                {algorithmId === 'weighted' && <WeightedScoringViz step={step} t={t} />}
                {algorithmId === 'network' && <NetworkAnalysisViz step={step} t={t} />}
                {algorithmId === 'ai' && <AIInsightViz step={step} t={t} />}
              </div>

              <div className={styles.controls}>
                <div className={styles.textExplanation}>
                  <motion.p
                    key={step}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {t(explanationKey)}
                  </motion.p>
                </div>

                <div className={styles.buttonRow}>
                  <button className={styles.controlBtn} onClick={handlePrev}>
                    <ChevronLeft size={18} /> {t('help.modalPrev')}
                  </button>
                  <button 
                    className={`${styles.controlBtn} ${styles.playBtn}`} 
                    onClick={() => setIsPlaying(!isPlaying)}
                  >
                    {isPlaying ? <><Pause size={18} /> {t('help.modalPause')}</> : <><Play size={18} /> {t('help.modalPlay')}</>}
                  </button>
                  <button className={styles.controlBtn} onClick={handleNext}>
                    {t('help.modalNext')} <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import { Bell, Search, Globe, Menu, ChevronDown, User, Settings, LogOut, FileText, TrendingUp } from 'lucide-react';
import styles from './TopNav.module.css';
import { useLanguage } from '@/i18n/LanguageContext';
import { Language } from '@/i18n/translations';
import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';

interface TopNavProps {
  isMobile?: boolean;
  toggleSidebar?: () => void;
}

export function TopNav({ isMobile, toggleSidebar }: TopNavProps) {
  const { t, language, setLanguage } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'lang' | 'notif' | 'profile' | 'search' | null>(null);

  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);

    // Close dropdowns on click outside
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggle = (dropdown: 'lang' | 'notif' | 'profile' | 'search') => {
    setActiveDropdown(prev => prev === dropdown ? null : dropdown);
  };

  const handleLangChange = (lang: Language) => {
    setLanguage(lang);
    setActiveDropdown(null);
  };

  const dropdownVariants: Variants = {
    hidden: { opacity: 0, y: 10, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 300, damping: 24 } },
    exit: { opacity: 0, y: 10, scale: 0.95, transition: { duration: 0.15 } }
  };

  return (
    <>
      <header className={styles.topnav} ref={navRef}>
        <div className={styles.leftSection}>
          {isMobile && (
            <button className={styles.menuBtn} onClick={toggleSidebar} aria-label="Toggle Menu">
              <Menu size={24} />
            </button>
          )}
          <div className={styles.title}>{t('Dashboard')}</div>
        </div>

        <div className={styles.actions}>
          {/* SEARCH BUTTON */}
          <button className={styles.actionBtn} onClick={() => toggle('search')} aria-label="Search">
            <Search size={18} />
          </button>

          {/* LANGUAGE SELECTOR */}
          <div className={styles.dropdownContainer}>
            {mounted && (
              <button className={styles.langSelectorBtn} onClick={() => toggle('lang')}>
                <Globe size={16} color="var(--text-secondary)" />
                <span className={styles.langText}>{language.toUpperCase()}</span>
                <ChevronDown size={14} color="var(--text-tertiary)" style={{ transform: activeDropdown === 'lang' ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
              </button>
            )}

            <AnimatePresence>
              {activeDropdown === 'lang' && (
                <motion.div
                  className={styles.dropdownPanel}
                  variants={dropdownVariants}
                  initial="hidden" animate="visible" exit="exit"
                >
                  <div className={styles.dropdownHeader}>{t('topnav.selectLanguage')}</div>
                  <button className={styles.dropdownItem} onClick={() => handleLangChange('en')}>
                    English (EN)
                  </button>
                  <button className={styles.dropdownItem} onClick={() => handleLangChange('id')}>
                    Bahasa Indonesia (ID)
                  </button>
                  <button className={styles.dropdownItem} onClick={() => handleLangChange('it')}>
                    Italiano (IT)
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* NOTIFICATIONS */}
          <div className={styles.dropdownContainer}>
            <button className={styles.actionBtn} onClick={() => toggle('notif')} aria-label="Notifications">
              <Bell size={18} />
              <span className={styles.badge}>2</span>
            </button>

            <AnimatePresence>
              {activeDropdown === 'notif' && (
                <motion.div
                  className={`${styles.dropdownPanel} ${styles.dropdownPanelRight}`}
                  variants={dropdownVariants}
                  initial="hidden" animate="visible" exit="exit"
                >
                  <div className={styles.dropdownHeader}>
                    <h3 className={styles.dropdownTitle}>{t('topnav.notifications')}</h3>
                    <span className={styles.badge}>2</span>
                  </div>
                  <div className={styles.dropdownBody}>
                    <div className={styles.notifList}>
                      <div className={styles.notifItem}>
                        <div className={styles.notifIcon} style={{ background: 'rgba(37, 99, 235, 0.1)', color: 'var(--accent-blue)' }}>
                          <FileText size={16} />
                        </div>
                        <div>
                          <p className={styles.notifTitle}>{t('topnav.reportReady')}</p>
                          <p className={styles.notifDesc}>{t('topnav.reportDesc')}</p>
                          <span className={styles.notifTime}>10m ago</span>
                        </div>
                      </div>
                      <div className={styles.notifItem}>
                        <div className={styles.notifIcon} style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}>
                          <TrendingUp size={16} />
                        </div>
                        <div>
                          <p className={styles.notifTitle}>{t('topnav.systemUpdate')}</p>
                          <p className={styles.notifDesc}>{t('topnav.updateDesc')}</p>
                          <span className={styles.notifTime}>2h ago</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button className={styles.viewAllBtn}>{t('topnav.viewAll')}</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* PROFILE */}
          <div className={styles.dropdownContainer}>
            <div className={styles.avatar} onClick={() => toggle('profile')}>AI</div>

            <AnimatePresence>
              {activeDropdown === 'profile' && (
                <motion.div
                  className={`${styles.dropdownPanel} ${styles.dropdownPanelRight}`}
                  variants={dropdownVariants}
                  initial="hidden" animate="visible" exit="exit"
                >
                  <div className={styles.profileHeader}>
                    <div className={styles.profileAvatar}>AI</div>
                    <div>
                      <p className={styles.profileName}>{t('topnav.adminUser')}</p>
                      <p className={styles.profileRole}>{t('topnav.proAccount')}</p>
                    </div>
                  </div>
                  <div className={styles.profileMenu}>
                    <a href="#" className={styles.profileLink}>
                      <User size={16} /> {t('topnav.myProfile')}
                    </a>
                    <a href="#" className={styles.profileLink}>
                      <Settings size={16} /> {t('topnav.settings')}
                    </a>
                    <div className={styles.divider}></div>
                    <a href="#" className={`${styles.profileLink} ${styles.danger}`}>
                      <LogOut size={16} /> {t('topnav.logout')}
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* SEARCH MODAL */}
      <AnimatePresence>
        {activeDropdown === 'search' && (
          <motion.div
            className={styles.searchModalOverlay}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setActiveDropdown(null)}
          >
            <motion.div
              className={styles.searchModal}
              initial={{ scale: 0.95, opacity: 0, y: -20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: -20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.searchInputWrapper}>
                <Search size={20} color="var(--text-secondary)" />
                <input type="text" placeholder="Search players, clubs, or tactics..." className={styles.searchModalInput} autoFocus />
                <button className={styles.escBtn} onClick={() => setActiveDropdown(null)}>ESC</button>
              </div>
              <div className={styles.searchResults}>
                <p className={styles.searchSectionTitle}>Recent Searches</p>
                <div className={styles.searchSuggestion}>Takefusa Kubo (Real Sociedad)</div>
                <div className={styles.searchSuggestion}>J.League Youth Academies</div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

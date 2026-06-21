"use client";

import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { wonderkidsData, Wonderkid } from '@/data/wonderkidsData';
import { FadeIn } from '@/components/ui/FadeIn';
import { Search, Filter, SlidersHorizontal, Plus, Check, Bookmark, BookmarkCheck } from 'lucide-react';
import styles from './page.module.css';
import sharedStyles from '@/styles/shared.module.css';
import { useLanguage } from '@/i18n/LanguageContext';

export default function ExplorerPage() {
  const { compareCart, addToCompare, removeFromCompare, bookmarks, addBookmark, removeBookmark } = useStore();
  const { t } = useLanguage();
  
  // Local state for filters
  const [searchTerm, setSearchTerm] = useState('');
  const [minAge, setMinAge] = useState(15);
  const [maxAge, setMaxAge] = useState(24);
  const [positionFilter, setPositionFilter] = useState('All');
  const [sortBy, setSortBy] = useState('potentialScore');

  // Filter Data
  const filteredData = wonderkidsData.filter(player => {
    const matchesSearch = player.name.toLowerCase().includes(searchTerm.toLowerCase()) || player.club.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesAge = player.age >= minAge && player.age <= maxAge;
    const matchesPosition = positionFilter === 'All' || player.position.includes(positionFilter);
    return matchesSearch && matchesAge && matchesPosition;
  }).sort((a, b) => {
    if (sortBy === 'potentialScore') return b.potentialScore - a.potentialScore;
    if (sortBy === 'marketValue') return b.marketValue - a.marketValue;
    if (sortBy === 'aiRating') return b.aiRating - a.aiRating;
    return 0;
  });

  const positions = ['All', 'ST', 'LW', 'RW', 'AM', 'CM', 'DM', 'LB', 'RB', 'CB', 'GK'];

  return (
    <FadeIn>
      <div className={sharedStyles.container}>
        <div className={styles.header}>
          <div>
            <h1 className={sharedStyles.title}>{t('explorer.title')}</h1>
            <p className={sharedStyles.subtitle}>{t('explorer.subtitle')}</p>
          </div>
          <div className={styles.activeFilters}>
            <span>{t('explorer.playersFound', { count: filteredData.length })}</span>
          </div>
        </div>

        {/* Filter Bar */}
        <div className={styles.filterBar}>
          <div className={styles.searchWrapper}>
            <Search size={18} className={styles.searchIcon} />
            <input 
              type="text" 
              placeholder={t('explorer.searchPlaceholder')} 
              className={styles.searchInput}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className={styles.filterControls}>
            <div className={styles.controlGroup}>
              <label>{t('explorer.position')}</label>
              <select value={positionFilter} onChange={(e) => setPositionFilter(e.target.value)} className={styles.select}>
                {positions.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>

            <div className={styles.controlGroup}>
              <label>{t('explorer.sortBy')}</label>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className={styles.select}>
                <option value="potentialScore">{t('explorer.potScore')}</option>
                <option value="aiRating">{t('explorer.aiRating')}</option>
                <option value="marketValue">{t('explorer.marketVal')}</option>
              </select>
            </div>
            
            <button className={styles.advancedFilterBtn}>
              <SlidersHorizontal size={16} /> {t('explorer.advanced')}
            </button>
          </div>
        </div>

        {/* Data Grid */}
        <div className={styles.dataGrid}>
          {filteredData.map(player => {
            const inCompare = compareCart.some(p => p.id === player.id);
            const isBookmarked = bookmarks.some(p => p.id === player.id);

            return (
              <div key={player.id} className={styles.playerCard}>
                <div className={styles.cardHeader}>
                  <div className={styles.avatar}>{player.name.charAt(0)}</div>
                  <div className={styles.playerInfo}>
                    <h3>{player.name}</h3>
                    <p>{player.club} • {player.age} yrs</p>
                  </div>
                  <button 
                    className={styles.bookmarkBtn}
                    onClick={() => isBookmarked ? removeBookmark(player.id) : addBookmark(player)}
                    aria-label="Bookmark"
                  >
                    {isBookmarked ? <BookmarkCheck size={20} color="var(--accent-blue)" /> : <Bookmark size={20} color="var(--text-tertiary)" />}
                  </button>
                </div>

                <div className={styles.cardBody}>
                  <div className={styles.statBox}>
                    <span className={styles.statLabel}>{t('explorer.position')}</span>
                    <span className={styles.statValue}>{player.position}</span>
                  </div>
                  <div className={styles.statBox}>
                    <span className={styles.statLabel}>{t('explorer.value')}</span>
                    <span className={styles.statValue}>€{player.marketValue}m</span>
                  </div>
                  <div className={styles.statBox}>
                    <span className={styles.statLabel}>{t('explorer.potential')}</span>
                    <span className={styles.statValue} style={{ color: 'var(--accent-blue)' }}>{player.potentialScore}</span>
                  </div>
                  <div className={styles.statBox}>
                    <span className={styles.statLabel}>{t('explorer.aiRating')}</span>
                    <span className={styles.statValue}>{player.aiRating}</span>
                  </div>
                </div>

                <div className={styles.cardFooter}>
                  <button 
                    className={inCompare ? styles.inCompareBtn : styles.compareBtn}
                    onClick={() => {
                      if (inCompare) {
                        removeFromCompare(player.id);
                      } else {
                        if (compareCart.length < 3) {
                          addToCompare(player);
                        } else {
                          alert(t('compare.maxPlayers'));
                        }
                      }
                    }}
                  >
                    {inCompare ? <Check size={16} /> : <Plus size={16} />}
                    {inCompare ? t('explorer.addedToCompare') : t('explorer.addToCompare')}
                  </button>
                </div>
              </div>
            );
          })}
          
          {filteredData.length === 0 && (
            <div className={styles.noResults}>
              <Filter size={48} className={styles.noResultsIcon} />
              <h3>{t('explorer.noResults')}</h3>
              <p>{t('explorer.tryAdjusting')}</p>
            </div>
          )}
        </div>
      </div>
    </FadeIn>
  );
}

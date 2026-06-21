"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Activity, Map, TrendingUp, Trophy, UserPlus, Database, 
  ChevronDown, MessageSquare, Flag, Users, FileText, 
  HelpCircle, ChevronLeft, ChevronRight, Settings 
} from 'lucide-react';
import styles from './Sidebar.module.css';
import clsx from 'clsx';
import { useLanguage } from '@/i18n/LanguageContext';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  isMobile: boolean;
  isDesktopCollapsed: boolean;
  toggleDesktop: () => void;
}

const generalItems = [
  { href: '/', labelKey: 'sidebar.overview', icon: Activity },
  { href: '/compare', labelKey: 'sidebar.compare', icon: Map },
  { href: '/explorer', labelKey: 'sidebar.explorer', icon: Database },
  { href: '/tactics/timeline', labelKey: 'sidebar.timeline', icon: TrendingUp },
  { href: '/match-insight', labelKey: 'sidebar.matchInsight', icon: MessageSquare },
  { href: '/wonderkids', labelKey: 'sidebar.wonderkids', icon: UserPlus },
  { href: '/story', labelKey: 'sidebar.story', icon: Flag },
];

const supportItems = [
  { href: '/saved', labelKey: 'sidebar.saved', icon: FileText },
  { href: '/settings', labelKey: 'sidebar.settings', icon: Settings },
  { href: '/help', labelKey: 'sidebar.help', icon: HelpCircle },
];

export function Sidebar({ isOpen, onClose, isMobile, isDesktopCollapsed, toggleDesktop }: SidebarProps) {
  const pathname = usePathname();
  const { t } = useLanguage();

  const collapsed = isMobile ? false : isDesktopCollapsed;

  return (
    <aside 
      className={clsx(
        styles.sidebar, 
        collapsed ? styles.sidebarCollapsed : styles.sidebarExpanded,
        isMobile && styles.mobileSidebar, 
        isMobile && !isOpen && styles.mobileSidebarHidden
      )}
    >
      <div className={styles.inner}>
        {/* Toggle Button (Absolute positioned on the right edge) */}
        <button 
          className={styles.edgeToggleBtn} 
          onClick={isMobile ? onClose : toggleDesktop} 
          aria-label="Toggle Sidebar"
        >
          {(!isMobile && collapsed) ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>

        {/* LOGO */}
        <div className={styles.logoContainer}>
          <div className={styles.logoRow}>
            <div className={styles.iconWrapper}>
              <Database className={styles.logoIcon} size={20} />
            </div>
            <span className={styles.logoText}>Samurai</span>
          </div>
        </div>

        {/* USER PROFILE CARD */}
        <div className={styles.profileWrapper}>
           <div className={styles.profileCard}>
             <div className={styles.profileAvatar}>AI</div>
             <div className={styles.profileInfo}>
               <span className={styles.profileName}>Admin User</span>
               <span className={styles.profileSubtitle}>Pro Account</span>
             </div>
             <ChevronDown size={14} className={styles.profileChevron} />
           </div>
        </div>

        {/* SCROLLABLE NAV */}
        <div className={styles.scrollableNav}>
          {/* GENERAL SECTION */}
          <div className={styles.navGroup}>
            <span className={styles.groupLabel}>GENERAL</span>
            <nav className={styles.navContainer}>
              {generalItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                
                return (
                  <Link 
                    key={item.href} 
                    href={item.href} 
                    style={{ textDecoration: 'none' }}
                    onClick={() => isMobile && onClose()}
                  >
                    <div className={clsx(styles.navItem, isActive && styles.navItemActive)}>
                      <Icon className={styles.navItemIcon} size={20} />
                      <span className={styles.navText}>{t(item.labelKey)}</span>
                    </div>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* SUPPORT SECTION */}
          <div className={styles.navGroup}>
            <span className={styles.groupLabel}>SUPPORT</span>
            <nav className={styles.navContainer}>
              {supportItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link 
                    key={item.href} 
                    href={item.href} 
                    style={{ textDecoration: 'none' }}
                    onClick={() => isMobile && onClose()}
                  >
                    <div className={clsx(styles.navItem, isActive && styles.navItemActive)}>
                      <Icon className={styles.navItemIcon} size={20} />
                      <span className={styles.navText}>{t(item.labelKey)}</span>
                    </div>
                  </Link>
                );
              })}</nav>
          </div>
        </div>

      </div>
    </aside>
  );
}

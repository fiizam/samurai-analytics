"use client";

import { ReactNode, useState, useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { TopNav } from './TopNav';
import styles from './DashboardLayout.module.css';

export function DashboardLayout({ children }: { children: ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsMobile(true);
      } else {
        setIsMobile(false);
        setIsMobileMenuOpen(false);
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className={styles.layoutWrapper}>
      <Sidebar 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
        isMobile={isMobile}
        isDesktopCollapsed={isDesktopCollapsed}
        toggleDesktop={() => setIsDesktopCollapsed(!isDesktopCollapsed)}
      />
      
      {isMobile && isMobileMenuOpen && (
        <div 
          className={styles.mobileOverlay}
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <main 
        className={styles.mainContent}
        style={{ 
          marginLeft: isMobile ? '0' : (isDesktopCollapsed ? 'var(--sidebar-collapsed-width)' : 'var(--sidebar-expanded-width)')
        }}
      >
        <TopNav isMobile={isMobile} toggleSidebar={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
        <div className={styles.pageContainer}>
          {children}
        </div>
      </main>
    </div>
  );
}

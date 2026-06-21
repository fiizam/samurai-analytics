import { ReactNode } from 'react';
import styles from './ChartCard.module.css';
import clsx from 'clsx';

interface ChartCardProps {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export function ChartCard({ title, description, children, className }: ChartCardProps) {
  return (
    <div className={clsx('card', styles.card, className)}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      <div className={styles.chartWrapper}>
        {children}
      </div>
    </div>
  );
}

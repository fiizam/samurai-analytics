import { Sparkles } from 'lucide-react';
import styles from './AIInsightCard.module.css';
import clsx from 'clsx';

interface AIInsightCardProps {
  title: string;
  content: string | React.ReactNode;
  className?: string;
}

export function AIInsightCard({ title, content, className }: AIInsightCardProps) {
  return (
    <div className={clsx('card', styles.aiCard, className)}>
      <div className={styles.header}>
        <div className={styles.iconWrapper}>
          <Sparkles className={styles.icon} size={20} />
        </div>
        <h3 className={styles.title}>{title}</h3>
      </div>
      <div className={styles.content}>
        {typeof content === 'string' ? <p>{content}</p> : content}
      </div>
    </div>
  );
}

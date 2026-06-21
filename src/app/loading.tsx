import { Loader2 } from 'lucide-react';
import styles from './loading.module.css';

export default function Loading() {
  return (
    <div className={styles.loadingContainer}>
      <div className={styles.spinnerWrapper}>
        <Loader2 className={styles.spinner} size={48} />
      </div>
      <p className={styles.loadingText}>Loading Analytics...</p>
    </div>
  );
}

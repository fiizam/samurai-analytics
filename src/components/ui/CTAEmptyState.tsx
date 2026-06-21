"use client";

import { ReactNode } from 'react';
import Link from 'next/link';
import { FadeIn } from '@/components/ui/FadeIn';
import { ChevronRight } from 'lucide-react';
import styles from './CTAEmptyState.module.css';

interface CTAEmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  primaryActionLabel: string;
  primaryActionHref: string;
  secondaryActionLabel?: string;
  secondaryActionHref?: string;
}

export function CTAEmptyState({
  icon,
  title,
  description,
  primaryActionLabel,
  primaryActionHref,
  secondaryActionLabel,
  secondaryActionHref
}: CTAEmptyStateProps) {
  return (
    <FadeIn>
      <div className={styles.container}>
        <div className={styles.iconWrapper}>
          {icon}
        </div>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>{description}</p>
        
        <div className={styles.actions}>
          <Link href={primaryActionHref} className={styles.primaryBtn}>
            {primaryActionLabel} <ChevronRight size={18} />
          </Link>
          {secondaryActionLabel && secondaryActionHref && (
            <Link href={secondaryActionHref} className={styles.secondaryBtn}>
              {secondaryActionLabel}
            </Link>
          )}
        </div>
      </div>
    </FadeIn>
  );
}

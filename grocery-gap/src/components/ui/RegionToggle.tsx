"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './RegionToggle.module.css';
import { useRegion } from '../context/RegionContext';

export default function RegionToggle() {
    const pathname = usePathname();
    const { region } = useRegion();

    // Determine target path
    const isCanada = pathname?.startsWith('/ca');
    const targetPath = isCanada ? '/' : '/ca';
    const targetLabel = isCanada ? '🇺🇸 Switch to US' : '🇨🇦 Switch to Canada';

    return (
        <Link href={targetPath} className={styles.toggle} aria-label={targetLabel}>
            <span className={styles.flag}>{region.flag}</span>
            <span className={styles.label}>{region.code}</span>
            <span className={styles.arrow}>⇄</span>
        </Link>
    );
}

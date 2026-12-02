import type { ReactNode } from 'react';
import { AlertCircle } from '@untitledui/icons';
import styles from './Notice.module.scss';

export function ErrorNotice({ children }: { children: ReactNode }) {
    return (
        <p className={styles.error}>
            <AlertCircle aria-hidden="true" />
            <span>{children}</span>
        </p>
    );
}

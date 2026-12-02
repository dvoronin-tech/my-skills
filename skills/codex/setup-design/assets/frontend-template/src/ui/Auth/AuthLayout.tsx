import type { ReactNode } from 'react';
import { Cloud01 } from '@untitledui/icons';
import styles from './AuthLayout.module.scss';

interface AuthLayoutProps {
    title: string;
    children: ReactNode;
}

export function AuthLayout({ title, children }: AuthLayoutProps) {
    return (
        <main className={styles.screen}>
            <section aria-labelledby="auth-title" className={styles.panel}>
                <header className={styles.header}>
                    <span aria-hidden="true" className={styles.mark}>
                        <Cloud01 />
                    </span>
                    <h1 id="auth-title">{title}</h1>
                </header>
                {children}
            </section>
        </main>
    );
}

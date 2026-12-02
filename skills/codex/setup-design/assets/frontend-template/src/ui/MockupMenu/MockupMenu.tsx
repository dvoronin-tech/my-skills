import { ChevronDown } from '@untitledui/icons';
import styles from './MockupMenu.module.scss';

const mockups = [{ path: '/', label: 'Главная' }];

export function MockupMenu({ currentPath }: { currentPath: string }) {
    return (
        <details className={styles.menu}>
            <summary className={styles.trigger}>
                Макеты <ChevronDown aria-hidden="true" />
            </summary>
            <nav aria-label="Навигация по макетам" className={styles.links}>
                {mockups.map(({ path, label }) => (
                    <a
                        key={path}
                        href={path}
                        aria-current={path === currentPath ? 'page' : undefined}
                    >
                        {label}
                    </a>
                ))}
            </nav>
        </details>
    );
}

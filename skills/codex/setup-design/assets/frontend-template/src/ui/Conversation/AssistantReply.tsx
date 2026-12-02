import type { ReactNode } from 'react';
import styles from './Conversation.module.scss';

export function AssistantReply({ children }: { children: ReactNode }) {
    return (
        <li className={styles.assistantReply}>
            <div className={styles.assistantText}>{children}</div>
        </li>
    );
}

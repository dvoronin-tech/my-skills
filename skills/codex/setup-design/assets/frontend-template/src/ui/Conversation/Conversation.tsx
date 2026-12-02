import type { ReactNode } from 'react';
import { MessageComposer } from './MessageComposer';
import styles from './Conversation.module.scss';

export function Conversation({ children }: { children: ReactNode }) {
    return (
        <section className={styles.voicePanel} aria-label="Переписка">
            <div
                className={styles.conversation}
                aria-label="Сообщения"
                tabIndex={0}
            >
                <ol className={styles.transcripts} role="list">
                    {children}
                </ol>
            </div>
            <div className={styles.controls}>
                <MessageComposer />
            </div>
        </section>
    );
}

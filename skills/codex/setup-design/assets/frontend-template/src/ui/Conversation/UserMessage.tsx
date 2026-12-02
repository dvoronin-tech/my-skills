import styles from './Conversation.module.scss';

export function UserMessage({ text, time }: { text: string; time: string }) {
    return (
        <li className={styles.transcript}>
            <div className={styles.transcriptText}>{text}</div>
            <div className={styles.messageMeta}>
                <time>{time}</time>
                <svg
                    className={styles.saved}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    role="img"
                    aria-label="Сохранено"
                >
                    <path d="m3 12 4 4 9-9m-4 8 1 1 9-9" />
                </svg>
            </div>
        </li>
    );
}

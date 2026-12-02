import { ArrowUp, Microphone01, Paperclip } from '@untitledui/icons';
import { Button } from '@/ui/untitled-ui/components/base/buttons/button';
import styles from './Conversation.module.scss';

export function MessageComposer() {
    return (
        <div className={styles.composer}>
            <textarea
                className={styles.draft}
                aria-label="Напишите сообщение"
                placeholder="Напишите сообщение"
                rows={1}
                readOnly
            />
            <div className={styles.composerActions}>
                <Button
                    size="xs"
                    color="tertiary"
                    aria-label="Прикрепить"
                    iconLeading={Paperclip}
                />
                <Button
                    className={styles.composerVoiceButton}
                    size="xs"
                    color="tertiary"
                    aria-label="Голос"
                    iconLeading={Microphone01}
                />
                <Button
                    className={styles.sendButton}
                    size="xs"
                    aria-label="Отправить"
                    iconLeading={ArrowUp}
                    isDisabled
                />
            </div>
        </div>
    );
}

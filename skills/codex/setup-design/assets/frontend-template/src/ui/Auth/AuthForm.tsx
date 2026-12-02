import { Lock03 } from '@untitledui/icons';
import { Button } from '@/ui/untitled-ui/components/base/buttons/button';
import { Input } from '@/ui/untitled-ui/components/base/input/input';
import styles from './AuthForm.module.scss';

type AuthFormProps =
    { mode: 'login' } | { mode: 'register'; passwordHint: string };

export function AuthForm(props: AuthFormProps) {
    const isRegistration = props.mode === 'register';

    return (
        <>
            <div className={styles.form} data-auth-form>
                <Input
                    isReadOnly
                    label={
                        isRegistration
                            ? 'Имя пользователя'
                            : 'Имя пользователя или email'
                    }
                />
                {isRegistration && (
                    <Input label="Email" type="email" isReadOnly />
                )}
                <Input
                    isReadOnly
                    label="Пароль"
                    type="password"
                    icon={Lock03}
                    placeholder="••••••••••••"
                    hint={
                        props.mode === 'register'
                            ? props.passwordHint
                            : undefined
                    }
                />
                <Button>
                    {isRegistration ? 'Зарегистрироваться' : 'Войти'}
                </Button>
            </div>
            <Button
                href={isRegistration ? '/login' : '/register'}
                color="link-color"
                className={styles.alternateLink}
            >
                {isRegistration ? 'Войти' : 'Зарегистрироваться'}
            </Button>
        </>
    );
}

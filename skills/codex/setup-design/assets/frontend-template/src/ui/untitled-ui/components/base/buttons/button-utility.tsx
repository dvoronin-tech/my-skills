import type { FC, ReactNode, Ref } from 'react';
import { Button, type ButtonProps } from 'react-aria-components';
import { Tooltip } from '@/ui/untitled-ui/components/base/tooltip/tooltip';
import { cx } from '@/ui/untitled-ui/utils/cx';

interface ButtonUtilityProps extends Omit<
    ButtonProps,
    'children' | 'className'
> {
    icon: FC<{ className?: string }>;
    tooltip: string;
    badge?: ReactNode;
    className?: string;
    ref?: Ref<HTMLButtonElement>;
}

// Untitled UI's xs tertiary utility button.
export function ButtonUtility({
    icon: Icon,
    tooltip,
    badge,
    className,
    ...props
}: ButtonUtilityProps) {
    return (
        <Tooltip title={tooltip} offset={4} isDisabled={props.isDisabled}>
            <Button
                type="button"
                aria-label={tooltip}
                {...props}
                className={cx(
                    'relative inline-flex h-max cursor-pointer items-center justify-center rounded-md p-1.5 outline-focus-ring transition duration-100 ease-linear focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
                    'text-fg-quaternary hover:bg-primary_hover hover:text-fg-quaternary_hover',
                    className,
                )}
            >
                <Icon className="pointer-events-none size-4 shrink-0" />
                {badge != null && (
                    <span aria-hidden="true" className="ml-1 text-xs">
                        {badge}
                    </span>
                )}
            </Button>
        </Tooltip>
    );
}

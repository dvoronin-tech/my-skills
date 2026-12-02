import type { ReactNode } from 'react';
import {
    Menu,
    MenuItem,
    MenuTrigger,
    Popover,
    Separator,
    type MenuItemProps,
    type MenuProps,
    type PopoverProps,
} from 'react-aria-components';
import { cx } from '@/ui/untitled-ui/utils/cx';

// Untitled UI Dropdown, using the action menu variants.
function DropdownPopover(props: PopoverProps) {
    return (
        <Popover
            placement="bottom end"
            {...props}
            className={(state) =>
                cx(
                    'z-20 w-62 max-w-[calc(100vw-1.5rem)] origin-(--trigger-anchor-point) overflow-auto rounded-lg border border-secondary bg-secondary shadow-lg outline-hidden will-change-transform',
                    state.isEntering &&
                        'duration-150 ease-out animate-in fade-in placement-top:slide-in-from-bottom-0.5 placement-bottom:slide-in-from-top-0.5',
                    state.isExiting &&
                        'duration-100 ease-in animate-out fade-out placement-top:slide-out-to-bottom-0.5 placement-bottom:slide-out-to-top-0.5',
                    'motion-reduce:animate-none',
                )
            }
        />
    );
}

function DropdownMenu<T extends object>(props: MenuProps<T>) {
    return (
        <Menu
            {...props}
            className="h-min overflow-y-auto py-1 outline-hidden select-none"
        />
    );
}

function DropdownItem({
    children,
    addon,
    ...props
}: Omit<MenuItemProps, 'children'> & {
    children: ReactNode;
    addon?: string;
}) {
    return (
        <MenuItem
            {...props}
            className="group block cursor-pointer px-1.5 py-px outline-hidden"
        >
            {({ isFocused, isFocusVisible }) => (
                <div
                    className={cx(
                        'relative flex items-center rounded-md px-2.5 py-1.5 outline-focus-ring transition duration-100 ease-linear group-hover:bg-primary_hover',
                        isFocused && 'bg-primary_hover',
                        isFocusVisible && 'outline-2 -outline-offset-2',
                    )}
                >
                    <span
                        className={cx(
                            'min-w-0 grow truncate text-xs font-normal text-secondary',
                            isFocused && 'text-secondary_hover',
                        )}
                    >
                        {children}
                    </span>
                    {addon && (
                        <span className="ml-1 shrink-0 pr-1 text-xs text-quaternary">
                            {addon}
                        </span>
                    )}
                </div>
            )}
        </MenuItem>
    );
}

function DropdownSeparator() {
    return (
        <Separator className="my-1 h-px w-full border-0 bg-border-secondary" />
    );
}

export const Dropdown = {
    Root: MenuTrigger,
    Popover: DropdownPopover,
    Menu: DropdownMenu,
    Item: DropdownItem,
    Separator: DropdownSeparator,
};

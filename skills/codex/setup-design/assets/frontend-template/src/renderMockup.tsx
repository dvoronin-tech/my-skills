import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { MockupMenu } from '@/ui/MockupMenu/MockupMenu';
import './untitled-ui.css';
import './theme.scss';

export function renderMockup(page: ReactNode, path: string) {
    createRoot(document.getElementById('root')!).render(
        <>
            {page}
            <MockupMenu currentPath={path} />
        </>,
    );
}

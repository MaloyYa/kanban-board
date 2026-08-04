import { useModalStore } from '@/core/stores/useModalStore';

import { createPortal } from 'react-dom';
import { useShallow } from 'zustand/shallow';

export const Modal = () => {
    const { children, isOpen } = useModalStore(
        useShallow((state) => ({
            isOpen: state.isOpen,
            children: state.component,
        })),
    );
    const portal = document.getElementById('modal-root');

    if (!portal || !isOpen) return null;
    return createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">{children}</div>,
        portal,
    );
};

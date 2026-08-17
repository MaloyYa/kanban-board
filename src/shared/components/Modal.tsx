import { useModalStore } from '@/core/stores/useModalStore';

import { createPortal } from 'react-dom';
import { useShallow } from 'zustand/shallow';
import { motion, AnimatePresence } from 'motion/react';
import { useRef } from 'react';
import { useClickOutside } from '../hooks/useClickOutside';

export const Modal = () => {
    const { children, isOpen, setOpen } = useModalStore(
        useShallow((state) => ({
            isOpen: state.isOpen,
            children: state.component,
            setOpen: state.setOpen,
        })),
    );
    const portal = document.getElementById('modal-root');
    const variants = {
        initial: { y: 30, opacity: 0 },
        animate: { y: 0, opacity: 1 },
    };
    const overlayRef = useRef<HTMLDivElement | null>(null);
    useClickOutside({ refElement: overlayRef, onClickOutside: () => setOpen(false) });

    if (!portal || !isOpen) return null;
    return createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        variants={variants}
                        initial="initial"
                        animate="animate"
                        exit="initial"
                        className="w-full p-2 md:w-2/3"
                        transition={{ type: 'spring', duration: 0.3 }}
                        ref={overlayRef}
                    >
                        {children}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>,
        portal,
    );
};

import { useToastStore } from '@/core/stores/useToastStore';

import { useEffect } from 'react';
import { useShallow } from 'zustand/shallow';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

export const Toast = () => {
    const { message, isOpen, isSuccess, close, resetMessage } = useToastStore(
        useShallow((state) => ({
            isOpen: state.isOpen,
            close: state.closeToast,
            message: state.message,
            isSuccess: state.isSuccess,
            resetMessage: state.resetMessage,
        })),
    );
    useEffect(() => {
        if (!isOpen) return;
        const timer = setTimeout(close, 3000);

        return () => clearTimeout(timer);
    }, [close, isOpen]);

    return (
        <AnimatePresence onExitComplete={resetMessage}>
            {isOpen && (
                <motion.div
                    key="toast-notification"
                    className="relative flex flex-col items-center justify-self-center overflow-hidden rounded-xl bg-black p-2 pb-0 dark:bg-white"
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0, zIndex: 100 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ type: 'spring', duration: 0.5 }}
                >
                    <p className="message mb-2 text-sm text-white md:text-base lg:text-xl dark:text-black">{message}</p>

                    <motion.span
                        className={cn(
                            'absolute bottom-0 left-0 block h-0.5 w-full',
                            isSuccess ? 'bg-green-600' : 'bg-red-600',
                        )}
                        initial={{ width: '100%' }}
                        animate={{ width: 0 }}
                        transition={{ duration: 3, ease: 'linear' }}
                    />
                </motion.div>
            )}
        </AnimatePresence>
    );
};


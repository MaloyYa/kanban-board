import type { ReactNode } from 'react';
import { create } from 'zustand';

type TStore = {
    component: ReactNode;
    isOpen: boolean;

    setComponent: (component: ReactNode) => void;
    setOpen: (isOpen: boolean) => void;
};

export const useModalStore = create<TStore>((set) => ({
    component: null,
    isOpen: false,

    setComponent: (component: ReactNode) => set({ component }),
    setOpen: (isOpen) =>
        isOpen
            ? set({ isOpen: true })
            : set({
                  isOpen: false,
                  component: null,
              }),
}));

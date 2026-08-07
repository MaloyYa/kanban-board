import { create } from 'zustand';
type ToastStore = {
    isSuccess: boolean;
    message: string;
    isOpen: boolean;
    createToast: (isOpen: boolean, message: string, isSuccess: boolean) => void;
    closeToast: () => void;
    resetMessage: () => void;
};
const initialState: Omit<ToastStore, 'createToast' | 'closeToast' | 'resetMessage'> = {
    message: '',
    isOpen: false,
    isSuccess: false,
};
export const useToastStore = create<ToastStore>((set) => ({
    message: initialState.message,
    isOpen: initialState.isOpen,
    isSuccess: initialState.isSuccess,
    closeToast: () =>
        set({
            isOpen: initialState.isOpen,
        }),
    resetMessage: () => set({ message: '' }),
    createToast: (isOpen, message, isSuccess) => set({ isOpen, message, isSuccess }),
}));


import { create } from 'zustand';

type TQueryStore = {
    query: string;
    setQuery: (query: string) => void;
};

export const useQueryStore = create<TQueryStore>((set) => ({
    query: '',
    setQuery: (query) => set({ query }),
}));

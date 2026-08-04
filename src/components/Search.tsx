import { useQueryStore } from '@/core/stores/queryStore';
import { useDebounce } from '@/shared/hooks/useDebounce';
import { useEffect } from 'react';

type SearchProps = {
    value: string;
    setValue: (value: string) => void;
};
export const Search = ({ value, setValue }: SearchProps) => {
    const { setQuery } = useQueryStore();

    const debouncedValue = useDebounce(value, 400);

    useEffect(() => {
        setQuery(debouncedValue);
    }, [debouncedValue, setQuery]);

    return (
        <div className="flex max-h-5 max-w-60 min-w-0 items-center gap-2 rounded-full border-2 p-3.5 md:max-w-full">
            <input
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Search..."
                className="w-full min-w-0 font-light text-black placeholder:text-gray-300 focus:border-0 focus:outline-0 dark:text-white"
            />

            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="h-7.5 w-7.5 stroke-black dark:stroke-white"
            >
                <circle cx="11" cy="11" r="6"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
        </div>
    );
};

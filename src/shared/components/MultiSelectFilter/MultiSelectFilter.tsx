import type { FilterOption } from '@/shared/types/FilterOption.type';
import { CheckBox } from './CheckBox';
import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useClickOutside } from '@/shared/hooks/useClickOutside';
import { cn } from '@/lib/utils';

type MultiSelectFilterProps<T extends string | number = string | number> = {
    onToggle: (value: T) => void;
    options: FilterOption<T>[];
    activeFilters: T[];
    label: string;
};

export const MultiSelectFilter = <T extends string | number = string | number>({
    activeFilters,
    onToggle,
    options,
    label,
}: MultiSelectFilterProps<T>) => {
    const [isOpen, setOpen] = useState<boolean>(false);
    const dropDownRef = useRef<HTMLDivElement | null>(null);

    const toggleDropdown = () => {
        setOpen((prev) => !prev);
    };
    useClickOutside({
        refElement: dropDownRef,
        onClickOutside: () => setOpen(false),
    });
    return (
        <div ref={dropDownRef} className="relative z-10 min-w-25 cursor-pointer">
            <button
                className="flex w-full cursor-pointer justify-center gap-2 rounded-lg border border-black p-1 dark:border-white"
                onClick={toggleDropdown}
            >
                <span className="mr-2">{label}</span>
                <span className={cn(isOpen && 'rotate-180 transition duration-300', 'block')}>▲</span>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.ul
                        className="absolute top-full left-0 mt-1 flex w-full flex-col items-start gap-2 overflow-hidden rounded-lg border-2 border-black bg-black p-1 text-sm text-white dark:border-white dark:bg-white dark:text-black"
                        initial={{
                            opacity: 0,
                            y: -8,
                            scale: 0.98,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                        }}
                        exit={{
                            opacity: 0,
                            y: -8,
                            scale: 0.98,
                        }}
                        transition={{
                            duration: 0.18,
                            ease: 'easeOut',
                        }}
                    >
                        {options?.map((option) => {
                            const paramValue = typeof option.param === 'string' ? Number(option.param) : option.param;
                            return (
                                <CheckBox
                                    label={option.label}
                                    itemValue={option.param}
                                    onChange={(value) => {
                                        onToggle(value);
                                    }}
                                    checked={activeFilters.includes(paramValue as T)}
                                    key={String(option.param)}
                                />
                            );
                        })}
                    </motion.ul>
                )}
            </AnimatePresence>
        </div>
    );
};

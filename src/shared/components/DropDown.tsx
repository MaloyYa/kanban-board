import { useClickOutside } from '@/shared/hooks/useClickOutside';
import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { cn } from '@/lib/utils';
import type { FilterOption } from '../types/FilterOption.type';

type DropDownProps = {
    label: string;
    options: FilterOption[];
    onChange: (value: string) => void;
    className?: string;
    isAbsolute?: boolean;
    isDarkBg?: boolean;
};

export const DropDown = ({
    label,
    onChange,
    options,
    className = '',
    isAbsolute = true,
    isDarkBg = false,
}: DropDownProps) => {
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
        <div ref={dropDownRef} className="relative z-10 min-w-25 cursor-pointer text-sm md:text-base">
            <button
                className={cn(
                    'flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border p-1',
                    isDarkBg ? 'border-white dark:border-black' : 'border-black dark:border-white',
                )}
                type="button"
                onClick={(e) => {
                    e.preventDefault();
                    toggleDropdown();
                }}
            >
                <span>{label}</span>
                <span className={cn(isOpen && 'rotate-180 transition duration-300', 'block')}>▲</span>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.ul
                        className={cn(
                            isAbsolute && 'absolute top-full left-0 mt-1',
                            'flex w-full flex-col items-center gap-2 overflow-hidden',
                            'rounded-lg border-2 border-black bg-black p-1 text-white dark:border-white dark:bg-white dark:text-black',
                            className,
                        )}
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
                        {options?.map((option, index) => (
                            <motion.li
                                role="button"
                                key={option.param}
                                className="text-center text-sm leading-3 transition-transform duration-300 hover:scale-105"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                onClick={() => {
                                    onChange(option.param);
                                    setOpen(false);
                                }}
                                transition={{ delay: index * 0.05, ease: 'easeInOut' }}
                            >
                                {option.label}
                            </motion.li>
                        ))}
                    </motion.ul>
                )}
            </AnimatePresence>
        </div>
    );
};

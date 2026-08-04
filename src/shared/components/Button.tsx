import { cn } from '@/lib/utils';
import { type ButtonHTMLAttributes } from 'react';

interface IButton extends ButtonHTMLAttributes<HTMLButtonElement> {
    label: string;
    border?: boolean;
    isDarkBg?: boolean;
}

export const Button = ({ label, className = '', border = true, isDarkBg = false, ...other }: IButton) => {
    return (
        <button
            className={cn(
                'rounded-xl p-1.5 text-sm transition duration-300 hover:scale-105 hover:cursor-pointer hover:bg-black md:text-base',
                'hover:text-white dark:hover:bg-white dark:hover:text-black',
                border && 'border border-black dark:border-white',

                'disabled:bg-gray-700',
                isDarkBg ? 'border-white dark:border-black' : 'border-black dark:border-white',
                className,
            )}
            {...other}
        >
            {label}
        </button>
    );
};

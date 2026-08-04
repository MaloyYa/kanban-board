import { cn } from '@/lib/utils';
import { motion } from 'motion/react';

type StatCardProps = {
    title: string;
    statCount: number;
    bgAccentColor?: 'default' | 'green' | 'yellow' | 'blue';
    isStaticWhiteText?: boolean;
};
export const StatCard = ({ title, bgAccentColor = 'default', statCount, isStaticWhiteText = true }: StatCardProps) => {
    const bgColor = () => {
        switch (bgAccentColor) {
            case 'blue':
                return 'bg-sky-600 ';
            case 'green':
                return 'bg-green-600 ';
            case 'yellow':
                return 'bg-yellow-400 ';
            case 'default':
                return 'bg-transparent ';
        }
    };
    return (
        <motion.div
            className={cn(
                'flex flex-col gap-2.5 rounded-md border-2 p-1.5 md:gap-3.5 md:p-3.5 lg:gap-5 lg:p-5 dark:border-white',
                bgColor(),
                bgAccentColor !== 'default' && 'text-white dark:text-white',
                !isStaticWhiteText && 'text-black dark:text-white',
            )}
            initial={{ opacity: 0, translateY: '-100px' }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
            <h3 className="text-2xl font-bold">{title}</h3>
            <p className="text-[18px]">{statCount}</p>
        </motion.div>
    );
};

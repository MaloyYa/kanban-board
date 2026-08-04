import clsx from 'clsx';

type SwitchProps = {
    toggleTheme: () => void;
    isDark: boolean;
};
export const ThemeSwitch = ({ toggleTheme, isDark }: SwitchProps) => {
    return (
        <button
            onClick={toggleTheme}
            className="relative flex min-h-6 min-w-12 rounded-full border border-black bg-white p-1 transition-colors duration-500 dark:border-white dark:bg-black"
        >
            <div
                className={clsx(
                    'absolute top-0.75 h-4 w-4 justify-self-start rounded-full bg-black transition-transform dark:bg-white',
                    isDark ? 'translate-x-5.5' : 'translate-x-0',
                )}
            />
        </button>
    );
};

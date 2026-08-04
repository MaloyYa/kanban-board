import { useTheme } from '@/hooks/useTheme';
import { NavLink, useNavigate } from 'react-router';
import { ThemeSwitch } from './ThemeSwitch';
import { Search } from './Search';
import { cn } from '@/lib/utils';
import { useQueryStore } from '@/core/stores/queryStore';
import { useState } from 'react';

export const Header = () => {
    const { toggleTheme, theme } = useTheme();
    const navigate = useNavigate();
    const query = useQueryStore((s) => s.query);
    const [inputValue, setInputValue] = useState<string>(query);
    return (
        <header className="mb-10 flex min-h-16 min-w-full flex-col flex-wrap items-center justify-between gap-5 self-center bg-white text-black transition-colors duration-500 md:flex-row md:gap-7 md:px-8 lg:gap-10 lg:px-12 dark:bg-black dark:text-white">
            <img
                src="/logo.svg"
                alt="TaskFlow"
                className="hidden h-10 w-10 cursor-pointer md:block md:h-13 md:w-13 lg:h-15 lg:w-15"
                onClick={() => {
                    navigate('/');
                    setInputValue('');
                }}
            />
            <nav className="flex min-w-0 flex-1 justify-start gap-2 md:gap-7 lg:gap-10">
                <NavLink
                    to="/"
                    onClick={() => setInputValue('')}
                    className="rounded-md bg-transparent p-2 transition-colors hover:bg-black dark:hover:text-sky-500"
                >
                    {({ isActive }) => (
                        <span className={cn(isActive && 'text-blue-500', 'font-semibold')}>Дашборд</span>
                    )}
                </NavLink>

                <NavLink
                    to="projects/"
                    onClick={() => setInputValue('')}
                    className="rounded-md bg-transparent p-2 transition-colors hover:bg-black dark:hover:text-sky-500"
                >
                    {({ isActive }) => (
                        <span className={cn(isActive && 'text-blue-500', 'font-semibold')}>Проекты</span>
                    )}
                </NavLink>
            </nav>
            <div className="flex min-w-0 items-center gap-2">
                <Search value={inputValue} setValue={setInputValue} />
                <p className="hidden font-semibold md:block">Theme toggle</p>
                <ThemeSwitch isDark={theme === 'dark'} toggleTheme={toggleTheme} />
            </div>
        </header>
    );
};

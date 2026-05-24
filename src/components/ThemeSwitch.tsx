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
        className={
          isDark
            ? "absolute top-0.75 h-4 w-4 translate-x-5.5 justify-self-start rounded-full bg-black transition-transform dark:bg-white"
            : "absolute top-0.75 h-4 w-4 translate-x-0 self-end justify-self-end rounded-full bg-black transition-transform dark:bg-white"
        }
      />
    </button>
  );
};

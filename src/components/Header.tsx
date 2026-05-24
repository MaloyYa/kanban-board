import { useTheme } from "@/hooks/useTheme";
import { NavLink, useNavigate } from "react-router";
import { ThemeSwitch } from "./ThemeSwitch";
import { Search } from "./Search";

export const Header = () => {
  const { toggleTheme, theme } = useTheme();
  const navigate = useNavigate();
  return (
    <header className="mb-10 flex min-h-16 min-w-full items-center justify-between gap-5 self-center bg-white text-black transition-colors duration-500 md:gap-7 md:px-8 lg:gap-10 lg:px-12 dark:bg-black dark:text-white">
      <img
        src="/logo.svg"
        alt="TaskFlow"
        className="h-10 w-10 cursor-pointer md:h-13 md:w-13 lg:h-15 lg:w-15"
        onClick={() => navigate("/")}
      />

      <nav className="flex flex-1 justify-center gap-5 md:gap-7 lg:gap-10">
        <NavLink
          to="/"
          className="rounded-md bg-transparent p-2 transition-colors hover:bg-black dark:hover:text-sky-500"
        >
          {({ isActive }) => (
            <span className={isActive ? "text-blue-800" : ""}>Dashboard</span>
          )}
        </NavLink>

        <NavLink
          to="projects/"
          className="rounded-md bg-transparent p-2 transition-colors hover:bg-black dark:hover:text-sky-500"
        >
          {({ isActive }) => (
            <span className={isActive ? "text-blue-800" : ""}>Projects</span>
          )}
        </NavLink>
      </nav>
      <div className="flex items-center gap-2">
        <Search />
        <p className="font-semibold">Theme toggle</p>
        <ThemeSwitch isDark={theme === "dark"} toggleTheme={toggleTheme} />
      </div>
    </header>
  );
};

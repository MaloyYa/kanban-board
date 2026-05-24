// import { useDebounce } from "@/hooks/useDebounce";
import { useState } from "react";

export const Search = () => {
  const [query, setQuery] = useState<string>("");

  //   const debouncedQuery = useDebounce(query, 400);

  return (
    <div className="flex max-h-5 items-center gap-2 rounded-full border-2 p-3.5">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="font-light text-black focus:border-0 focus:outline-0 dark:text-white"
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

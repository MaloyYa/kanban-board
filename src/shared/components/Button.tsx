import { cn } from "@/lib/utils";
import { type ButtonHTMLAttributes } from "react";

interface IButton extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "className"
> {
  label: string;
  border?: boolean;
}

export const Button = ({ label, border = true, ...other }: IButton) => {
  return (
    <button
      className={cn(
        "rounded-xl p-1.5 transition duration-300 hover:scale-105 hover:cursor-pointer hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black",
        border && "border border-black dark:border-white",
        "hover::bg-gray-700 disabled:bg-gray-700",
      )}
      {...other}
    >
      {label}
    </button>
  );
};

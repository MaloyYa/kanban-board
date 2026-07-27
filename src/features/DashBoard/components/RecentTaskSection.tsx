import type { Task } from "@/core/api/apiClient";
import { TaskCard } from "./TaskCard";
import { cn } from "@/lib/utils";
type Props = {
  tasks: Task[];
};

export const RecentTaskSection = ({ tasks = [] }: Props) => {
  return (
    <section className="px-2 md:px-6 lg:px-10">
      <h2
        className={cn(
          "mb-5 pl-4 text-2xl font-bold dark:text-white",
          !!tasks.length == false && "flex w-full justify-center",
        )}
      >
        {tasks.length !== 0 ? "Recent Tasks" : "Tasks not found"}
      </h2>
      <div className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-3">
        {tasks.map((task) => (
          <TaskCard key={task.id} {...task} />
        ))}
      </div>
    </section>
  );
};

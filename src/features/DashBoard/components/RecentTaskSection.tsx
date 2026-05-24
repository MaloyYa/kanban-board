import type { Task } from "@/core/apiClient";
import { TaskCard } from "./TaskCard";
type Props = {
  tasks: Task[];
};

export const RecentTaskSection = ({ tasks = [] }: Props) => {
  if (tasks.length) {
    return (
      <section className="px-2 md:px-6 lg:px-10">
        <h2 className="">RecentTaskSection</h2>
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-3">
          {tasks.map((task) => (
            <TaskCard key={task.id} {...task} />
          ))}
        </div>
      </section>
    );
  }
};

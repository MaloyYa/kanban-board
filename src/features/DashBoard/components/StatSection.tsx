import type { Task } from "@/core/api/apiClient";
import { StatCard } from "./StatCard";
type StatSectionType = {
  tasks: Task[];
};
export const StatSection = ({ tasks }: StatSectionType) => {
  const activeTasks: Task[] = tasks.filter((task) => task.status === "active");
  const archivedTasks: Task[] = tasks.filter(
    (task) => task.status === "archived",
  );
  const completedTasks: Task[] = tasks.filter(
    (task) => task.status == "completed",
  );

  return (
    <section className="mb-10 grid grid-cols-1 gap-4 px-2 md:grid-cols-2 md:px-6 lg:grid-cols-4 lg:px-10">
      <StatCard
        statCount={tasks.length}
        title="Total tasks"
        isStaticWhiteText={false}
      />
      <StatCard
        statCount={activeTasks.length}
        title="Active"
        bgAccentColor="blue"
      />
      <StatCard
        statCount={archivedTasks.length}
        title="Archived"
        bgAccentColor="yellow"
      />
      <StatCard
        statCount={completedTasks.length}
        title="Completed"
        bgAccentColor="green"
      />
    </section>
  );
};

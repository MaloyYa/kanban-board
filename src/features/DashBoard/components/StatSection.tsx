import type { Task } from "@/core/apiClient";
import { StatCard } from "./StatCard";
type StatSectionType = {
  tasks: Task[];
};
export const StatSection = ({ tasks }: StatSectionType) => {
  const inProgressTasks: Task[] = tasks.filter(
    (task) => task.status === "in-progress",
  );
  const reviewedTasks: Task[] = tasks.filter(
    (task) => task.status === "review",
  );
  const creticalTasks: Task[] = tasks.filter(
    (task) => task.priority == "critical",
  );
  if (!tasks.length) {
    return (
      <section>
        <p>Don't have tasks</p>
      </section>
    );
  }
  return (
    <section className="grid grid-cols-1 gap-4 px-2 md:grid-cols-2 md:px-6 lg:grid-cols-4 lg:px-10">
      <StatCard statCount={tasks.length} title="Total tasks" />
      <StatCard
        statCount={inProgressTasks.length}
        title="In progress"
        bgAccentColor="blue"
      />
      <StatCard
        statCount={reviewedTasks.length}
        title="Review"
        bgAccentColor="yellow"
      />
      <StatCard
        statCount={creticalTasks.length}
        title="Critical"
        bgAccentColor="red"
      />
    </section>
  );
};

import { RecentTaskSection } from "./components/RecentTaskSection";
import { StatSection } from "./components/StatSection";
import { useTasks } from "./hooks/useTasks";

export const DashBoard = () => {
  const { data: tasks } = useTasks();
  return (
    <>
      <StatSection tasks={tasks ?? []} />

      <RecentTaskSection tasks={tasks ?? []} />
    </>
  );
};

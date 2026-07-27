import { useQueryStore } from "@/core/stores/queryStore";
import { RecentTaskSection } from "./components/RecentTaskSection";
import { StatSection } from "./components/StatSection";
import { useTasks } from "../../hooks/useTasks";
import { useTaskStats } from "../../hooks/useTaskStats";

export const DashBoard = () => {
  const query = useQueryStore((s) => s.query);
  const { data: tasks } = useTasks(query);
  const { data: statsTasks } = useTaskStats();
  return (
    <>
      <StatSection tasks={statsTasks ?? []} />

      <RecentTaskSection tasks={tasks ?? []} />
    </>
  );
};

import { getAllTasks } from "@/core/tasksApi";
import { useQuery } from "@tanstack/react-query";

export const useTasks = () => {
  return useQuery({
    queryKey: ["tasks"],
    queryFn: getAllTasks,
    staleTime: 5 * 60 * 1000,
  });
};

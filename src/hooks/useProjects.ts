import { getAllProjects } from "@/core/api/projectsApi";
import { useQuery } from "@tanstack/react-query";

export const useProjects = () => {
  return useQuery({
    queryKey: ["projects"],
    queryFn: getAllProjects,
    staleTime: 5 * 60 * 1000,
  });
};

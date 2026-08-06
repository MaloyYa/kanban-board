import { apiClient, type Project } from '@/core/api/apiClient';
import { useQuery } from '@tanstack/react-query';

export const useProject = (param: number | string) => {
    return useQuery({
        queryKey: ['projects', param],
        queryFn: async () => {
            const nameParam = typeof param === 'number' ? 'id' : 'title:include';
            if (nameParam === 'title:include') {
                const { data: project } = await apiClient.get<Project | null>(`/projects?${nameParam}=${param}`);
                return project;
            } else {
                const { data: project } = await apiClient.get<Project | null>(`/projects/${param}`);
                return project;
            }
        },
        enabled: !!param,
        staleTime: 60_000 * 5,
    });
};

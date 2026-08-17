import { apiClient, type Task } from '@/core/api/apiClient';
import { useQuery } from '@tanstack/react-query';

export const useTasksByProjectId = (id: string) =>
    useQuery({
        queryKey: ['tasks', id],
        queryFn: async () => {
            const { data: tasks } = await apiClient.get<Task[]>(`tasks?_where={"projectId":{"eq":"${id}"}}`);
            return tasks;
        },
        staleTime: 1_000 * 60 * 5,
    });


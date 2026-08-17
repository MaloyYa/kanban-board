import { apiClient, type Task } from '@/core/api/apiClient';
import { useQuery } from '@tanstack/react-query';

export const useDetailTask = (id: string) => {
    return useQuery({
        queryKey: ['task', id],
        queryFn: async () => {
            const { data: task } = await apiClient.get<Task>(`tasks?_where={"projectId":{"eq":"${id}"}}`);
            return task;
        },
        staleTime: 5 * 1000 * 60,
    });
};

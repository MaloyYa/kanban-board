import { apiClient, type Task } from '@/core/api/apiClient';
import { useQuery } from '@tanstack/react-query';

export const useDetailTask = (id: number | string) => {
    return useQuery({
        queryKey: ['task', id],
        queryFn: async () => {
            const { data: task } = await apiClient.get<Task>(`/tasks/${id}`);
            return task;
        },
        staleTime: 5 * 1000 * 60,
    });
};

import { getAllTasks } from '@/core/api/tasksApi';
import { keepPreviousData, useQuery } from '@tanstack/react-query';

export const useTasks = (query?: string) => {
    return useQuery({
        queryKey: ['tasks', query],
        queryFn: () => getAllTasks(query),
        staleTime: 5 * 60 * 1000,
        placeholderData: keepPreviousData,
    });
};

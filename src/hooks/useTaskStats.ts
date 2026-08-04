import { getAllTasks } from '@/core/api/tasksApi';
import { useQuery } from '@tanstack/react-query';

export const useTaskStats = () => {
    return useQuery({
        queryKey: ['taskStats'],
        queryFn: () => getAllTasks(''),
        staleTime: 5 * 60 * 1000,
    });
};

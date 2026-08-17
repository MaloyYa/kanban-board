import { apiClient, type Task } from '@/core/api/apiClient';
import { useMutation } from '@tanstack/react-query';

export const useCreateTask = () => {
    return useMutation({
        mutationKey: ['tasks'],
        mutationFn: async (task: Omit<Task, 'id'>) => {
            const { data: createdTask } = await apiClient.post<Task>('/tasks', task);
            return createdTask;
        },
    });
};


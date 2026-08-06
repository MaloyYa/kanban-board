import { apiClient } from '@/core/api/apiClient';
import type { TOutputForm } from '@/features/TaskDetails/components/EditTask/resolver/FormEditTaskScheme';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useEditTask = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, task }: { id: number; task: TOutputForm }) =>
            apiClient.patch<TOutputForm>(`/tasks/${id}`, task),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tasks'] }),
    });
};


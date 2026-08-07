import { apiClient } from '@/core/api/apiClient';
import type { TOutputForm } from '@/features/TaskDetails/components/EditTask/resolver/FormEditTaskScheme';
import { useMutation } from '@tanstack/react-query';

export const useEditTask = () => {
    return useMutation({
        mutationFn: ({ id, task }: { id: number; task: TOutputForm }) =>
            apiClient.patch<TOutputForm>(`/tasks/${id}`, task),
    });
};


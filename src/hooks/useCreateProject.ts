import { apiClient, type Project } from '@/core/api/apiClient';
import { useMutation } from '@tanstack/react-query';

export const useCreateProject = () =>
    useMutation({
        mutationFn: async (project: Omit<Project, 'id'>) => {
            const { data } = await apiClient.post<Project>('/projects', project);
            return data;
        },
    });


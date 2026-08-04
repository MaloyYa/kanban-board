import { getProjectsByPagination } from '@/core/api/projectsApi';
import { keepPreviousData, useQuery } from '@tanstack/react-query';

export const useProjects = (
    page: number = 1,
    per_page: number = 5,
    status: string = 'all',
    sortBy: string = 'default',
) => {
    return useQuery({
        queryKey: ['projects', page, per_page, status, sortBy],
        queryFn: () => getProjectsByPagination(page, per_page, status, sortBy),
        staleTime: 5 * 60 * 1000,
        placeholderData: keepPreviousData,
    });
};

import { getAllTags } from '@/core/api/tagsApi';
import { useQuery } from '@tanstack/react-query';

export const useTags = () => {
    return useQuery({
        queryKey: ['tags'],
        queryFn: getAllTags,
        staleTime: 5 * 60 * 1000,
    });
};

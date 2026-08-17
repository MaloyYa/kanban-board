import { apiClient, type Comment } from '@/core/api/apiClient';
import { useQuery } from '@tanstack/react-query';

export const useComments = (taskId: string) =>
    useQuery({
        queryKey: ['comments', taskId],
        queryFn: async () => {
            const { data: comments } = await apiClient.get<Comment[] | null>(`/comments?taskId=${taskId}`);
            return comments;
        },
    });

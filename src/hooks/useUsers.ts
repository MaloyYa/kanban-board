import { apiClient } from '@/core/api/apiClient';
import type { User } from '@/shared/types/User.type';
import { useQuery } from '@tanstack/react-query';

export const useUsers = () => {
    return useQuery({
        queryKey: ['users'],
        queryFn: async () => {
            const { data: users } = await apiClient.get<User[] | null>('/users');
            return users;
        },
        staleTime: 1000 * 60 * 5,
    });
};

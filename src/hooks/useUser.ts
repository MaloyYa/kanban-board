import { apiClient } from '@/core/api/apiClient';
import type { User } from '@/shared/types/User.type';
import { useQuery } from '@tanstack/react-query';

export const useUser = (param: number | string, nameParam: 'id' | 'name') => {
    return useQuery({
        queryKey: ['users', param],
        queryFn: async () => {
            const Param = nameParam === 'id' ? 'id' : 'name';
            if (Param === 'name') {
                const { data: user } = await apiClient.get<User | null>(`/users?${nameParam}=${param}`);
                return user;
            } else {
                const { data: user } = await apiClient.get<User | null>(`/users/${param}`);
                return user;
            }
        },
        enabled: !!param,
    });
};

import { apiClient, type Tag } from './apiClient';

export const getTagById = async (id: number) => {
    const { data } = await apiClient.get<Tag>(`/tags/${id}`);
    return data;
};
export const getAllTags = async () => {
    const { data } = await apiClient.get<Tag[]>('/tags');
    return data;
};

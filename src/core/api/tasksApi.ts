import { apiClient, type Task } from './apiClient';

export const getAllTasks = async (searchQuery?: string) => {
    let url = '/tasks?';

    if (searchQuery && searchQuery.trim()) {
        url += `title:contains=${searchQuery}`;
    }

    const { data } = await apiClient.get<Task[]>(url);

    return data;
};
export const getTaskById = async ({ id }: Pick<Task, 'id'>) => {
    const { data } = await apiClient.get<Task>(`/tasks/${id}`);
    return data;
};
export const getTasksByTitle = async ({ title }: Pick<Task, 'title'>) => {
    const { data } = await apiClient.get<Task[]>(`/tasks?title_like=${title}`);
    return data;
};
export const getTasksByProjectId = async ({ projectId }: Pick<Task, 'projectId'>) => {
    const { data } = await apiClient.get<Task[]>(`/tasks?projectId=${projectId}`);
    return data;
};
export const createTask = async (task: Omit<Task, 'id'>) => {
    const response = await apiClient.post<Omit<Task, 'id'>>('/tasks', task);
    return response.data;
};
export const updateTask = async (task: Task) => {
    const response = await apiClient.put<Task>(`/tasks/${task.id}`, task);
    return response.data;
};
export const deleteTask = async ({ id }: Pick<Task, 'id'>) => {
    const { data } = await apiClient.delete(`/tasks/${id}`);
    return data;
};

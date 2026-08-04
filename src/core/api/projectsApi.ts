import { apiClient, type Project, type ResponseByPagination } from './apiClient';

export const getProjectsByPagination = async (
    page: number,
    per_page: number = 5,
    status: string = 'all',
    sortBy: string = 'default',
) => {
    const searchParams = new URLSearchParams({
        _page: String(page),
        _per_page: String(per_page),
    });
    if (status !== 'all') searchParams.append('status', status);
    if (sortBy !== 'default') {
        if (sortBy === 'newest') {
            searchParams.append('_sort', '-createdAt');
        } else {
            searchParams.append('_sort', 'createdAt');
        }
    }

    const { data } = await apiClient.get<ResponseByPagination<Project>>(`/projects?${searchParams.toString()}`);
    return data;
};

export const getProjectsById = async ({ id }: Pick<Project, 'id'>) => {
    const { data } = await apiClient.get<Project>(`/projects/${id}`);
    return data;
};

export const createProject = async (project: Omit<Project, 'id'>) => {
    const response = await apiClient.post<Omit<Project, 'id'>>('/projects', project);
    return response.data;
};

export const updateProject = async (project: Project) => {
    const response = await apiClient.put<Project>(`/projects/${project.id}`, project);
    return response.data;
};

export const deleteProject = async ({ id }: Pick<Project, 'id'>) => {
    const response = await apiClient.delete(`/projects/${id}`);
    return response.data;
};

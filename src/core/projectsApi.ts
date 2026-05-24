import { apiClient, type Project } from "./apiClient";

export const getAllProjects = async () => {
  const { data } = await apiClient.get<Project[]>("/projects");
  return data;
};
export const getProjectsById = async ({ id }: Pick<Project, "id">) => {
  const { data } = await apiClient.get<Project>(`/projects/${id}`);
  return data;
};
export const createProject = async (project: Omit<Project, "id">) => {
  const response = await apiClient.post<Omit<Project, "id">>(
    "/projects",
    project,
  );
  return response.data;
};
export const updateProject = async (project: Project) => {
  const response = await apiClient.put<Project>(
    `/projects/${project.id}`,
    project,
  );
  return response.data;
};
export const deleteProject = async ({ id }: Pick<Project, "id">) => {
  const response = await apiClient.delete(`/projects/${id}`);
  return response.data;
};

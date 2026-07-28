import axios from "axios";

export const apiClient = axios.create({
  baseURL: "http://localhost:3001",
  headers: {
    "Content-Type": "application/json",
  },
});
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response?.status, error.message);
    return Promise.reject(error);
  },
);

export type Project = {
  id: number;
  title: string;
  description: string;
  status: "active" | "completed" | "archived";
  ownerId: number;
  createdAt: string;
};
export type Task = Project & {
  priority: "low" | "medium" | "high" | "critical";
  projectId: number;
  assigneeId: number;
  tagIds: number[];
  dueDate: string;
};
export type Tag = {
  id: number;
  name: string;
  color: string;
};
export type ResponseByPagination<T> = {
  first: number;
  prev: number | null;
  next: number | null;
  last: number;
  pages: number;
  items: number;
  data: T[];
};

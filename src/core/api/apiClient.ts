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
  status: "in-progress" | "review" | "done";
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

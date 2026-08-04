import axios from 'axios';

export const apiClient = axios.create({
    baseURL: 'http://localhost:3001',
    headers: {
        'Content-Type': 'application/json',
    },
});
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error('API Error:', error.response?.status, error.message);
        return Promise.reject(error);
    },
);

export type Project = {
    id: number;
    title: string;
    description: string;
    status: 'active' | 'completed' | 'archived';
    ownerId: number;
    createdAt: string;
};
export type Task = Omit<Project, 'status' | 'ownerId'> & {
    priority: 'low' | 'medium' | 'high' | 'critical';
    status: 'active' | 'archived' | 'review' | 'completed';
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
export type Comment = {
    id: number;
    taskId: number;
    userId: number;
    text: string;
    createdAt: string;
};

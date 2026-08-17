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
    id: string;
    title: string;
    description: string;
    status: 'active' | 'completed' | 'archived';
    ownerId: string;
    createdAt: string;
};
export type Task = Omit<Project, 'status' | 'ownerId'> & {
    priority: 'low' | 'medium' | 'high' | 'critical';
    status: 'active' | 'archived' | 'review' | 'completed';
    projectId: string;
    assigneeId: string;
    tagIds: (string | number)[];
    dueDate: string;
};
export type Tag = {
    id: string;
    name: string;
    color: string;
};
export type Comment = {
    id: string;
    taskId: string;
    userId: string;
    text: string;
    createdAt: string;
};

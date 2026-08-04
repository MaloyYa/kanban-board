import { createBrowserRouter } from 'react-router';

import { ProjectsPage } from '../pages/ProjectsPage';

import { DashBoard } from '@/features/DashBoard/DashBoard';

import { ProjectDetailPage } from '@/pages/ProjectDetailPage';
import { TaskDetailPage } from '@/pages/TaskDetailPage';
import Layout from '@/pages/Layout';

export const router = createBrowserRouter([
    {
        path: '/',
        Component: Layout,
        children: [
            {
                index: true,
                Component: DashBoard,
            },
            {
                path: 'projects',
                Component: ProjectsPage,
            },
            {
                path: 'projects/:projectId',
                Component: ProjectDetailPage,
            },
            {
                path: 'tasks/:id',
                Component: TaskDetailPage,
            },
        ],
    },
]);

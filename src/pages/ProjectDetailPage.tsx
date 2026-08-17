import { apiClient, type Task } from '@/core/api/apiClient';
import { useModalStore } from '@/core/stores/useModalStore';
import { CreateTaskForm, ProjectHeader } from '@/features/KanbanProject';
import { KanbanColumn } from '@/features/KanbanProject/KanbanColumn';

import { useProject } from '@/hooks/useProject';

import { useTasksByProjectId } from '@/hooks/useTasksByProjectId';
import { useUser } from '@/hooks/useUser';
import { useUsers } from '@/hooks/useUsers';
import { Button } from '@/shared/components/Button';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useMemo } from 'react';

import { useParams } from 'react-router';
import { useShallow } from 'zustand/shallow';

export const ProjectDetailPage = () => {
    const params = useParams<{ projectId: string }>();
    const { data: project } = useProject(params.projectId ?? '', 'id');
    const { data: user } = useUser(project?.ownerId ?? '', 'id');
    const { data: users } = useUsers();
    const queryClient = useQueryClient();
    const { mutate } = useMutation({
        mutationFn: async ({ id, newStatus }: { id: string; newStatus: Task['status'] }) => {
            const { data: task } = await apiClient.patch<Task>(`tasks/${id}`, { status: newStatus });
            return task;
        },
    });
    const { setOpen, setComponent } = useModalStore(
        useShallow((state) => ({
            setOpen: state.setOpen,
            setComponent: state.setComponent,
        })),
    );
    const { data: initialTasks } = useTasksByProjectId(params.projectId!);

    const activeTasks = useMemo(() => {
        if (initialTasks) return initialTasks.filter((task) => task.status === 'active');
    }, [initialTasks]);
    const reviewedTasks = useMemo(() => {
        if (initialTasks) return initialTasks.filter((task) => task.status === 'review');
    }, [initialTasks]);
    const archivedTasks = useMemo(() => {
        if (initialTasks) return initialTasks.filter((task) => task.status === 'archived');
    }, [initialTasks]);
    const completedTasks = useMemo(() => {
        if (initialTasks) return initialTasks.filter((task) => task.status === 'completed');
    }, [initialTasks]);

    const openCreateTask = (status?: Task['status']) => {
        if (project) {
            setOpen(true);
            setComponent(<CreateTaskForm onClose={() => setOpen(false)} idProject={project?.id} status={status} />);
        }
    };
    //функции для карточки (draggable)
    const handleDragStart = (event: React.DragEvent<HTMLDivElement>, taskId: string) => {
        event.dataTransfer.setData('text/plain', taskId);
        event.currentTarget.classList.add('opacity-50');
    };
    const handleDragEnd = (event: React.DragEvent<HTMLDivElement>) => {
        event.currentTarget.classList.remove('opacity-50');
    };
    //функции для колонки (droppable)
    const handleDragEnter = (event: React.DragEvent<HTMLDivElement>) => {
        event.currentTarget.classList.add('border-green-600');
        event.currentTarget.classList.add('bg-green-100');
    };
    const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
        event.currentTarget.classList.remove('border-green-600');
        event.currentTarget.classList.remove('bg-green-100');
    };
    const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
    };
    const handleOnDrop = (event: React.DragEvent<HTMLDivElement>, status: Task['status']) => {
        const taskId = event.dataTransfer.getData('text/plain');

        const task = initialTasks?.find((task) => String(task.id) === taskId);
        if (task && task.status !== status) {
            mutate(
                { id: taskId, newStatus: status },
                {
                    onSuccess: () => {
                        queryClient.invalidateQueries({ queryKey: ['tasks'] });
                    },
                },
            );
        }
        event.currentTarget.classList.remove('border-green-600');
        event.currentTarget.classList.remove('bg-green-100');
    };

    if (project) {
        return (
            <div className="flex flex-col gap-4.5 px-2.5 text-black md:px-5 dark:text-white">
                <ProjectHeader
                    title={project?.title}
                    createdAt={project?.createdAt.slice(0, 10)}
                    description={project?.description}
                    ownerName={user?.name}
                    status={project?.status}
                />
                <Button
                    label="+ Добавить задачу"
                    className="mb-4.5 self-start rounded-md border-none bg-sky-500 text-white"
                    onClick={() => openCreateTask()}
                />
                <div className="grid grid-cols-4 gap-x-2.5">
                    <KanbanColumn
                        createTask={openCreateTask}
                        status="active"
                        tasks={activeTasks ?? []}
                        onDragStart={handleDragStart}
                        onDragEnd={handleDragEnd}
                        onDragOver={handleDragOver}
                        onDrop={handleOnDrop}
                        onDragEnter={handleDragEnter}
                        onDragLeave={handleDragLeave}
                        users={users ?? []}
                    />
                    <KanbanColumn
                        createTask={openCreateTask}
                        status="review"
                        tasks={reviewedTasks ?? []}
                        onDragStart={handleDragStart}
                        onDragEnd={handleDragEnd}
                        onDragOver={handleDragOver}
                        onDrop={handleOnDrop}
                        onDragEnter={handleDragEnter}
                        onDragLeave={handleDragLeave}
                        users={users ?? []}
                    />
                    <KanbanColumn
                        createTask={openCreateTask}
                        status="completed"
                        tasks={completedTasks ?? []}
                        onDragStart={handleDragStart}
                        onDragEnd={handleDragEnd}
                        onDragOver={handleDragOver}
                        onDrop={handleOnDrop}
                        onDragEnter={handleDragEnter}
                        onDragLeave={handleDragLeave}
                        users={users ?? []}
                    />
                    <KanbanColumn
                        createTask={openCreateTask}
                        status="archived"
                        tasks={archivedTasks ?? []}
                        onDragStart={handleDragStart}
                        onDragEnd={handleDragEnd}
                        onDragOver={handleDragOver}
                        onDrop={handleOnDrop}
                        onDragEnter={handleDragEnter}
                        onDragLeave={handleDragLeave}
                        users={users ?? []}
                    />
                </div>
            </div>
        );
    }
};

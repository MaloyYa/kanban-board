import { Comments } from '@/features/TaskDetails/components/Comments';
import { TaskDescription } from '@/features/TaskDetails/components/TaskDescription';
import { TaskHeader } from '@/features/TaskDetails/components/TaskHeader';
import { TaskStat } from '@/features/TaskDetails/components/TaskStat';
import { Button } from '@/shared/components/Button';

import { useComments } from '@/hooks/useComments';
import { useDeleteTask } from '@/hooks/useDeleteTask';
import { useDetailTask } from '@/hooks/useDetailTask';
import { useProject } from '@/hooks/useProject';
import { useTags } from '@/hooks/useTags';
import { useUser } from '@/hooks/useUser';
import { useUsers } from '@/hooks/useUsers';

import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useShallow } from 'zustand/shallow';
import { useModalStore } from '@/core/stores/useModalStore';
import { EditTask } from '@/features/TaskDetails/components/EditTask';

export const TaskDetailPage = () => {
    const param = useParams<{ id: string }>();
    const taskId = Number(param.id);
    const { data: task } = useDetailTask(taskId);
    const { data: tags } = useTags();
    const { data: user } = useUser(task?.assigneeId ?? '');
    const { data: project } = useProject(task?.projectId ?? '');
    const { data: comments } = useComments(taskId);
    const { data: users } = useUsers();
    const navigate = useNavigate();
    const { mutate } = useDeleteTask();

    const { setComponent, setIsOpen } = useModalStore(
        useShallow((state) => ({
            setIsOpen: state.setOpen,
            setComponent: state.setComponent,
        })),
    );

    const openEditTaskModal = () => {
        if (!task || !users) return;
        setComponent(
            <EditTask
                initialTaskState={{
                    createdAt: task?.createdAt,
                    description: task?.description,
                    dueDate: task?.dueDate,
                    id: task?.id,
                    priority: task?.priority,
                    status: task?.status,
                    title: task?.title,
                }}
                initialUserId={task.assigneeId}
                users={users}
            />,
        );

        setIsOpen(true);
    };

    const deleteTask = () => {
        mutate(taskId, {
            onSuccess: () => {
                navigate(-1);
            },
        });
    };

    const filteredUsers = useMemo(() => {
        if (!users || !comments) {
            return [];
        }
        return users.filter((user) => comments.some((comment) => Number(comment.userId) === Number(user.id)));
    }, [comments, users]);

    const dueDate = task?.dueDate ? new Date(task?.dueDate).toLocaleDateString() : 'Не найдено';

    const createdAt = task?.createdAt ? new Date(task?.createdAt).toLocaleDateString() : 'Не найдено';

    const taskTags = useMemo(() => {
        if (!tags || !task || !task.tagIds) {
            return [];
        }
        return tags.filter((tag) => task.tagIds.includes(+tag.id));
    }, [tags, task]);

    return (
        <div className="wrapper flex w-full flex-col gap-5 px-2.5 text-black md:gap-10 md:px-8 lg:gap-12 lg:px-12 dark:text-white">
            <Button
                onClick={() => window.history.back()}
                label="← Назад"
                role="button"
                aria-label="Назад"
                className="max-w-20 border-0 hover:bg-transparent hover:text-blue-500 hover:underline dark:hover:bg-transparent dark:hover:text-blue-400"
            />

            <TaskHeader taskTitle={task?.title || ''} deleteTask={deleteTask} editTask={openEditTaskModal} />

            <div className="grid-cols md:grid-cols grid w-full grid-cols-1 gap-y-2.5 md:grid-cols-[60%_40%]">
                <div className="flex flex-col gap-5 md:pl-5.5">
                    <TaskStat taskTags={taskTags || []} priority={task?.priority ?? ''} status={task?.status ?? ''} />
                    <TaskDescription
                        assigned={user?.name ?? ''}
                        createdAt={createdAt}
                        description={task?.description ?? ''}
                        dueDate={dueDate}
                        projectName={project?.title ?? ''}
                    />
                </div>
                <Comments comments={comments || []} users={filteredUsers} />
            </div>
        </div>
    );
};

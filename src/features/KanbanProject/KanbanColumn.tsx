import type { Task } from '@/core/api/apiClient';
import { Button } from '@/shared/components/Button';
import { TASK_STATUS_LABELS } from '@/shared/types/StatusMaps.type';
import type React from 'react';
import { KanbanTask } from './KanbanTask';
import type { User } from '@/shared/types/User.type';

type KanbanColumnProps = {
    tasks: Task[];
    status: Task['status'];
    users: User[];
    onDragOver: (e: React.DragEvent<HTMLDivElement>) => void;
    onDragEnter: (e: React.DragEvent<HTMLDivElement>) => void;
    onDragLeave: (e: React.DragEvent<HTMLDivElement>) => void;
    onDrop: (e: React.DragEvent<HTMLDivElement>, targetStatus: Task['status']) => void;
    onDragStart: (e: React.DragEvent<HTMLDivElement>, taskId: string) => void;
    onDragEnd: (e: React.DragEvent<HTMLDivElement>) => void;
    createTask: (status: Task['status']) => void;
};

export const KanbanColumn = ({
    tasks,
    status,
    users,
    onDragStart,
    onDragEnd,
    onDragEnter,
    onDragLeave,
    onDragOver,
    onDrop,
    createTask,
}: KanbanColumnProps) => {
    return (
        <div
            className="flex flex-col items-center gap-y-4.5 rounded-lg border-2 border-black p-2 dark:border-white"
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDragEnter={onDragEnter}
            onDrop={(e) => onDrop(e, status)}
        >
            <div className="flex w-full flex-col items-center">
                <p className="text-2xl font-semibold">{TASK_STATUS_LABELS[status]}</p>
                <hr className="h-0\.5 mb-2.5 w-full bg-black" />
            </div>
            <ul className="mb-5 flex w-full flex-col items-center gap-4">
                {tasks &&
                    tasks.map((task) => (
                        <KanbanTask
                            task={task}
                            assigner={
                                users?.find((user) => String(user.id) === String(task.assigneeId))?.name ?? 'Не найден'
                            }
                            key={task.id}
                            onDragStart={onDragStart}
                            onDragEnd={onDragEnd}
                        />
                    ))}
            </ul>
            <Button
                label="+ Создать задачу"
                onClick={() => createTask(status)}
                className="justify-self-end border-none"
            />
        </div>
    );
};


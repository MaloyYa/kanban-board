import type { Tag, Task } from '@/core/api/apiClient';
import { TASK_PRIORITY_LABELS, TASK_STATUS_LABELS } from '@/shared/types/StatusMaps.type';

type TaskStatProps = {
    priority: Task['priority'] | '';
    status: Task['status'] | '';
    taskTags: Tag[];
};

export const TaskStat = ({ priority, status, taskTags }: TaskStatProps) => {
    return (
        <div className="flex flex-wrap items-center gap-3">
            <div className="flex gap-3">
                <p className="text-lg font-semibold">
                    Приоритет:{' '}
                    <span className="text-base font-normal">
                        {priority ? TASK_PRIORITY_LABELS[priority] : 'Не указан'}
                    </span>
                </p>
                <p className="text-lg font-semibold">
                    Статус:{' '}
                    <span className="text-base font-normal">{status ? TASK_STATUS_LABELS[status] : 'Не указан'}</span>
                </p>
            </div>
            {taskTags.length > 0 && (
                <ul className="flex flex-wrap items-center gap-3">
                    {taskTags.map((task) => (
                        <li key={task.id}>
                            <p className="flex items-center">
                                <span
                                    className="mr-1.25 inline-block h-2 w-2 rounded-full"
                                    style={{
                                        backgroundColor: task.color,
                                    }}
                                />
                                {task.name}
                            </p>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

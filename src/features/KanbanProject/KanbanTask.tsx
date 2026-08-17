import type { Task } from '@/core/api/apiClient';
import { cn } from '@/lib/utils';
import { TASK_PRIORITY_LABELS } from '@/shared/types/StatusMaps.type';

type KanbanTaskProps = {
    task: Task;
    assigner: string;
    onDragStart: (e: React.DragEvent<HTMLDivElement>, taskId: string) => void;
    onDragEnd: (e: React.DragEvent<HTMLDivElement>) => void;
};
const selectColorIndicator = (status: Task['priority']): string => {
    switch (status) {
        case 'critical':
            return 'bg-red-600';
        case 'high':
            return 'bg-orange-600';
        case 'medium':
            return 'bg-yellow-600';
        case 'low':
            return 'bg-green-400';
    }
};
export const KanbanTask = ({ task, onDragStart, onDragEnd, assigner }: KanbanTaskProps) => {
    return (
        <div
            className="flex w-full cursor-grab flex-col items-start gap-2 rounded-md border border-black p-2 dark:border-white"
            draggable="true"
            onDragStart={(e) => onDragStart(e, task.id.toString())}
            onDragEnd={onDragEnd}
        >
            <p className="self-center text-2xl">...</p>
            <div className="flex flex-col gap-1 break-all">
                <p className="mb-3 self-center font-semibold">{task.title}</p>
                <p>{task.description}</p>
                <p className="flex items-center gap-2">
                    <span className={cn('block h-3 w-3 rounded-full', selectColorIndicator(task.priority))} />
                    {TASK_PRIORITY_LABELS[task.priority]}
                </p>
                <p>
                    <span className="font-semibold">Дедлайн:</span> {task.dueDate.slice(0, 10)}
                </p>
                <p>
                    <span className="mr-2 font-semibold">Ответственный:</span>
                    {assigner}
                </p>
            </div>
        </div>
    );
};


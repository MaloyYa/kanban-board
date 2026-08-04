import type { Task } from '@/core/api/apiClient';
import type { FilterOption } from './FilterOption.type';

export const TASK_STATUS_LABELS = {
    active: 'Активные',
    completed: 'Завершенные',
    archived: 'В архиве',
    review: 'На рассмотрении',
    all: 'Все',
} satisfies Record<Task['status'] | 'all', string>;

export const statusOptionsMapped: FilterOption<Task['status'] | 'all'>[] = Object.entries(TASK_STATUS_LABELS).map(
    ([param, label]) => ({
        param: param as Task['status'] | 'all',
        label,
    }),
);

export const TASK_PRIORITY_LABELS = {
    low: 'Низкий',
    medium: 'Средний',
    high: 'Высокий',
    critical: 'Критический',
} satisfies Record<Task['priority'], string>;

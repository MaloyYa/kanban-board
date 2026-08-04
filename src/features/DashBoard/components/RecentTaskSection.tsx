import type { Tag, Task } from '@/core/api/apiClient';
import { TaskCard } from './TaskCard';
import { cn } from '@/lib/utils';

import { MultiSelectFilter } from '@/shared/components/MultiSelectFilter/MultiSelectFilter';
import type { FilterOption } from '@/shared/types/FilterOption.type';
import { DropDown } from '@/shared/components/DropDown';
type RecentTaskSectionProps = {
    tasks: Task[];
    tags: Tag[];
    activeStatusLabel: string;
    statusOptions: FilterOption<Task['status'] | 'all'>[];
    activeTagFilters: number[];
    changeStatus: (param: string) => void;
    toggleTagFilter: (id: number) => void;
    tagsOptions: FilterOption<number>[];
};

export const RecentTaskSection = ({
    tasks = [],

    activeStatusLabel,
    statusOptions,
    changeStatus,
    toggleTagFilter,
    tagsOptions,
    activeTagFilters,
}: RecentTaskSectionProps) => {
    return (
        <section className="px-2 md:px-6 lg:px-10">
            <div className="flex items-center justify-between">
                <h2
                    className={cn(
                        'mb-5 pl-4 text-2xl font-bold dark:text-white',
                        !!tasks.length === false && 'flex w-full justify-center',
                    )}
                >
                    {tasks.length !== 0 ? 'Recent Tasks' : 'Tasks not found'}
                </h2>
                <div className="flex gap-2 text-black dark:text-white">
                    <MultiSelectFilter
                        label="Тэги"
                        onToggle={toggleTagFilter}
                        options={tagsOptions}
                        activeFilters={activeTagFilters}
                    />
                    <DropDown onChange={changeStatus} label={activeStatusLabel} options={statusOptions} />
                </div>
            </div>
            <div className="mb-10 grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-3">
                {tasks.map((task) => (
                    <TaskCard key={task.id} {...task} />
                ))}
            </div>
        </section>
    );
};

import { useQueryStore } from '@/core/stores/queryStore';
import { RecentTaskSection } from './components/RecentTaskSection';
import { StatSection } from './components/StatSection';
import { useTasks } from '@/hooks/useTasks';
import { useTaskStats } from '@/hooks/useTaskStats';
import { useTags } from '@/hooks/useTags';
import { useMemo, useState } from 'react';
import type { Task } from '@/core/api/apiClient';
import type { FilterOption } from '@/shared/types/FilterOption.type';
import { statusOptionsMapped, TASK_STATUS_LABELS } from '@/shared/types/StatusMaps.type';

type TTaskFilter = {
    ids: number[];
    status: Task['status'] | 'all';
};
export const DashBoard = () => {
    const query = useQueryStore((s) => s.query);

    const [filters, setFilters] = useState<TTaskFilter>({
        ids: [],
        status: 'all',
    });

    const { data: tasks } = useTasks(query);
    const { data: statsTasks } = useTaskStats();
    const { data: tags } = useTags();

    const filteredTasks = useMemo(() => {
        return (
            tasks?.filter((task) => {
                const statusMatch = filters.status === 'all' || task.status === filters.status;

                const tagsMatch =
                    filters.ids.length === 0 ||
                    task.tagIds.some((id) => {
                        return filters.ids.includes(id);
                    });

                return statusMatch && tagsMatch;
            }) ?? []
        );
    }, [tasks, filters]);

    const tagsFilterOptions: FilterOption<number>[] = useMemo(() => {
        return tags?.map((tag) => ({ label: tag.name, param: tag.id })) ?? [];
    }, [tags]);

    const activeLabelStatusFilter = useMemo(() => {
        return TASK_STATUS_LABELS[filters.status];
    }, [filters.status]);

    const changeStatusFilter = (newStatus: string) => {
        setFilters((prev) => ({
            ...prev,
            status: newStatus as TTaskFilter['status'],
        }));
    };
    const toggleTagFilter = (id: number | string) => {
        const tagId = Number(id);

        if (filters.ids.includes(tagId)) {
            setFilters((prev) => ({
                ...prev,
                ids: prev.ids.filter((i) => i !== tagId),
            }));
        } else {
            setFilters((prev) => ({
                ...prev,
                ids: [...prev.ids, tagId],
            }));
        }
    };

    return (
        <>
            <StatSection tasks={statsTasks ?? []} />

            <RecentTaskSection
                tasks={filteredTasks ?? []}
                tags={tags || []}
                changeStatus={changeStatusFilter}
                statusOptions={statusOptionsMapped}
                activeStatusLabel={activeLabelStatusFilter}
                activeTagFilters={filters.ids}
                toggleTagFilter={toggleTagFilter}
                tagsOptions={tagsFilterOptions}
            />
        </>
    );
};

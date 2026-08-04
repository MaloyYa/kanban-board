import type { Project } from '@/core/api/apiClient';
import { ProjectsGrid } from '@/features/Projects/components/ProjectsGrid';
import { Toolbar } from '@/features/Projects/components/Toolbar';
import type { ProjectSort } from '@/features/Projects/types/ProjectSort.type';
import type { ProjectStatusFilter } from '@/features/Projects/types/ProjectStatusFilter.type';
import { useProjects } from '@/hooks/useProjects';
import { useUsers } from '@/hooks/useUsers';

import { Pagination } from '@/shared/components/Pagination';
import { PROJECT_STATUS_LABEL } from '@/shared/types/ProjectStatus.type';

import { useMemo, useState } from 'react';

export type TFilters = {
    status: ProjectStatusFilter;
    sortBy: ProjectSort;
};
const STATUS_OPTIONS: Array<TFilters['status']> = ['active', 'completed', 'archived', 'all'];
const SORT_BY_OPTIONS: Array<TFilters['sortBy']> = ['newest', 'oldest', 'default'];
const statusOptionsMapped = STATUS_OPTIONS.map((item) => ({
    param: item,
    label: item === 'all' ? 'По умолчанию' : PROJECT_STATUS_LABEL[item],
}));
const SORT_BY_LABELS: Record<TFilters['sortBy'], string> = {
    default: 'По умолчанию',
    newest: 'Сначала новые',
    oldest: 'Сначала старые',
};
const sortedOptionsMapped = SORT_BY_OPTIONS.map((item) => ({
    param: item,
    label: SORT_BY_LABELS[item],
}));

export const ProjectsPage = () => {
    const [filters, setFilters] = useState<TFilters>({
        status: 'all',
        sortBy: 'default',
    });
    const [page, setPage] = useState<number>(1);

    const { data: result, isLoading } = useProjects(page, 9, filters.status, filters.sortBy);

    const { data: users } = useUsers();
    const projects: Project[] = result?.data || [];

    const ownerMap = useMemo(() => {
        if (!users) return {};

        return users.reduce<Record<number, string>>((acc, user) => {
            acc[user.id] = user.name;
            return acc;
        }, {});
    }, [users]);

    const activeLabelStatusFilter = useMemo(() => {
        if (filters.status === 'all') {
            return 'По умолчанию';
        } else {
            return PROJECT_STATUS_LABEL[filters.status];
        }
    }, [filters.status]);

    const activeLabelSortBy = useMemo(() => {
        if (filters.sortBy === 'default') return 'По умолчанию';
        else if (filters.sortBy === 'newest') return 'Сначала новые';
        else return 'Сначала старые';
    }, [filters.sortBy]);

    const changeStatus = (newStatus: string): void => {
        setFilters((prev) => ({
            ...prev,
            status: newStatus as TFilters['status'],
        }));
        setPage(1);
    };

    const changeSortBy = (newSortBy: string): void => {
        setFilters((prev) => ({
            ...prev,
            sortBy: newSortBy as TFilters['sortBy'],
        }));
        setPage(1);
    };

    return (
        <div className="flex flex-col items-center p-2 text-black md:p-4 dark:border-white dark:text-white">
            <Toolbar
                activeSortByLabel={activeLabelSortBy}
                activeStatusLabel={activeLabelStatusFilter}
                changeStatusFilter={changeStatus}
                changeSortByFilter={changeSortBy}
                sortByOptions={sortedOptionsMapped}
                statusOptions={statusOptionsMapped}
            />
            <ProjectsGrid projects={projects || []} isLoading={isLoading} ownersNames={ownerMap} />

            {result?.pages !== 1 && (
                <Pagination
                    goNext={() => setPage((prev) => prev + 1)}
                    goPrev={() => setPage((prev) => prev - 1)}
                    setPage={setPage}
                    totalPage={result?.pages || 1}
                    currentPage={page}
                />
            )}
        </div>
    );
};

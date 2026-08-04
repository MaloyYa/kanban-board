import type { Project } from '@/core/api/apiClient';
import { ProjectItem } from './ProjectItem';
import { Button } from '@/shared/components/Button';
import { SkeletonProjectItem } from '@/shared/components/Skeletons/SkeletonProjectItem';

type TProjectGrid = {
    projects: Project[];
    isLoading: boolean;
    ownersNames: Record<number, string>;
};

export const ProjectsGrid = ({ projects, ownersNames, isLoading }: TProjectGrid) => {
    if (isLoading) {
        return (
            <ul className="grid h-2/5 w-4/5 grid-cols-1 justify-center gap-5 md:grid-cols-2 lg:grid-cols-3">
                {new Array(9).fill(0)?.map((_, index) => (
                    <SkeletonProjectItem key={index} />
                ))}
            </ul>
        );
    }
    return (
        <>
            {!projects.length ? (
                <div className="mb-20 flex min-h-3/7 flex-col justify-center gap-4">
                    <p className="text-2xl font-bold text-gray-500">Нет доступных проектов</p>
                    <Button label="+ Новый проект" />
                </div>
            ) : (
                <ul className="mb-10 grid w-4/5 grid-cols-1 justify-center gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {projects?.map(({ ownerId, ...project }) => (
                        <ProjectItem {...project} ownerName={ownersNames[ownerId]} key={project.id} />
                    ))}
                </ul>
            )}
        </>
    );
};

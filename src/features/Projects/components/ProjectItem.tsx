import { type Project } from '@/core/api/apiClient';
import { Badge } from '@/shared/components/Badge';

import { Link } from 'react-router';

export interface ProjectItemProps extends Omit<Project, 'ownerId'> {
    ownerName: string;
}
export const ProjectItem = ({ createdAt, description, id, ownerName, status, title }: ProjectItemProps) => {
    const date = new Date(createdAt).toLocaleDateString();

    return (
        <Link
            to={`/projects/${id}`}
            className="flex flex-col items-start justify-between gap-1 rounded-2xl border-2 border-black p-2 transition duration-300 ease-in-out hover:-translate-y-1.5 hover:border-blue-500 hover:shadow-[0_0_25px_rgba(59,130,246,0.4)] dark:border-white"
        >
            <p>{title}</p>
            <p className="line-clamp-2 text-sm">{description}</p>
            <p className="text-sm">{ownerName}</p>

            <div className="flex w-full justify-between pr-2">
                <Badge status={status} className="text-white" />
                <p className="text-xs">{date}</p>
            </div>
        </Link>
    );
};

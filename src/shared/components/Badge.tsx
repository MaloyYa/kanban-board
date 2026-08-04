import { cn } from '@/lib/utils';
import { PROJECT_STATUS, PROJECT_STATUS_LABEL, type ProjectStatus } from '@/shared/types/ProjectStatus.type';
type BadgeProps = {
    status: ProjectStatus;
    className?: string;
};

export const Badge = ({ status, className }: BadgeProps) => {
    const ruStatus = PROJECT_STATUS_LABEL[status];

    return (
        <span
            className={cn(
                'self-start rounded-3xl px-2 text-sm font-normal',
                status === PROJECT_STATUS.COMPLETED && 'bg-green-500',
                status === PROJECT_STATUS.ARCHIVED && 'bg-yellow-400',
                status === PROJECT_STATUS.ACTIVE && 'bg-sky-500',
                className,
            )}
        >
            {ruStatus}
        </span>
    );
};

import type { Project } from '@/core/api/apiClient';
import { useTheme } from '@/hooks/useTheme';

import { Badge } from '@/shared/components/Badge';
import { Button } from '@/shared/components/Button';
import { CalendarIcon } from '@/shared/components/icons/CalendarIcon';
import { useNavigate } from 'react-router';

type ProjectHeaderProps = Omit<Project, 'ownerId' | 'id'> & {
    ownerName?: string;
};
export const ProjectHeader = ({ createdAt, description, status, title, ownerName }: ProjectHeaderProps) => {
    const { theme } = useTheme();
    const navigate = useNavigate();
    return (
        <div className="mb-5 flex flex-col gap-2 md:mb-10">
            <Button
                onClick={() => navigate(-1)}
                label="← Назад"
                role="button"
                aria-label="Назад"
                className="max-w-20 border-0 hover:bg-transparent hover:text-blue-500 hover:underline dark:hover:bg-transparent dark:hover:text-blue-400"
            />
            <div className="flex flex-wrap items-end justify-between gap-3">
                <div className="flex flex-col gap-2.5 md:gap-5.5">
                    <h2 className="text-lg font-bold md:text-2xl">{title}</h2>
                    <p>{description}</p>
                    <div className="flex justify-between gap-3">
                        <div className="flex items-center gap-2">
                            <div className="flex items-center gap-2">
                                <CalendarIcon stroke={theme === 'dark' ? 'white' : 'black'} />
                                <span>Создан:</span>
                            </div>
                            <p>{createdAt}</p>
                        </div>
                        <Badge status={status} className="text-white dark:text-white" />
                    </div>
                </div>
                <div className="flex flex-col">
                    <p className="font-semibold">Менеджер проекта</p>
                    <p>{ownerName}</p>
                </div>
            </div>
        </div>
    );
};


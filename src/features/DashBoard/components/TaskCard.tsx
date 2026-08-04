import type { Task } from '@/core/api/apiClient';
import { useTags } from '@/hooks/useTags';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';

export const TaskCard = (task: Task) => {
    const { data: tags = [] } = useTags();
    const navigate = useNavigate();
    const taskTags = tags.filter((tag) => task.tagIds?.includes(Number(tag.id)));

    return (
        <motion.div
            className="flex flex-1 cursor-pointer flex-col justify-between gap-4 rounded-xl border-2 p-4 text-black shadow transition-colors duration-300 hover:bg-black hover:text-white dark:border-white dark:text-white dark:shadow-white dark:hover:bg-white dark:hover:text-black"
            initial={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            whileHover={{ animationDuration: 0.2, translateY: -8 }}
            onClick={() => navigate(`/tasks/${task.id}`)}
        >
            <div className="flex justify-between">
                <h4 className="text-base font-semibold">{task.title}</h4>
                <p>[{task.priority[0].toUpperCase().concat(task.priority.slice(1))}]</p>
            </div>

            <p className="text-sm">{task.description}</p>
            <ul className="flex gap-2">
                {taskTags.map((tag) => (
                    <div key={tag.id} className="flex items-center gap-1">
                        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: tag.color }} />
                        <p className="text-xs">{tag.name}</p>
                    </div>
                ))}
            </ul>
        </motion.div>
    );
};

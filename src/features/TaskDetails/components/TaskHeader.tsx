import { Button } from '@/shared/components/Button';

type TaskHeaderProps = {
    taskTitle: string;
    editTask: () => void;
    deleteTask: () => void;
};

export const TaskHeader = ({ taskTitle, deleteTask, editTask }: TaskHeaderProps) => {
    return (
        <div className="grid w-full grid-cols-1 place-items-center items-center justify-between gap-4 md:grid-cols-2 md:place-items-stretch">
            <h4 className="text-lg font-semibold md:pl-3 md:text-xl lg:text-2xl">{taskTitle}</h4>
            <div className="flex justify-center gap-3 justify-self-end md:justify-end">
                <Button
                    label="Удалить"
                    onClick={() => deleteTask()}
                    className="hover:scale-110 hover:border-0 hover:bg-red-600 dark:hover:bg-red-600 dark:hover:text-white"
                />
                <Button
                    label="Редактировать"
                    onClick={() => editTask()}
                    className="hover:scale-110 hover:border-0 hover:bg-blue-600 dark:hover:bg-blue-600 dark:hover:text-white"
                />
            </div>
        </div>
    );
};

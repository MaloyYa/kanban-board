type TaskDescriptionProps = {
    projectName: string;
    description: string;
    assigned: string;
    createdAt: string;
    dueDate: string;
};

export const TaskDescription = ({ projectName, assigned, createdAt, description, dueDate }: TaskDescriptionProps) => {
    const items = [
        { label: 'Проект:', value: projectName },
        { label: 'Исполнитель:', value: assigned },
        { label: 'Создана:', value: createdAt },
        { label: 'Дедлайн:', value: dueDate },
    ];

    return (
        <div className="flex w-full flex-col gap-3">
            <div className="flex items-center gap-2">
                <h3 className="text-base font-bold md:text-lg lg:text-xl">Описание:</h3>
                <p>{description}</p>
            </div>

            {items.length && (
                <div className="flex flex-col gap-2.5">
                    {items.map(({ label, value }, index) => (
                        <div className="flex items-center gap-2.5 text-base md:text-lg lg:text-xl" key={index}>
                            <p className="block font-bold">{label}</p>
                            <p className="block text-base">{value}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

import type { Task } from '@/core/api/apiClient';
import type { User } from '@/shared/types/User.type';
import type { FilterOption } from '@/shared/types/FilterOption.type';

import { useModalStore } from '@/core/stores/useModalStore';

import { zodResolver } from '@hookform/resolvers/zod';
import { FormProvider, useForm, type SubmitHandler } from 'react-hook-form';

import { Button } from '@/shared/components/Button';

import { EditFormScheme, type TInputForm, type TOutputForm } from './resolver/FormEditTaskScheme';
import { FormDropDown } from '@/shared/components/FormDropDown';
import { FormInput } from './FormInput';

import { statusOptionsMapped, TASK_PRIORITY_LABELS } from '@/shared/types/StatusMaps.type';

import { useMemo, useState } from 'react';
import { useEditTask } from '@/hooks/useEditTask';
import { useToastStore } from '@/core/stores/useToastStore';
import { useQueryClient } from '@tanstack/react-query';

type TEditTask = {
    initialTaskState: Omit<Task, 'projectId' | 'assigneeId' | 'assigneeId' | 'tagIds'>;
    users: User[];
    initialUserId: number;
};

const formatDateForInput = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
};

const mappedPriority: FilterOption[] = Object.entries(TASK_PRIORITY_LABELS).map((task) => ({
    label: task[1],
    param: task[0],
}));
const statusMapped: FilterOption[] = statusOptionsMapped.filter((status) => status.param !== 'all');

export const EditTask = ({ initialTaskState, users, initialUserId }: TEditTask) => {
    const refinedScheme = useMemo(() => {
        return EditFormScheme.superRefine((data, ctx) => {
            const initialDate = new Date(initialTaskState.dueDate);
            initialDate.setHours(0, 0, 0, 0);

            const currentDate = new Date(data.dueDate);
            currentDate.setHours(0, 0, 0, 0);

            if (currentDate.getTime() === initialDate.getTime()) {
                return;
            }

            const createdAt = new Date(initialTaskState.createdAt);
            createdAt.setHours(0, 0, 0, 0);

            const today = new Date();
            today.setHours(0, 0, 0, 0);

            const minDate = createdAt > today ? createdAt : today;

            if (currentDate < minDate) {
                ctx.addIssue({
                    code: 'custom',
                    path: ['dueDate'],
                    message: 'Дата дедлайна не может быть раньше даты создания задачи и сегодняшнего дня',
                });
            }
        });
    }, [initialTaskState.createdAt, initialTaskState.dueDate]);

    const [formKey, setFormKey] = useState<number>(0);

    const { mutate } = useEditTask();
    const queryClient = useQueryClient();

    const createToast = useToastStore((state) => state.createToast);

    const setIsOpen = useModalStore((state) => state.setOpen);

    const defValues = useMemo(() => {
        return {
            description: initialTaskState.description,
            priority: initialTaskState.priority,
            dueDate: initialTaskState.dueDate ? formatDateForInput(new Date(initialTaskState.dueDate)) : '',
            status: initialTaskState.status,
            assigneeId: initialUserId,
        };
    }, [initialTaskState, initialUserId]);

    const methods = useForm<TInputForm, undefined, TOutputForm>({
        resolver: zodResolver(refinedScheme),
        defaultValues: defValues,
        mode: 'onChange',
    });

    const {
        handleSubmit,
        control,
        formState: { errors, isValid, isDirty },
        reset,
    } = methods;

    const mappedUsers: FilterOption<string | number>[] = users.map((user) => ({
        label: user.name,
        param: user.id,
    }));

    const submitForm: SubmitHandler<TOutputForm> = (data) => {
        mutate(
            {
                id: initialTaskState.id,
                task: data,
            },
            {
                onSuccess: () => {
                    setTimeout(() => setIsOpen(false), 3000);
                    queryClient.invalidateQueries({ queryKey: ['tasks'] });
                    createToast(true, 'Задача успешно изменена', true);
                },
                onError: () => createToast(true, 'Что-то пошло не так, повторите попытку', false),
            },
        );
    };

    return (
        <FormProvider {...methods}>
            <form
                onSubmit={handleSubmit(submitForm)}
                className="flex min-w-2/5 flex-col items-center gap-2.5 rounded-lg bg-black p-3 text-white md:gap-5 dark:bg-white dark:text-black"
                key={formKey}
            >
                <button
                    onClick={() => setIsOpen(false)}
                    className="block rotate-45 cursor-pointer self-end text-[80px] text-white transition-transform duration-300 hover:scale-120 dark:text-white"
                >
                    <span className="text-[24px]">+</span>
                </button>

                <h3 className="mb-5 self-center text-xl font-bold">{initialTaskState.title}</h3>
                {/* ВЫБОР ПРИОРИТЕТА И СТАТУСА ЗАДАЧИ */}
                <div className="flex w-full flex-col justify-between md:flex-row md:gap-5">
                    <FormDropDown
                        dropdownOptions={mappedPriority}
                        propName="Приоритет"
                        register="priority"
                        control={control}
                        error={errors.priority && errors.priority.message}
                    />

                    <FormDropDown
                        dropdownOptions={statusMapped}
                        propName="Статус"
                        register="status"
                        control={control}
                        error={errors.status && errors.status.message}
                    />
                </div>

                {/* ВВОД ОПИСАНИЯ ЗАДАЧИ */}
                <FormInput
                    register="description"
                    typeField="textarea"
                    placeholder="Введите описание задачи..."
                    propName="Описание задачи"
                    error={errors?.description?.message ?? ''}
                />

                {/* ВЫБОР ДАТЫ ДЕДЛАЙНА */}
                <FormInput
                    register="dueDate"
                    typeField="date"
                    placeholder="Введите дату дедлайна"
                    propName="Дата дедлайна"
                    error={errors?.dueDate?.message ?? ''}
                />

                {/* ВЫБОР ИСПОЛНИТЕЛЯ ЗАДАЧИ */}
                {mappedUsers && (
                    <FormDropDown
                        dropdownOptions={mappedUsers as FilterOption[]}
                        propName="Исполнитель"
                        register="assigneeId"
                        control={control}
                        error={errors.assigneeId && errors.assigneeId.message}
                    />
                )}
                <p className="mb-11" />

                <div className="flex w-full justify-around">
                    <Button isDarkBg={true} type="submit" label="Применить изменения" disabled={!isDirty || !isValid} />
                    <Button
                        isDarkBg
                        type="button"
                        onClick={() => {
                            setFormKey((k) => k + 1);
                            reset(defValues);
                            console.log(methods.getValues());
                        }}
                        label="Сбросить изменения"
                    />
                </div>
            </form>
        </FormProvider>
    );
};

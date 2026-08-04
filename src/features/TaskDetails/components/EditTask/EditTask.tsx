import type { Task } from '@/core/api/apiClient';
import type { User } from '@/shared/types/User.type';
import type { FilterOption } from '@/shared/types/FilterOption.type';

import { useModalStore } from '@/core/stores/useModalStore';

import { zodResolver } from '@hookform/resolvers/zod';
import { FormProvider, useForm, type SubmitHandler } from 'react-hook-form';

import { Button } from '@/shared/components/Button';

import { EditFormScheme, type TInputForm, type TOutputForm } from './resolver/FormEditTaskScheme';
import { FormDropDown } from './FormDropDown';
import { FormInput } from './FormInput';

import { statusOptionsMapped, TASK_PRIORITY_LABELS } from '@/shared/types/StatusMaps.type';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useMemo } from 'react';

type TEditTask = {
    initialTaskState: Omit<Task, 'projectId' | 'assigneeId' | 'assigneeId' | 'tagIds'>;

    initialUserId: number;
};
export const EditTask = ({
    initialTaskState,

    initialUserId,
}: TEditTask) => {
    const refinedScheme = useMemo(() => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return EditFormScheme.superRefine((data, ctx) => {
            if (data.dueDate < today) {
                ctx.addIssue({
                    code: 'custom',
                    message: 'Дата не должна быть раньше нынешнего дня!',
                    path: ['dueDate'],
                });
            }
        });
    }, []);

    const queryClient = useQueryClient();
    const setIsOpen = useModalStore((state) => state.setOpen);

    const mappedPriority: FilterOption[] = Object.entries(TASK_PRIORITY_LABELS).map((task) => ({
        label: task[1],
        param: task[0],
    }));

    const users: User[] = queryClient.getQueryData(['users']) || [];

    const mappedUsers: FilterOption<string | number>[] = users.map((user) => ({
        label: user.name,
        param: user.id,
    }));

    const methods = useForm<TInputForm, undefined, TOutputForm>({
        resolver: zodResolver(refinedScheme),
        defaultValues: {
            description: initialTaskState.description,
            priority: initialTaskState.priority,
            dueDate: initialTaskState.dueDate ? new Date(initialTaskState.dueDate).toISOString().slice(0, 10) : '',
            status: initialTaskState.status,
            assigneeId: initialUserId,
        },
        mode: 'onChange',
    });

    useEffect(() => {
        methods.trigger().then((result) => {
            console.log('trigger:', result);
            console.log('errors:', methods.getFieldState('dueDate').error);
            console.log('isValid:', methods.formState.isValid);
        });
    }, []);

    const statusMapped: FilterOption[] = statusOptionsMapped.filter((status) => status.param !== 'all');

    const {
        handleSubmit,
        control,
        formState: { errors, isValid },
    } = methods;

    const submitForm: SubmitHandler<TOutputForm> = (data) => {
        console.log('Отправка данных:', data);
        alert(data.dueDate);
    };

    return (
        <FormProvider {...methods}>
            <form
                onSubmit={handleSubmit(submitForm)}
                className="flex min-w-2/5 flex-col items-center gap-2.5 rounded-lg bg-black p-3 text-white md:gap-5 dark:bg-white dark:text-black"
            >
                <Button
                    type="button"
                    label="+"
                    className="rotate-45 cursor-pointer self-end"
                    onClick={() => setIsOpen(false)}
                />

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
                    <Button isDarkBg={true} type="submit" label="Применить изменения" disabled={!isValid} />
                    <Button isDarkBg={true} type="button" onClick={() => methods.reset()} label="Сбросить изменения" />
                </div>
            </form>
        </FormProvider>
    );
};

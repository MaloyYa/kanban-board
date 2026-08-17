import { zodResolver } from '@hookform/resolvers/zod';
import { FormProvider, useForm, type SubmitHandler } from 'react-hook-form';
import { SchemeCreateTask, type TInputForm, type TOutputForm } from './scheme';
import { Button } from '@/shared/components/Button';

import type { FilterOption } from '@/shared/types/FilterOption.type';
import { TASK_PRIORITY_LABELS, TASK_STATUS_LABELS } from '@/shared/types/StatusMaps.type';
import { FormDropDown } from '@/shared/components/FormDropDown';

import { useUsers } from '@/hooks/useUsers';
import type { User } from '@/shared/types/User.type';
import type { Task } from '@/core/api/apiClient';
import { useTags } from '@/hooks/useTags';
import { FormInput } from '@/shared/components/FormInput';
import { cn } from '@/lib/utils';
import { Error } from '@/shared/components/Error';

import { useCreateTask } from '@/hooks/useCreateTask';
import { useQueryClient } from '@tanstack/react-query';
import { useToastStore } from '@/core/stores/useToastStore';

type CreateTaskProps = {
    onClose: () => void;
    idProject: string | number;
    status?: Task['status'];
};

export const CreateTaskForm = ({ idProject, onClose, status }: CreateTaskProps) => {
    const { data: users } = useUsers();
    const { data: tags } = useTags();
    const queryClient = useQueryClient();
    const { mutate: createTask } = useCreateTask();
    const createToast = useToastStore((state) => state.createToast);

    const methods = useForm<TInputForm, undefined, TOutputForm>({
        resolver: zodResolver(SchemeCreateTask),
        defaultValues: {
            title: '',
            description: '',
            status: status ?? 'active',
            priority: 'low',
            projectId: idProject,
            assigneeId: '1',
            createdAt: new Date(),
            dueDate: '',
            tagIds: [],
        },
    });

    const {
        control,
        watch,

        formState: { errors },
        setValue,
        handleSubmit,
    } = methods;

    const selectedTagIds = watch('tagIds') || [];

    const toggleTag = (tagId: string | number) => {
        const stringTagId = tagId.toString();

        if (selectedTagIds.includes(stringTagId)) {
            setValue(
                'tagIds',
                selectedTagIds.filter((id) => id !== stringTagId),
                {
                    shouldValidate: true,
                    shouldDirty: true,
                },
            );
        } else {
            setValue('tagIds', [...selectedTagIds, stringTagId], {
                shouldValidate: true,
                shouldDirty: true,
            });
        }
    };

    const mappedPriority: FilterOption[] = Object.entries(TASK_PRIORITY_LABELS).map((pr) => ({
        label: pr[1],
        param: pr[0],
    }));

    const mappedUsers: FilterOption[] = (users as User[])?.map((u) => ({
        label: u.name,
        param: u.id.toString(),
    }));

    const submitForm: SubmitHandler<TOutputForm> = (data) => {
        createTask(data, {
            onSuccess: () => {
                setTimeout(() => onClose(), 3000);
                queryClient.invalidateQueries({ queryKey: ['tasks', idProject] });
                createToast(true, 'Задача успешно создана', true);
            },
            onError: () => createToast(true, 'Что-то пошло не так, повторите попытку', false),
        });
    };

    return (
        <FormProvider {...methods}>
            <form
                onSubmit={handleSubmit(submitForm)}
                className="flex w-full flex-col items-center gap-5 rounded-lg bg-black p-5 text-white md:max-w-2/3 md:translate-x-1/4 md:translate-y-1/4 dark:bg-white dark:text-black"
            >
                <button
                    type="button"
                    className="block rotate-45 cursor-pointer self-end text-white dark:text-black"
                    onClick={onClose}
                >
                    <span className="text-2xl">+</span>
                </button>

                <FormInput propName="Название задачи" register="title" typeField="text" error={errors.title?.message} />
                <FormInput
                    propName="Описание задачи"
                    register="description"
                    typeField="textarea"
                    error={errors.description?.message}
                />
                <FormInput
                    typeField="date"
                    propName="Дата дедлайна"
                    register="dueDate"
                    error={errors.dueDate?.message}
                />

                {/* ВЫБОР ТЭГОВ ЗАДАЧИ*/}
                <div className="flex w-full flex-col gap-2 self-start">
                    <p className="font-semibold">Теги:</p>
                    <div className="flex flex-wrap gap-2">
                        {tags?.map((tag) => {
                            const isSelected = selectedTagIds.includes(tag.id.toString());
                            return (
                                <button
                                    key={tag.id}
                                    type="button"
                                    onClick={() => toggleTag(tag.id)}
                                    className={cn(
                                        'cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                                        isSelected
                                            ? 'border-white bg-white text-black dark:border-black dark:bg-black dark:text-white'
                                            : 'border-gray-600 bg-transparent text-gray-400 hover:text-white',
                                    )}
                                >
                                    {tag.name}
                                </button>
                            );
                        })}
                    </div>
                    {errors.tagIds?.message && <Error message={errors.tagIds.message} />}
                </div>

                <div className="flex w-2/5 gap-5 self-start">
                    <p className="font-semibold">Статус:</p>
                    <p>{TASK_STATUS_LABELS[watch('status')] || TASK_STATUS_LABELS['active']}</p>
                </div>

                <div className="flex w-full flex-col justify-between gap-5 md:flex-row md:gap-10">
                    <FormDropDown
                        dropdownOptions={mappedPriority}
                        propName="Приоритет"
                        register="priority"
                        control={control}
                        error={errors.priority?.message}
                    />
                    <FormDropDown
                        dropdownOptions={mappedUsers ?? []}
                        propName="Закрепить за"
                        register="assigneeId"
                        control={control}
                        error={errors.assigneeId?.message}
                    />
                </div>

                <Button
                    type="submit"
                    label="+ Добавить задачу"
                    className="bg-white text-black hover:border-white dark:bg-black dark:text-white dark:hover:border-black"
                />
            </form>
        </FormProvider>
    );
};


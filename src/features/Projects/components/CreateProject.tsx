import { useModalStore } from '@/core/stores/useModalStore';

import { zodResolver } from '@hookform/resolvers/zod';
import { FormProvider, useForm, type SubmitHandler } from 'react-hook-form';
import { useNavigate } from 'react-router';
import z from 'zod';
import { cn } from '@/lib/utils';
import { useCreateProject } from '@/hooks/useCreateProject';
import { useQueryClient } from '@tanstack/react-query';
import type { FilterOption } from '@/shared/types/FilterOption.type';
import type { User } from '@/shared/types/User.type';

import { FormDropDown } from '@/shared/components/FormDropDown';
import { FormInput } from '@/features/TaskDetails/components/EditTask/FormInput';
import { useToastStore } from '@/core/stores/useToastStore';

const createProjectScheme = z.object({
    title: z
        .string()
        .trim()
        .min(10, { error: 'Название проекта не менее 10 символов' })
        .max(80, 'Название проекта не более 80 символов'),
    description: z
        .string()
        .min(30, { error: 'Описание проекта не менее 30 символов' })
        .max(140, 'Описание проекта не более 140 символов'),
    status: z.literal('active'),
    createdAt: z.date().transform((date) => date.toISOString()),
    ownerId: z.string().transform((data) => +data),
});
type TInputForm = z.input<typeof createProjectScheme>;

type TOutputForm = z.output<typeof createProjectScheme>;
export const CreateProject = () => {
    const setOpen = useModalStore((state) => state.setOpen);
    const createToast = useToastStore((state) => state.createToast);
    const methods = useForm<TInputForm, undefined, TOutputForm>({
        resolver: zodResolver(createProjectScheme),
        defaultValues: {
            title: '',
            description: '',
            status: 'active',
            createdAt: new Date(),
            ownerId: '1',
        },
        mode: 'onChange',
    });
    const navigate = useNavigate();
    const { mutate } = useCreateProject();
    const {
        handleSubmit,
        control,
        formState: { errors, isValid },
    } = methods;
    const submit: SubmitHandler<TOutputForm> = (data) => {
        mutate(data, {
            onSuccess: (createdProject) => {
                createToast(true, 'Проект создан успешно', true);
                queryClient.invalidateQueries({ queryKey: ['projects'] });
                setOpen(false);

                setTimeout(() => {
                    navigate(`projects/${createdProject.id}`);
                }, 3_000);
            },
            onError: () => {
                createToast(true, 'Произошла ошибка при создании проекта', false);
                queryClient.invalidateQueries({ queryKey: ['projects'] });
            },
        });
    };
    const queryClient = useQueryClient();
    const users: User[] = queryClient.getQueryData(['users']) as User[];
    const mappedUsers: FilterOption<string | number>[] = users.map((user) => ({ label: user.name, param: user.id }));
    return (
        <FormProvider {...methods}>
            <form
                className="flex min-w-2/5 flex-col items-center justify-center gap-5 rounded-xl bg-black p-2 text-white dark:bg-white dark:text-black"
                onSubmit={handleSubmit(submit)}
            >
                <button
                    onClick={() => setOpen(false)}
                    role="button"
                    aria-label="Закрыть форму создания проекта"
                    className="mb-5 block rotate-45 cursor-pointer self-end text-[80px] text-white transition-transform duration-300 hover:scale-120 dark:text-black"
                >
                    <span className="text-[24px]">+</span>
                </button>
                <FormInput error={errors.title?.message} propName="Название" register="title" typeField="text" />

                <FormInput
                    error={errors.description?.message}
                    propName="Описание"
                    register="description"
                    typeField="textarea"
                />
                <FormDropDown
                    dropdownOptions={mappedUsers as FilterOption[]}
                    propName="Владелец"
                    register="ownerId"
                    control={control}
                    error={errors.ownerId?.message}
                />

                <button
                    type="submit"
                    disabled={!isValid}
                    className={cn(
                        'rounded-lg border border-transparent p-2 transition-transform duration-200 not-disabled:cursor-pointer not-disabled:hover:scale-105 disabled:bg-gray-600',
                        isValid ? 'border-green-500' : 'border-red-600',
                    )}
                >
                    <span>+ Создать проект</span>
                </button>
            </form>
        </FormProvider>
    );
};


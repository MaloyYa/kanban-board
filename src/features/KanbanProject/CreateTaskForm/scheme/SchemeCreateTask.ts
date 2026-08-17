import { z } from 'zod';
export const SchemeCreateTask = z
    .object({
        title: z
            .string()
            .min(5, { error: 'Название не менее 5 символов' })
            .max(50, { error: 'Название не более 50 символов' }),
        description: z
            .string()
            .min(25, { error: 'Описание не менее 25 символов' })
            .max(200, { error: 'Описание не более 200 символов' }),
        status: z.enum(['active', 'completed', 'archived', 'review']),
        priority: z.enum(['low', 'medium', 'high', 'critical']),
        projectId: z.union([z.string(), z.number()]).transform((id) => id.toString()),
        assigneeId: z.string({ error: 'Пользователь не выбран' }),
        tagIds: z.array(z.union([z.number(), z.string()])).min(1, { error: 'Тэги задачи не выбраны' }),
        createdAt: z.coerce.date('Введите дату в формате ДД-ММ-ГГГГ').transform((date) => date.toISOString()),
        dueDate: z.coerce.date('Введите дату в формате ДД-ММ-ГГГГ').transform((date) => date.toISOString()),
    })
    .refine((data) => data.dueDate > data.createdAt, {
        message: 'Дата дедлайна не может быть раньше даты начала',
        path: ['dueDate'],
    });
export type TInputForm = z.input<typeof SchemeCreateTask>;
export type TOutputForm = z.output<typeof SchemeCreateTask>;


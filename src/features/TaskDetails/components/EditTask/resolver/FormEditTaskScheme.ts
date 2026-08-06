import z from 'zod';

export const EditFormScheme = z.object({
    priority: z.enum(['low', 'medium', 'high', 'critical']),
    status: z.enum(['active', 'archived', 'review', 'completed']),
    description: z
        .string()
        .trim()
        .min(1, { error: 'Описание не может быть пустым' })
        .max(200, { error: 'Описание задачи не более 200 символов' }),
    assigneeId: z.coerce.number({ error: 'Пользователь не выбран' }),
    dueDate: z.coerce.date('Введите дату в формате ДД-ММ-ГГГГ'),
});

export type TInputForm = z.input<typeof EditFormScheme>;
export type TOutputForm = z.output<typeof EditFormScheme>;

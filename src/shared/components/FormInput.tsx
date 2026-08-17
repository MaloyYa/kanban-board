import { Controller, useFormContext, type FieldPath, type FieldValues } from 'react-hook-form';

import { Error } from '@/shared/components/Error';

import type { ComponentPropsWithoutRef } from 'react';

type NativeProps = Omit<ComponentPropsWithoutRef<'input'>, 'type'> & Omit<ComponentPropsWithoutRef<'textarea'>, 'type'>;
interface Props<TFieldValues extends FieldValues> extends Partial<NativeProps> {
    register: FieldPath<TFieldValues>;
    typeField: 'text' | 'number' | 'password' | 'email' | 'textarea' | 'date';
    propName: string;
    placeholder?: string;
    error?: string;
}

export const FormInput = <TFieldValues extends FieldValues>({
    propName,
    typeField,
    placeholder,
    register: enteredRegister,
    error = '',
    ...other
}: Props<TFieldValues>) => {
    const { register, control } = useFormContext<TFieldValues>();

    if (typeField === 'textarea') {
        return (
            <Controller
                control={control}
                name={enteredRegister}
                render={({ field }) => (
                    <div className="flex w-full flex-col">
                        <div className="flex items-center">
                            <p className="flex-1 font-semibold">{propName}:</p>
                            <textarea
                                value={field.value as string}
                                placeholder={placeholder}
                                className="flex-2 resize-none rounded-md border border-white px-2 py-1 dark:border-black"
                                {...other}
                                {...register(enteredRegister)}
                            />
                        </div>
                        {error && <Error message={error} />}
                    </div>
                )}
            />
        );
    } else {
        return (
            <Controller
                control={control}
                name={enteredRegister}
                render={({ field }) => (
                    <div className="flex w-full flex-col">
                        <div className="flex items-center">
                            <p className="flex-1 font-semibold">{propName}:</p>
                            <input
                                value={field.value as string}
                                type={typeField}
                                className="flex-2 rounded-md border p-2 dark:border-black"
                                placeholder={placeholder}
                                {...other}
                                {...register(enteredRegister)}
                            />
                        </div>
                        {error && <Error message={error} />}
                    </div>
                )}
            />
        );
    }
};

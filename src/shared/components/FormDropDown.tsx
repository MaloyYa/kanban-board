import { DropDown } from '@/shared/components/DropDown';
import type { FilterOption } from '@/shared/types/FilterOption.type';
import { Controller, type Control, type FieldPath, type FieldValues } from 'react-hook-form';
import { Error } from '@/shared/components/Error';

type Props<TFieldsValues extends FieldValues> = {
    register: FieldPath<TFieldsValues>;
    propName: string;
    control?: Control<TFieldsValues>;
    error?: string;
    dropdownOptions: FilterOption[];
};

export const FormDropDown = <TFieldValues extends FieldValues>({
    dropdownOptions,
    register,
    control,
    propName,
    error,
}: Props<TFieldValues>) => {
    return (
        <div className="flex w-full items-start justify-between gap-4.5 self-start md:w-1/2">
            <p className="h-full align-middle text-base font-semibold">{propName}:</p>
            <div className="flex flex-col">
                <Controller
                    control={control}
                    name={register}
                    render={({ field: { value, onChange: change } }) => {
                        const selectedOption = dropdownOptions.find((opt) => String(opt.param) === String(value));

                        const currentLabel = selectedOption ? selectedOption.label : propName;
                        return (
                            <DropDown
                                isAbsolute={true}
                                isDarkBg={true}
                                label={currentLabel ?? ''}
                                onChange={change}
                                className="max-h-15 overflow-scroll border border-white"
                                options={dropdownOptions}
                            />
                        );
                    }}
                />
                {error?.length && <Error message={error} />}
            </div>
        </div>
    );
};

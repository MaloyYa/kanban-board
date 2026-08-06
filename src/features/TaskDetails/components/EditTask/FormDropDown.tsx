import { DropDown } from '@/shared/components/DropDown';
import type { FilterOption } from '@/shared/types/FilterOption.type';
import { Controller, type Control, type FieldPath } from 'react-hook-form';
import { type TInputForm } from './resolver/FormEditTaskScheme';
import { Error } from './Error';

type Props = {
    register: FieldPath<TInputForm>;
    propName: string;
    control?: Control<TInputForm>;
    error?: string;
    dropdownOptions: FilterOption[];
};

export const FormDropDown = ({ dropdownOptions, register, control, propName, error }: Props) => {
    return (
        <div className="flex w-full items-start justify-between gap-4.5 self-start md:w-1/2">
            <p className="h-full align-middle text-base">{propName}:</p>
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

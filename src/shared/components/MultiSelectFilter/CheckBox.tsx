import { useId, type InputHTMLAttributes } from 'react';

interface ICheckBoxProps<T> extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'checked'> {
    label: string;
    itemValue: T;
    checked?: boolean;
    onChange: (value: T) => void;
}

export const CheckBox = <T,>({
    label,
    id,
    onChange,
    itemValue,
    checked,

    ...props
}: ICheckBoxProps<T>) => {
    const generatedId = useId();
    const inputId = id || generatedId;
    return (
        <div className="flex gap-1" role="checkbox">
            <input
                type="checkbox"
                {...props}
                id={inputId}
                checked={Boolean(checked)}
                onChange={(event) => {
                    event.stopPropagation();
                    onChange(itemValue);
                }}
            />
            <label className="cursor-pointer" htmlFor={inputId}>
                {label}
            </label>
        </div>
    );
};

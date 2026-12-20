'use client';

import { useId } from 'react';
import { Icon } from '../Icon';
import { cx } from '../../utils/classNames';
import '../TextField/styles.scss';
import './styles.scss';

export interface SelectFieldProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
    options: { value: string; label: string }[];
    name?: string;
    /** A first, empty option, e.g. "Choose a province" */
    placeholder?: string;
    required?: boolean;
    className?: string;
}

// A labelled native select. Controlled: the app owns `value`.
export const SelectField = ({
    label,
    value,
    onChange,
    options,
    name,
    placeholder,
    required = false,
    className,
}: SelectFieldProps) => {
    const id = useId();

    return (
        <div className={cx('wpc-field', 'wpc-select-field', className)}>
            <label htmlFor={id} className="wpc-field__label">
                {label}
            </label>
            <div className="wpc-select-field__wrap">
                <select
                    id={id}
                    name={name}
                    value={value}
                    required={required}
                    className="wpc-field__control wpc-select-field__select"
                    onChange={(event) => onChange(event.target.value)}
                >
                    {placeholder && (
                        <option value="" disabled>
                            {placeholder}
                        </option>
                    )}
                    {options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
                <Icon name="chevron-down" size={18} className="wpc-select-field__chevron" />
            </div>
        </div>
    );
};

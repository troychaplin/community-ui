'use client';

import { useId } from 'react';
import { cx } from '../../utils/classNames';
import './styles.scss';

export interface TextFieldProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
    name?: string;
    type?: 'text' | 'email' | 'tel' | 'url' | 'search';
    placeholder?: string;
    /** A textarea instead of a single line */
    multiline?: boolean;
    rows?: number;
    required?: boolean;
    autoComplete?: string;
    /** Help text under the field */
    hint?: string;
    className?: string;
}

// A labelled text input or textarea. Controlled: the app owns `value`. Takes the colours of the
// section it sits in, so it works on light and dark forms.
export const TextField = ({
    label,
    value,
    onChange,
    name,
    type = 'text',
    placeholder,
    multiline = false,
    rows = 4,
    required = false,
    autoComplete,
    hint,
    className,
}: TextFieldProps) => {
    const id = useId();
    const hintId = hint ? `${id}-hint` : undefined;
    const shared = {
        id,
        name,
        value,
        placeholder,
        required,
        autoComplete,
        'aria-describedby': hintId,
        className: 'wpc-field__control',
    };

    return (
        <div className={cx('wpc-field', className)}>
            <label htmlFor={id} className="wpc-field__label">
                {label}
            </label>
            {multiline && (
                <textarea {...shared} rows={rows} onChange={(event) => onChange(event.target.value)} />
            )}
            {!multiline && <input {...shared} type={type} onChange={(event) => onChange(event.target.value)} />}
            {hint && (
                <p id={hintId} className="wpc-field__hint">
                    {hint}
                </p>
            )}
        </div>
    );
};

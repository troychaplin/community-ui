'use client';

import { useId } from 'react';
import type { ComponentProps, FormEvent } from 'react';
import { Button } from '../Button';
import { Icon } from '../Icon';
import { cx } from '../../utils/classNames';
import './styles.scss';

export interface SearchBarProps extends Omit<ComponentProps<'form'>, 'onChange' | 'onSubmit'> {
    value: string;
    onChange: (value: string) => void;
    /** Called with the query when the form is submitted */
    onSubmit: (value: string) => void;
    /** Shows the "Near me" button; called when it is pressed */
    onNearMe?: () => void;
    /** The field's accessible name */
    label?: string;
    placeholder?: string;
    submitLabel?: string;
    nearMeLabel?: string;
}

// The meetup search: a white field with "Near me" and submit buttons. One pill on wide screens,
// stacked on phones. Controlled: the app owns `value`.
export const SearchBar = ({
    value,
    onChange,
    onSubmit,
    onNearMe,
    label = 'Search meetups',
    placeholder = 'City, province or postal code',
    submitLabel = 'Find meetups',
    nearMeLabel = 'Near me',
    className,
    ...rest
}: SearchBarProps) => {
    const inputId = useId();

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        onSubmit(value);
    };

    return (
        <form role="search" className={cx('wpc-search-bar', className)} onSubmit={handleSubmit} {...rest}>
            <div className="wpc-search-bar__field">
                <Icon name="search" size={20} />
                <label htmlFor={inputId} className="sr-only">
                    {label}
                </label>
                <input
                    id={inputId}
                    type="search"
                    className="wpc-search-bar__input"
                    value={value}
                    placeholder={placeholder}
                    onChange={(event) => onChange(event.target.value)}
                />
            </div>
            <div className="wpc-search-bar__actions">
                {onNearMe && (
                    <Button
                        variant="subtle"
                        className="wpc-search-bar__near-me"
                        iconStart={<Icon name="locate-fixed" size={16} />}
                        onClick={onNearMe}
                    >
                        {nearMeLabel}
                    </Button>
                )}
                <Button
                    type="submit"
                    size="large"
                    className="wpc-search-bar__submit"
                    iconEnd={<Icon name="arrow-right" size={16} />}
                >
                    {submitLabel}
                </Button>
            </div>
        </form>
    );
};

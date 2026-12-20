'use client';

import type { ComponentProps, FormEvent } from 'react';
import { Button } from '../Button';
import { Icon } from '../Icon';
import { SelectField } from '../SelectField';
import { TextField } from '../TextField';
import { cx } from '../../utils/classNames';
import type { headingLevelClasses } from '../../utils/propClasses';
import './styles.scss';

export interface StartGroupValues {
    name: string;
    email: string;
    city: string;
    province: string;
    message: string;
}

export interface StartGroupLabels {
    name: string;
    email: string;
    city: string;
    province: string;
    message: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    cityPlaceholder: string;
    messagePlaceholder: string;
}

export interface StartGroupFormProps extends Omit<ComponentProps<'section'>, 'onChange' | 'onSubmit' | 'title'> {
    eyebrow?: string;
    title: string;
    description?: string;
    values: StartGroupValues;
    onChange: (field: keyof StartGroupValues, value: string) => void;
    onSubmit: (values: StartGroupValues) => void;
    provinces: { value: string; label: string }[];
    labels?: Partial<StartGroupLabels>;
    submitLabel?: string;
    /** Under the form, e.g. when to expect a reply */
    note?: string;
    headingLevel?: keyof typeof headingLevelClasses;
}

const defaultLabels: StartGroupLabels = {
    name: 'Your name',
    email: 'Email',
    city: 'City',
    province: 'Province or territory',
    message: 'Tell us a little about your plans',
    namePlaceholder: 'Jane Doe',
    emailPlaceholder: 'jane@example.ca',
    cityPlaceholder: 'Kingston',
    messagePlaceholder: 'Who would you like to bring together?',
};

// The dark "start a group" proposal form. Controlled: the app owns the values and submits them.
export const StartGroupForm = ({
    eyebrow,
    title,
    description,
    values,
    onChange,
    onSubmit,
    provinces,
    labels,
    submitLabel = 'Send proposal',
    note,
    headingLevel = 2,
    className,
    ...rest
}: StartGroupFormProps) => {
    const text = { ...defaultLabels, ...labels };
    const Heading = `h${headingLevel}` as 'h2' | 'h3' | 'h4';

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        onSubmit(values);
    };

    return (
        <section className={cx('wpc-start-group-form', className)} {...rest}>
            <div className="wpc-start-group-form__text">
                {eyebrow && <p className="wpc-start-group-form__eyebrow">{eyebrow}</p>}
                <Heading className="wpc-start-group-form__title">{title}</Heading>
                {description && <p className="wpc-start-group-form__description">{description}</p>}
            </div>
            <form className="wpc-start-group-form__form" onSubmit={handleSubmit}>
                <TextField
                    label={text.name}
                    name="name"
                    autoComplete="name"
                    required
                    value={values.name}
                    placeholder={text.namePlaceholder}
                    onChange={(value) => onChange('name', value)}
                />
                <TextField
                    label={text.email}
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    placeholder={text.emailPlaceholder}
                    onChange={(value) => onChange('email', value)}
                />
                <TextField
                    label={text.city}
                    name="city"
                    autoComplete="address-level2"
                    required
                    value={values.city}
                    placeholder={text.cityPlaceholder}
                    onChange={(value) => onChange('city', value)}
                />
                <SelectField
                    label={text.province}
                    name="province"
                    required
                    value={values.province}
                    options={provinces}
                    onChange={(value) => onChange('province', value)}
                />
                <TextField
                    label={text.message}
                    name="message"
                    multiline
                    rows={3}
                    value={values.message}
                    placeholder={text.messagePlaceholder}
                    onChange={(value) => onChange('message', value)}
                    className="wpc-start-group-form__wide"
                />
                <div className="wpc-start-group-form__footer">
                    {note && <p className="wpc-start-group-form__note">{note}</p>}
                    <Button type="submit" variant="strong" iconEnd={<Icon name="arrow-right" size={16} />}>
                        {submitLabel}
                    </Button>
                </div>
            </form>
        </section>
    );
};

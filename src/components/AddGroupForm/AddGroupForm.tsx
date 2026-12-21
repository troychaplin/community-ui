'use client';

import type { ComponentProps, FormEvent } from 'react';
import { Button } from '../Button';
import { Icon } from '../Icon';
import { SelectField } from '../SelectField';
import { TextField } from '../TextField';
import { cx } from '../../utils/classNames';
import type { headingLevelClasses } from '../../utils/propClasses';
import './styles.scss';

export interface AddGroupValues {
    groupName: string;
    /** The group's Meetup page or website */
    groupUrl: string;
    city: string;
    province: string;
    name: string;
    email: string;
    message: string;
}

export interface AddGroupLabels {
    groupName: string;
    groupUrl: string;
    city: string;
    province: string;
    name: string;
    email: string;
    message: string;
    groupNamePlaceholder: string;
    groupUrlPlaceholder: string;
    cityPlaceholder: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
}

export interface AddGroupFormProps extends Omit<ComponentProps<'section'>, 'onChange' | 'onSubmit' | 'title'> {
    /** The small line above the title */
    eyebrow?: string;
    title: string;
    description?: string;
    /** The current field values; the form is controlled */
    values: AddGroupValues;
    /** Called with the field name and its new value on each change */
    onChange: (field: keyof AddGroupValues, value: string) => void;
    /** Called with all values when the form is submitted */
    onSubmit: (values: AddGroupValues) => void;
    /** The options of the province select */
    provinces: { value: string; label: string }[];
    /** Field labels and placeholders to override, e.g. for French */
    labels?: Partial<AddGroupLabels>;
    submitLabel?: string;
    /** Under the form, e.g. when to expect a reply */
    note?: string;
    /** Heading level of the title, to fit the page outline */
    headingLevel?: keyof typeof headingLevelClasses;
}

const defaultLabels: AddGroupLabels = {
    groupName: 'Group name',
    groupUrl: 'Meetup or website link',
    city: 'City',
    province: 'Province or territory',
    name: 'Your name',
    email: 'Email',
    message: 'Anything else we should know?',
    groupNamePlaceholder: 'WordPress Kingston',
    groupUrlPlaceholder: 'https://www.meetup.com/…',
    cityPlaceholder: 'Kingston',
    namePlaceholder: 'Jane Doe',
    emailPlaceholder: 'jane@example.ca',
    messagePlaceholder: 'How often you meet, in which languages, who organizes',
};

// The dark "add your group" form, for organizers whose meetup isn't listed yet. Controlled: the app
// owns the values and submits them.
export const AddGroupForm = ({
    eyebrow,
    title,
    description,
    values,
    onChange,
    onSubmit,
    provinces,
    labels,
    submitLabel = 'Add my group',
    note,
    headingLevel = 2,
    className,
    ...rest
}: AddGroupFormProps) => {
    const text = { ...defaultLabels, ...labels };
    const Heading = `h${headingLevel}` as 'h2' | 'h3' | 'h4';

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        onSubmit(values);
    };

    return (
        <section className={cx('wpc-add-group-form', className)} {...rest}>
            <div className="wpc-add-group-form__text">
                {eyebrow && <p className="wpc-add-group-form__eyebrow">{eyebrow}</p>}
                <Heading className="wpc-add-group-form__title">{title}</Heading>
                {description && <p className="wpc-add-group-form__description">{description}</p>}
            </div>
            <form className="wpc-add-group-form__form" onSubmit={handleSubmit}>
                <TextField
                    label={text.groupName}
                    name="groupName"
                    autoComplete="organization"
                    required
                    value={values.groupName}
                    placeholder={text.groupNamePlaceholder}
                    onChange={(value) => onChange('groupName', value)}
                />
                <TextField
                    label={text.groupUrl}
                    name="groupUrl"
                    type="url"
                    autoComplete="url"
                    value={values.groupUrl}
                    placeholder={text.groupUrlPlaceholder}
                    onChange={(value) => onChange('groupUrl', value)}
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
                    label={text.message}
                    name="message"
                    multiline
                    rows={3}
                    value={values.message}
                    placeholder={text.messagePlaceholder}
                    onChange={(value) => onChange('message', value)}
                    className="wpc-add-group-form__wide"
                />
                <div className="wpc-add-group-form__footer">
                    {note && <p className="wpc-add-group-form__note">{note}</p>}
                    <Button type="submit" variant="strong" iconEnd={<Icon name="arrow-right" size={16} />}>
                        {submitLabel}
                    </Button>
                </div>
            </form>
        </section>
    );
};

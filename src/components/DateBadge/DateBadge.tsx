import type { ComponentProps } from 'react';
import { cx } from '../../utils/classNames';
import './styles.scss';

export interface DateBadgeProps extends Omit<ComponentProps<'time'>, 'children' | 'dateTime'> {
    /** An ISO date, e.g. "2027-01-14" */
    date: string;
    /** Formats the month and the screen reader date */
    locale?: string;
    /** `tint` on a light card, `strong` for the dark badge on a featured card */
    tone?: 'tint' | 'strong';
    size?: 'medium' | 'large';
}

// A calendar-leaf date: short month over the day
export const DateBadge = ({ date, locale = 'en-CA', tone = 'tint', size = 'large', className, ...rest }: DateBadgeProps) => {
    const value = new Date(date);
    const month = new Intl.DateTimeFormat(locale, { month: 'short', timeZone: 'UTC' })
        .format(value)
        .replace('.', '');
    const day = new Intl.DateTimeFormat(locale, { day: '2-digit', timeZone: 'UTC' }).format(value);
    const full = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(value);

    return (
        <time
            dateTime={date}
            className={cx('wpc-date-badge', `wpc-date-badge--${tone}`, `wpc-date-badge--${size}`, className)}
            {...rest}
        >
            <span className="wpc-date-badge__month" aria-hidden="true">
                {month}
            </span>
            <span className="wpc-date-badge__day" aria-hidden="true">
                {day}
            </span>
            <span className="sr-only">{full}</span>
        </time>
    );
};

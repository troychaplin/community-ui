import type { ComponentProps } from 'react';
import { Button } from '../Button';
import { Icon } from '../Icon';
import { Link } from '../LinkProvider';
import { cx } from '../../utils/classNames';
import './styles.scss';

export interface PastMeetup {
    /** ISO date, e.g. "2026-12-10" */
    date: string;
    title: string;
    href?: string;
    /** e.g. "52 attended" */
    attendance?: string;
    /** A recording or slide deck from the night */
    resource?: { type: 'recording' | 'slides'; label: string; href: string };
}

export interface PastMeetupListProps extends ComponentProps<'ol'> {
    items: PastMeetup[];
    locale?: string;
}

const resourceIcons = { recording: 'play', slides: 'file-text' } as const;

// Earlier meetups as dated rows, newest first, each with its attendance and recording or slides
export const PastMeetupList = ({ items, locale = 'en-CA', className, ...rest }: PastMeetupListProps) => {
    const short = new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric', timeZone: 'UTC' });
    const full = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' });

    return (
        <ol role="list" className={cx('wpc-past-meetups', className)} {...rest}>
            {items.map((item) => (
                <li key={`${item.date}-${item.title}`} className="wpc-past-meetups__item">
                    <time dateTime={item.date} className="wpc-past-meetups__date" title={full.format(new Date(item.date))}>
                        {short.format(new Date(item.date)).replace('.', '')}
                    </time>
                    <span className="wpc-past-meetups__title">
                        {item.href ? (
                            <Link href={item.href} className="wpc-past-meetups__link">
                                {item.title}
                            </Link>
                        ) : (
                            item.title
                        )}
                    </span>
                    {item.attendance && <span className="wpc-past-meetups__attendance">{item.attendance}</span>}
                    {item.resource && (
                        <Button
                            href={item.resource.href}
                            variant="outline"
                            size="small"
                            className="wpc-past-meetups__resource"
                            iconStart={<Icon name={resourceIcons[item.resource.type]} size={14} />}
                        >
                            {item.resource.label}
                        </Button>
                    )}
                </li>
            ))}
        </ol>
    );
};

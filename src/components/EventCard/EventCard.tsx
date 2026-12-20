import type { ComponentProps } from 'react';
import { AvatarStack } from '../AvatarStack';
import type { Person } from '../AvatarStack';
import { Chip } from '../Chip';
import { DateBadge } from '../DateBadge';
import { Link } from '../LinkProvider';
import { cx } from '../../utils/classNames';
import type { headingLevelClasses, Region } from '../../utils/propClasses';
import './styles.scss';

export interface EventCardProps extends Omit<ComponentProps<'article'>, 'title'> {
    href: string;
    title: string;
    /** ISO date, e.g. "2027-01-08" */
    date: string;
    /** The local day and time as it should read, e.g. "Thu · 6:30 p.m." */
    timeLabel: string;
    group: { code: string; name: string; region: Region };
    attendees?: Person[];
    attendeeTotal?: number;
    /** e.g. "46 going" or "57 inscrits" */
    goingLabel?: string;
    attendeesLabel?: string;
    locale?: string;
    headingLevel?: keyof typeof headingLevelClasses;
}

// An upcoming meetup: date, group, title and who's going. The whole card links to the event.
export const EventCard = ({
    href,
    title,
    date,
    timeLabel,
    group,
    attendees,
    attendeeTotal,
    goingLabel,
    attendeesLabel = 'Attending',
    locale = 'en-CA',
    headingLevel = 3,
    className,
    ...rest
}: EventCardProps) => {
    const Heading = `h${headingLevel}` as 'h2' | 'h3' | 'h4';

    return (
        <article className={cx('wpc-event-card', className)} {...rest}>
            <div className="wpc-event-card__when">
                <DateBadge date={date} locale={locale} />
                <div className="wpc-event-card__meta">
                    <Chip region={group.region}>
                        {group.code} · {group.name}
                    </Chip>
                    <span className="wpc-event-card__time">{timeLabel}</span>
                </div>
            </div>
            <Heading className="wpc-event-card__title">
                <Link href={href} className="wpc-event-card__link">
                    {title}
                </Link>
            </Heading>
            {(attendees || goingLabel) && (
                <div className="wpc-event-card__footer">
                    {attendees && <AvatarStack people={attendees} total={attendeeTotal} label={attendeesLabel} />}
                    {goingLabel && <span className="wpc-event-card__going">{goingLabel}</span>}
                </div>
            )}
        </article>
    );
};

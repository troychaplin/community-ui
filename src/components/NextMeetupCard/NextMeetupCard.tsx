import type { ComponentProps, ReactNode } from 'react';
import { AvatarStack } from '../AvatarStack';
import type { Person } from '../AvatarStack';
import { Button } from '../Button';
import { DateBadge } from '../DateBadge';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { Link } from '../LinkProvider';
import { cx } from '../../utils/classNames';
import type { headingLevelClasses } from '../../utils/propClasses';
import './styles.scss';

export interface MeetupDetail {
    icon: IconName;
    label: ReactNode;
}

export interface NextMeetupCardProps extends Omit<ComponentProps<'article'>, 'title'> {
    /** The label above the date, e.g. "Next meetup" */
    eyebrow?: string;
    /** How far off it is, e.g. "in 25 days" */
    countdown?: string;
    /** ISO date, e.g. "2027-01-14" */
    date: string;
    title: string;
    /** The event page */
    href?: string;
    /** Time, place and streaming lines, each with an icon */
    details?: MeetupDetail[];
    attendees?: Person[];
    attendeeTotal?: number;
    /** e.g. "38 going · 12 online" */
    goingLabel?: string;
    attendeesLabel?: string;
    rsvp?: { label: string; href: string };
    /** A calendar file or link; shown as an icon button */
    calendar?: { label: string; href: string };
    /** A deeper shadow, for a card over the dark hero */
    elevated?: boolean;
    locale?: string;
    headingLevel?: keyof typeof headingLevelClasses;
}

// The group's next meetup in full: date, title, where and when, who's going, and RSVP. Always a
// light card, even inside a dark section.
export const NextMeetupCard = ({
    eyebrow = 'Next meetup',
    countdown,
    date,
    title,
    href,
    details,
    attendees,
    attendeeTotal,
    goingLabel,
    attendeesLabel = 'Attending',
    rsvp,
    calendar,
    elevated = false,
    locale = 'en-CA',
    headingLevel = 2,
    className,
    ...rest
}: NextMeetupCardProps) => {
    const Heading = `h${headingLevel}` as 'h2' | 'h3' | 'h4';

    return (
        <article className={cx('wpc-next-meetup', elevated && 'wpc-next-meetup--elevated', className)} {...rest}>
            <div className="wpc-next-meetup__head">
                <p className="wpc-next-meetup__eyebrow">{eyebrow}</p>
                {countdown && <span className="wpc-next-meetup__countdown">{countdown}</span>}
            </div>
            <div className="wpc-next-meetup__summary">
                <DateBadge date={date} locale={locale} tone="strong" />
                <Heading className="wpc-next-meetup__title">
                    {href ? (
                        <Link href={href} className="wpc-next-meetup__link">
                            {title}
                        </Link>
                    ) : (
                        title
                    )}
                </Heading>
            </div>
            {details && details.length > 0 && (
                <ul role="list" className="wpc-next-meetup__details">
                    {details.map((detail, index) => (
                        <li key={index} className="wpc-next-meetup__detail">
                            <Icon name={detail.icon} size={16} className="wpc-next-meetup__detail-icon" />
                            {detail.label}
                        </li>
                    ))}
                </ul>
            )}
            {(attendees || goingLabel) && (
                <div className="wpc-next-meetup__people">
                    {attendees && <AvatarStack people={attendees} total={attendeeTotal} label={attendeesLabel} />}
                    {goingLabel && <span className="wpc-next-meetup__going">{goingLabel}</span>}
                </div>
            )}
            {(rsvp || calendar) && (
                <div className="wpc-next-meetup__actions">
                    {rsvp && (
                        <Button href={rsvp.href} variant="strong" fullWidth>
                            {rsvp.label}
                        </Button>
                    )}
                    {calendar && (
                        <Button
                            href={calendar.href}
                            variant="outline"
                            className="wpc-next-meetup__calendar"
                            iconStart={<Icon name="calendar-plus" size={18} />}
                        >
                            <span className="sr-only">{calendar.label}</span>
                        </Button>
                    )}
                </div>
            )}
        </article>
    );
};

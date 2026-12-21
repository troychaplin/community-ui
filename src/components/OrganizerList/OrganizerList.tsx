import type { ComponentProps } from 'react';
import { ArrowLink } from '../ArrowLink';
import { Avatar } from '../Avatar';
import { cx } from '../../utils/classNames';
import type { headingLevelClasses, Region } from '../../utils/propClasses';
import '../ContactCard/styles.scss';
import './styles.scss';

export interface Organizer {
    name: string;
    initials?: string;
    region?: Region;
    /** e.g. "Speaker Curator" */
    role?: string;
    /** e.g. "@marcus_c" */
    handle?: string;
}

export interface OrganizerListProps extends ComponentProps<'section'> {
    /** The card's heading, e.g. "Organizing team" */
    eyebrow?: string;
    people: Organizer[];
    /** A link under the list, e.g. "Volunteer with us" */
    action?: { label: string; href: string };
    headingLevel?: keyof typeof headingLevelClasses;
}

// The rest of a group's organizing team, one row each, with a link to volunteer
export const OrganizerList = ({
    eyebrow = 'Organizing team',
    people,
    action,
    headingLevel = 2,
    className,
    ...rest
}: OrganizerListProps) => {
    const Heading = `h${headingLevel}` as 'h2' | 'h3' | 'h4';

    return (
        <section className={cx('wpc-organizer-list', className)} {...rest}>
            <Heading className="wpc-organizer-list__eyebrow">{eyebrow}</Heading>
            <ul role="list" className="wpc-organizer-list__people">
                {people.map((person) => (
                    <li key={person.name} className="wpc-organizer-list__person">
                        <Avatar name={person.name} initials={person.initials} region={person.region} />
                        <span className="wpc-organizer-list__who">
                            <span className="wpc-organizer-list__name">{person.name}</span>
                            {person.role && <span className="wpc-organizer-list__role">{person.role}</span>}
                        </span>
                        {person.handle && <span className="wpc-organizer-list__handle">{person.handle}</span>}
                    </li>
                ))}
            </ul>
            {action && <ArrowLink href={action.href}>{action.label}</ArrowLink>}
        </section>
    );
};

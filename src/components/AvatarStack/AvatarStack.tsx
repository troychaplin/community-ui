import type { ComponentProps } from 'react';
import { cx, initialsFrom } from '../../utils/classNames';
import { regionClasses } from '../../utils/propClasses';
import type { Region } from '../../utils/propClasses';
import './styles.scss';

export interface Person {
    name: string;
    /** Two letters; worked out from the name when left out */
    initials?: string;
    /** Colours the avatar; avatars without one take the regions in turn */
    region?: Region;
}

export interface AvatarStackProps extends Omit<ComponentProps<'ul'>, 'children'> {
    people: Person[];
    /** How many avatars to show before the "+N" count */
    max?: number;
    /** Everyone in the group, when more than `people` lists */
    total?: number;
    size?: 'small' | 'medium';
    /** Names the list for screen readers, e.g. "Attending" */
    label?: string;
    /** Read by screen readers for the "+N" count */
    moreLabel?: (count: number) => string;
}

const regionOrder = Object.keys(regionClasses).filter((region) => region !== 'north') as Region[];

// Overlapping initials for the people going to an event or running a group
export const AvatarStack = ({
    people,
    max = 3,
    total,
    size = 'small',
    label,
    moreLabel = (count) => `and ${count} more`,
    className,
    ...rest
}: AvatarStackProps) => {
    const shown = people.slice(0, max);
    const more = Math.max((total ?? people.length) - shown.length, 0);

    return (
        <ul
            role="list"
            aria-label={label}
            className={cx('wpc-avatar-stack', `wpc-avatar-stack--${size}`, className)}
            {...rest}
        >
            {shown.map((person, index) => (
                <li
                    key={`${person.name}-${index}`}
                    className={cx(
                        'wpc-avatar-stack__avatar',
                        `wpc-avatar-stack__avatar--region-${person.region ?? regionOrder[index % regionOrder.length]}`,
                    )}
                    title={person.name}
                >
                    <span aria-hidden="true">{person.initials ?? initialsFrom(person.name)}</span>
                    <span className="sr-only">{person.name}</span>
                </li>
            ))}
            {more > 0 && (
                <li className="wpc-avatar-stack__avatar wpc-avatar-stack__avatar--more">
                    <span aria-hidden="true">+{more}</span>
                    <span className="sr-only">{moreLabel(more)}</span>
                </li>
            )}
        </ul>
    );
};

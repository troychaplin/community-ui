import type { ComponentProps } from 'react';
import { Link } from '../LinkProvider';
import { cx } from '../../utils/classNames';
import type { headingLevelClasses, Region } from '../../utils/propClasses';
import './styles.scss';

export interface NearbyGroup {
    code: string;
    name: string;
    region: Region;
    href?: string;
    /** e.g. "195 km · Next Jan 22" */
    meta?: string;
    /** The group whose page this is */
    current?: boolean;
}

export interface NearbyGroupsProps extends ComponentProps<'ol'> {
    items: NearbyGroup[];
    /** Shown on the current group's card */
    currentLabel?: string;
    headingLevel?: keyof typeof headingLevelClasses;
}

// Neighbouring groups as stops on a line, with the current group marked "You are here". Each
// stretch of line takes the colour of its region.
export const NearbyGroups = ({
    items,
    currentLabel = 'You are here',
    headingLevel = 3,
    className,
    ...rest
}: NearbyGroupsProps) => {
    const Heading = `h${headingLevel}` as 'h2' | 'h3' | 'h4';

    return (
        <ol role="list" className={cx('wpc-nearby-groups', className)} {...rest}>
            {items.map((group) => (
                <li
                    key={group.code}
                    className={cx(
                        'wpc-nearby-groups__stop',
                        `wpc-nearby-groups__stop--region-${group.region}`,
                        group.current && 'wpc-nearby-groups__stop--current',
                    )}
                    aria-current={group.current ? 'page' : undefined}
                >
                    <span className="wpc-nearby-groups__station" aria-hidden="true" />
                    <div className="wpc-nearby-groups__card">
                        <span className="wpc-nearby-groups__code" aria-hidden="true">
                            {group.code}
                        </span>
                        {group.current ? (
                            <>
                                <Heading className="wpc-nearby-groups__name">{currentLabel}</Heading>
                                <span className="wpc-nearby-groups__meta">{group.name}</span>
                            </>
                        ) : (
                            <>
                                <Heading className="wpc-nearby-groups__name">
                                    {group.href ? (
                                        <Link href={group.href} className="wpc-nearby-groups__link">
                                            {group.name}
                                        </Link>
                                    ) : (
                                        group.name
                                    )}
                                </Heading>
                                {group.meta && <span className="wpc-nearby-groups__meta">{group.meta}</span>}
                            </>
                        )}
                    </div>
                </li>
            ))}
        </ol>
    );
};

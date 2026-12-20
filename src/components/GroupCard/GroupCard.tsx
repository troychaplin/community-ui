import type { ComponentProps } from 'react';
import { AvatarStack } from '../AvatarStack';
import type { Person } from '../AvatarStack';
import { Icon } from '../Icon';
import { Link } from '../LinkProvider';
import { RegionDot } from '../RegionDot';
import { cx } from '../../utils/classNames';
import type { headingLevelClasses, Region } from '../../utils/propClasses';
import './styles.scss';

export interface GroupCardProps extends Omit<ComponentProps<'article'>, 'title'> {
    href: string;
    /** The group's station code, e.g. "YOW" */
    code: string;
    name: string;
    region: Region;
    /** The province or region as it should read, e.g. "Ontario" */
    regionLabel: string;
    description?: string;
    /** The pill in the corner, e.g. "Next · Jan 14" or "FR · EN" */
    badge?: string;
    /** Shown in a row on the full card; the first is the compact card's meta */
    stats?: { value: string; label: string }[];
    organizers?: Person[];
    organizerTotal?: number;
    organizersLabel?: string;
    ctaLabel?: string;
    /** `full` for the grid, `compact` for phones and tight lists */
    variant?: 'full' | 'compact';
    headingLevel?: keyof typeof headingLevelClasses;
}

// A meetup group: its station code on a dark panel crossed by its region's line, then its details.
// The whole card links to the group.
export const GroupCard = ({
    href,
    code,
    name,
    region,
    regionLabel,
    description,
    badge,
    stats,
    organizers,
    organizerTotal,
    organizersLabel = 'Organizers',
    ctaLabel = 'View group',
    variant = 'full',
    headingLevel = 3,
    className,
    ...rest
}: GroupCardProps) => {
    const Heading = `h${headingLevel}` as 'h2' | 'h3' | 'h4';
    const title = (
        <Heading className="wpc-group-card__name">
            <Link href={href} className="wpc-group-card__link">
                {name}
            </Link>
        </Heading>
    );

    return (
        <article
            className={cx('wpc-group-card', `wpc-group-card--${variant}`, `wpc-group-card--region-${region}`, className)}
            {...rest}
        >
            <div className="wpc-group-card__panel" aria-hidden="true">
                <span className="wpc-group-card__code">{code}</span>
                {badge && <span className="wpc-group-card__badge">{badge}</span>}
                <span className="wpc-group-card__line" />
                <span className="wpc-group-card__station" />
            </div>

            {variant === 'compact' && (
                <div className="wpc-group-card__body">
                    <div className="wpc-group-card__summary">
                        {title}
                        <p className="wpc-group-card__meta">
                            {regionLabel}
                            {stats?.[0] && ` · ${stats[0].value} ${stats[0].label.toLowerCase()}`}
                        </p>
                    </div>
                    <span className="wpc-group-card__arrow" aria-hidden="true">
                        <Icon name="arrow-right" size={18} />
                    </span>
                </div>
            )}

            {variant === 'full' && (
                <div className="wpc-group-card__body">
                    <p className="wpc-group-card__region">
                        <RegionDot region={region} size="small" />
                        {regionLabel}
                    </p>
                    {title}
                    {description && <p className="wpc-group-card__description">{description}</p>}
                    {stats && stats.length > 0 && (
                        <dl className="wpc-group-card__stats">
                            {stats.map((stat) => (
                                <div key={stat.label} className="wpc-group-card__stat">
                                    <dt>{stat.label}</dt>
                                    <dd>{stat.value}</dd>
                                </div>
                            ))}
                        </dl>
                    )}
                    <div className="wpc-group-card__footer">
                        {organizers && (
                            <AvatarStack people={organizers} total={organizerTotal} label={organizersLabel} />
                        )}
                        <span className="wpc-group-card__cta" aria-hidden="true">
                            {ctaLabel}
                            <Icon name="arrow-right" size={16} />
                        </span>
                    </div>
                </div>
            )}
        </article>
    );
};

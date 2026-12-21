import type { ComponentProps, ReactNode } from 'react';
import { Stat } from '../Stat';
import { cx } from '../../utils/classNames';
import type { Region } from '../../utils/propClasses';
import './styles.scss';

export interface GroupHeroBadge {
    label: ReactNode;
    /** `region` takes the group's line colour, `positive` is for a good status like "Active chapter" */
    tone?: 'region' | 'positive' | 'neutral';
}

export interface GroupHeroProps extends Omit<ComponentProps<'section'>, 'title'> {
    /** The SiteHeader, drawn over the hero's background */
    header?: ReactNode;
    /** Usually Breadcrumbs */
    breadcrumbs?: ReactNode;
    /** The group's station code, e.g. "YOW". Shown in a tile and as a faint watermark. */
    code: string;
    /** The group's name; the page's h1 */
    title: ReactNode;
    region: Region;
    badges?: GroupHeroBadge[];
    description?: ReactNode;
    /** Usually two Buttons: join and chat */
    actions?: ReactNode;
    /** Beside the copy on wide screens, usually a NextMeetupCard. Hidden below 960px: place it in
     * the page after the hero there. */
    aside?: ReactNode;
    stats?: { value: ReactNode; label: ReactNode }[];
}

// The dark opening of a group page: code, name, badges, actions, next meetup and key figures
export const GroupHero = ({
    header,
    breadcrumbs,
    code,
    title,
    region,
    badges,
    description,
    actions,
    aside,
    stats,
    className,
    ...rest
}: GroupHeroProps) => (
    <section className={cx('wpc-group-hero', `wpc-group-hero--region-${region}`, className)} {...rest}>
        <span className="wpc-group-hero__watermark" aria-hidden="true">
            {code}
        </span>
        {header}
        <div className="wpc-group-hero__inner">
            {breadcrumbs}
            <div className="wpc-group-hero__main">
                <div className="wpc-group-hero__copy">
                    {badges && badges.length > 0 && (
                        <ul role="list" className="wpc-group-hero__badges">
                            {badges.map((badge, index) => (
                                <li
                                    key={index}
                                    className={cx('wpc-group-hero__badge', `wpc-group-hero__badge--${badge.tone ?? 'neutral'}`)}
                                >
                                    {badge.tone && badge.tone !== 'neutral' && (
                                        <span className="wpc-group-hero__badge-dot" aria-hidden="true" />
                                    )}
                                    {badge.label}
                                </li>
                            ))}
                        </ul>
                    )}
                    <div className="wpc-group-hero__identity">
                        <span className="wpc-group-hero__code" aria-hidden="true">
                            {code}
                        </span>
                        <h1 className="wpc-group-hero__title">{title}</h1>
                    </div>
                    {description && <p className="wpc-group-hero__description">{description}</p>}
                    {actions && <div className="wpc-group-hero__actions">{actions}</div>}
                </div>
                {aside && <div className="wpc-group-hero__aside">{aside}</div>}
            </div>
            {stats && stats.length > 0 && (
                <ul role="list" className="wpc-group-hero__stats">
                    {stats.map((stat, index) => (
                        <li key={index} className="wpc-group-hero__stat">
                            <Stat value={stat.value} label={stat.label} size="medium" />
                        </li>
                    ))}
                </ul>
            )}
        </div>
    </section>
);

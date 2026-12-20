import type { ComponentProps, ReactNode } from 'react';
import { Stat } from '../Stat';
import { cx } from '../../utils/classNames';
import './styles.scss';

export interface HeroProps extends Omit<ComponentProps<'section'>, 'title'> {
    /** The SiteHeader, drawn over the hero's background */
    header?: ReactNode;
    eyebrow?: ReactNode;
    title: ReactNode;
    /** Words after the title, in the highlight colour */
    highlight?: ReactNode;
    description?: ReactNode;
    stats?: { value: ReactNode; label: ReactNode }[];
    /** Usually a SearchBar */
    search?: ReactNode;
    /** Full-width art under the search, usually a NetworkMap. Shown on wide screens only. */
    media?: ReactNode;
}

// The dark home page hero: header, headline, stats, search and the network map
export const Hero = ({
    header,
    eyebrow,
    title,
    highlight,
    description,
    stats,
    search,
    media,
    className,
    ...rest
}: HeroProps) => (
    <section className={cx('wpc-hero', className)} {...rest}>
        {header}
        <div className="wpc-hero__inner">
            <div className="wpc-hero__intro">
                <div className="wpc-hero__copy">
                    {eyebrow && (
                        <p className="wpc-hero__eyebrow">
                            <span className="wpc-hero__eyebrow-dot" aria-hidden="true" />
                            {eyebrow}
                        </p>
                    )}
                    <h1 className="wpc-hero__title">
                        {title}
                        {highlight && (
                            <>
                                {' '}
                                <span className="wpc-hero__highlight">{highlight}</span>
                            </>
                        )}
                    </h1>
                    {description && <p className="wpc-hero__description">{description}</p>}
                </div>
                {stats && stats.length > 0 && (
                    <ul role="list" className="wpc-hero__stats">
                        {stats.map((stat, index) => (
                            <li key={index}>
                                <Stat value={stat.value} label={stat.label} />
                            </li>
                        ))}
                    </ul>
                )}
            </div>
            {search && <div className="wpc-hero__search">{search}</div>}
        </div>
        {media && <div className="wpc-hero__media">{media}</div>}
    </section>
);

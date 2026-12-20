import type { ComponentProps } from 'react';
import { Chip } from '../Chip';
import { Icon } from '../Icon';
import { Link } from '../LinkProvider';
import { cx } from '../../utils/classNames';
import type { headingLevelClasses, Region } from '../../utils/propClasses';
import './styles.scss';

export interface PostCardProps extends Omit<ComponentProps<'article'>, 'title'> {
    href: string;
    /** The category, e.g. "Recap" */
    tag: string;
    /** Colours the tag */
    tagRegion?: Region;
    /** ISO date, e.g. "2026-12-12" */
    date: string;
    title: string;
    excerpt?: string;
    linkLabel?: string;
    locale?: string;
    headingLevel?: keyof typeof headingLevelClasses;
}

// A community update or news post. The whole card links to the post.
export const PostCard = ({
    href,
    tag,
    tagRegion,
    date,
    title,
    excerpt,
    linkLabel = 'Read more',
    locale = 'en-CA',
    headingLevel = 3,
    className,
    ...rest
}: PostCardProps) => {
    const Heading = `h${headingLevel}` as 'h2' | 'h3' | 'h4';
    const dateLabel = new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric', timeZone: 'UTC' }).format(
        new Date(date),
    );

    return (
        <article className={cx('wpc-post-card', className)} {...rest}>
            <div className="wpc-post-card__meta">
                <Chip region={tagRegion}>{tag}</Chip>
                <time dateTime={date} className="wpc-post-card__date">
                    {dateLabel}
                </time>
            </div>
            <Heading className="wpc-post-card__title">
                <Link href={href} className="wpc-post-card__link">
                    {title}
                </Link>
            </Heading>
            {excerpt && <p className="wpc-post-card__excerpt">{excerpt}</p>}
            <span className="wpc-post-card__cta" aria-hidden="true">
                {linkLabel}
                <Icon name="arrow-right" size={16} />
            </span>
        </article>
    );
};

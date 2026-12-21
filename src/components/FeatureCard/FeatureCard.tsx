import type { ComponentProps } from 'react';
import { ArrowLink } from '../ArrowLink';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { cx } from '../../utils/classNames';
import type { headingLevelClasses } from '../../utils/propClasses';
import './styles.scss';

export interface FeatureCardProps extends Omit<ComponentProps<'article'>, 'title'> {
    icon: IconName;
    title: string;
    description?: string;
    /** Makes the whole card a link, with the label shown at the bottom */
    link?: { label: string; href: string; external?: boolean };
    /** `tint` for a filled card on white, `outline` for a bordered card on a tinted section */
    tone?: 'tint' | 'outline';
    headingLevel?: keyof typeof headingLevelClasses;
}

// An icon, title and short text: what happens at a group, or a link to one of its resources.
// A linked outline card turns into a compact row on phones.
export const FeatureCard = ({
    icon,
    title,
    description,
    link,
    tone = 'tint',
    headingLevel = 3,
    className,
    ...rest
}: FeatureCardProps) => {
    const Heading = `h${headingLevel}` as 'h2' | 'h3' | 'h4';

    return (
        <article
            className={cx(
                'wpc-feature-card',
                `wpc-feature-card--${tone}`,
                link && 'wpc-feature-card--linked',
                className,
            )}
            {...rest}
        >
            <span className="wpc-feature-card__icon">
                <Icon name={icon} size={20} />
            </span>
            <div className="wpc-feature-card__body">
                <Heading className="wpc-feature-card__title">{title}</Heading>
                {description && <p className="wpc-feature-card__description">{description}</p>}
            </div>
            {link && (
                <ArrowLink href={link.href} external={link.external} className="wpc-feature-card__link">
                    <span className="wpc-feature-card__link-label">{link.label}</span>
                </ArrowLink>
            )}
        </article>
    );
};

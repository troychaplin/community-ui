import type { ComponentProps } from 'react';
import { Button } from '../Button';
import { Icon } from '../Icon';
import { cx } from '../../utils/classNames';
import type { headingLevelClasses } from '../../utils/propClasses';
import './styles.scss';

export interface CalloutCardProps extends Omit<ComponentProps<'section'>, 'title'> {
    title: string;
    description?: string;
    /** The one button, a link to where the callout sends people */
    cta: { label: string; href: string };
    /** Heading level of the title, to fit the page outline */
    headingLevel?: keyof typeof headingLevelClasses;
}

// A short prompt with one button, e.g. pointing people with no group nearby to where they can
// start one. The button wraps under the text when the card is narrow.
export const CalloutCard = ({ title, description, cta, headingLevel = 2, className, ...rest }: CalloutCardProps) => {
    const Heading = `h${headingLevel}` as 'h2' | 'h3' | 'h4';

    return (
        <section className={cx('wpc-callout-card', className)} {...rest}>
            <div className="wpc-callout-card__text">
                <Heading className="wpc-callout-card__title">{title}</Heading>
                {description && <p className="wpc-callout-card__description">{description}</p>}
            </div>
            <Button href={cta.href} variant="outline" size="small" iconEnd={<Icon name="arrow-right" size={16} />}>
                {cta.label}
            </Button>
        </section>
    );
};

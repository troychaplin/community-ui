import type { ComponentProps, ReactNode } from 'react';
import { cx } from '../../utils/classNames';
import type { headingLevelClasses } from '../../utils/propClasses';
import './styles.scss';

export interface SectionHeadingProps extends Omit<ComponentProps<'div'>, 'title'> {
    /** The small label above the title */
    eyebrow?: ReactNode;
    title: ReactNode;
    description?: ReactNode;
    /** Sits at the end of the row on wide screens: an ArrowLink, a toggle */
    action?: ReactNode;
    level?: keyof typeof headingLevelClasses;
    /** Gives the heading an id, for a section's aria-labelledby */
    titleId?: string;
}

// The eyebrow, title, description and optional action that open a page section
export const SectionHeading = ({
    eyebrow,
    title,
    description,
    action,
    level = 2,
    titleId,
    className,
    ...rest
}: SectionHeadingProps) => {
    const Heading = `h${level}` as 'h2' | 'h3' | 'h4';

    return (
        <div className={cx('wpc-section-heading', className)} {...rest}>
            <div className="wpc-section-heading__text">
                {eyebrow && <p className="wpc-section-heading__eyebrow">{eyebrow}</p>}
                <Heading id={titleId} className={`wpc-section-heading__title wpc-section-heading__title--h${level}`}>
                    {title}
                </Heading>
                {description && <p className="wpc-section-heading__description">{description}</p>}
            </div>
            {action && <div className="wpc-section-heading__action">{action}</div>}
        </div>
    );
};

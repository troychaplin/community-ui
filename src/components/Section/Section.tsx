import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/classNames';
import type { sectionToneClasses } from '../../utils/propClasses';
import './styles.scss';

export interface SectionProps extends HTMLAttributes<HTMLElement> {
    /** `inverse` is a dark section: it re-declares the colour roles, so components inside follow */
    tone?: keyof typeof sectionToneClasses;
    /** Space above and below: `large` for page sections, `medium` for tighter ones */
    spacing?: 'none' | 'medium' | 'large';
    /** `wide` and `content` centre the children in the layout width; `full` leaves them edge to edge */
    width?: 'wide' | 'content' | 'full';
    as?: 'section' | 'div' | 'header' | 'footer' | 'aside';
    children: ReactNode;
}

// A full-width page band with a colour scheme and a centred content column
export const Section = ({
    tone = 'default',
    spacing = 'large',
    width = 'wide',
    as: Element = 'section',
    children,
    className,
    ...rest
}: SectionProps) => (
    <Element
        className={cx('wpc-section', `wpc-section--${tone}`, `wpc-section--spacing-${spacing}`, className)}
        {...rest}
    >
        {width === 'full' && children}
        {width !== 'full' && <div className={`wpc-section__inner wpc-section__inner--${width}`}>{children}</div>}
    </Element>
);
